// Otak cadangan: dipakai hanya saat semua model Gemini habis kuota atau bermasalah.
// Dipakai bersama oleh Cloudflare Pages (functions/cadangan.js) dan GitHub Actions (otomatis.mjs).
// Kunci hanya dibaca di server: GROQ_API_KEY, lalu binding AI (Cloudflare) atau CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN.
const GPT='openai/gpt-oss-120b',QWEN='qwen/qwen3.8-27b',CF='@cf/openai/gpt-oss-120b';
const BATAS_GROQ=7800; // paket gratis Groq 8.000 token per menit, termasuk jatah jawaban
const perkiraan=p=>Math.ceil(p.reduce((a,m)=>a+m.content.length,0)/3);
const ambil=j=>{const r=j?.result??j,t=r?.choices?.[0]?.message?.content??(typeof r?.response=='string'?r.response:'')??'';return String(t||'').replace(/<think>[\s\S]*?<\/think>/g,'').trim()};
// jawaban dialirkan sedikit demi sedikit: jawaban panjang sutradara lama selesainya, dan sambungan yang diam terlalu lama diputus server
async function rangkai(badan){const rd=badan.getReader(),dc=new TextDecoder;let sisa='',teks='',akhir='';const baca=b=>{if(!b.startsWith('data:'))return;const d=b.slice(5).trim();if(!d||d=='[DONE]')return;let j;try{j=JSON.parse(d)}catch{return}const k=j.choices?.[0];teks+=k?.delta?.content??(typeof j.response=='string'?j.response:'')??'';if(k?.finish_reason)akhir=k.finish_reason};
  for(;;){const {done,value}=await rd.read();if(done)break;sisa+=dc.decode(value,{stream:true});const b=sisa.split('\n');sisa=b.pop();b.forEach(baca)}baca(sisa);return{choices:[{message:{content:teks},finish_reason:akhir||'stop'}]}}
const tuntas=j=>(j?.result??j)?.choices?.[0]?.finish_reason!='length';
const berisiJSON=t=>{const f=/```(?:json)?\s*([\s\S]*?)```/.exec(t),a=Math.min(...['{','['].map(c=>t.indexOf(c)).filter(i=>i>=0)),b=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'));for(const s of [t,f?.[1],t.slice(a,b+1)])if(s)try{JSON.parse(s);return true}catch{}return false};
async function groq(model,pesan,berat,E){const sisa=BATAS_GROQ-perkiraan(pesan);if(sisa<(berat?2800:1500))throw Error('terlalu panjang');
  const r=await fetch((E.GROQ_API||'https://api.groq.com/openai/v1')+'/chat/completions',{method:'POST',signal:AbortSignal.timeout(6e4),headers:{'content-type':'application/json',authorization:'Bearer '+E.GROQ_API_KEY},body:JSON.stringify({model,messages:pesan,max_completion_tokens:sisa,...(model==GPT?{reasoning_effort:berat?'medium':'low',include_reasoning:false}:{reasoning_effort:'none'})})});
  if(!r.ok)throw Error('status '+r.status);return r.json()}
async function cloudflare(pesan,E){const isi={messages:pesan,max_tokens:16000,stream:true};if(E.AI){const r=await E.AI.run(CF,isi);return r?.getReader?rangkai(r):r}
  const r=await fetch(`${E.CLOUDFLARE_API||'https://api.cloudflare.com/client/v4'}/accounts/${E.CLOUDFLARE_ACCOUNT_ID}/ai/run/${CF}`,{method:'POST',signal:AbortSignal.timeout(42e4),headers:{'content-type':'application/json',authorization:'Bearer '+E.CLOUDFLARE_API_TOKEN},body:JSON.stringify(isi)});
  if(!r.ok)throw Error('status '+r.status);return /event-stream/.test(r.headers.get('content-type')||'')?rangkai(r.body):r.json()}
export async function jawab({pesan,berat,json},E){
  if(!Array.isArray(pesan)||!pesan.length||pesan.length>40||pesan.some(m=>!['user','assistant'].includes(m?.role)||typeof m.content!='string')||perkiraan(pesan)>6e4)return{status:400,isi:{pesan:'Permintaan tidak sah.'}};
  pesan=pesan.map(({role,content})=>({role,content}));
  const g=!!E.GROQ_API_KEY,c=!!(E.AI||(E.CLOUDFLARE_ACCOUNT_ID&&E.CLOUDFLARE_API_TOKEN)),G=g?[['Groq GPT-OSS 120B',()=>groq(GPT,pesan,berat,E)]]:[],C=c?[['Cloudflare GPT-OSS 120B',()=>cloudflare(pesan,E)]]:[];
  // cerita dan sutradara butuh jawaban panjang: Cloudflare dulu, dan tidak pernah turun ke model kecil
  const urut=berat?[...C,...G]:[...G,...C,...(g?[['Groq Qwen 3.8 27B',()=>groq(QWEN,pesan,berat,E)]]:[])];
  if(!urut.length)return{status:503,isi:{pesan:'Otak cadangan belum disambungkan.'}};const gagal=[];
  for(const [nama,f] of urut)try{const j=await f(),teks=ambil(j);if(!teks||!tuntas(j))throw Error('jawaban tidak lengkap');if(json&&!berisiJSON(teks))throw Error('bukan JSON');return{status:200,isi:{teks,model:nama}}}catch(e){gagal.push(nama+': '+(/^(status \d+|terlalu panjang|jawaban tidak lengkap|bukan JSON)$/.test(e.message)?e.message:/abort|timeout/i.test(e.name)?'terlalu lama':'gangguan '+String(e.cause?.code||e.name||'').replace(/[^\w]/g,'').slice(0,40)))}
  return{status:502,isi:{pesan:'Otak cadangan juga sedang tidak bisa menjawab.',gagal}}}
