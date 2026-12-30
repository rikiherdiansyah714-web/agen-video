// Versi web mandiri: menggantikan layanan Claude dengan Gemini (kunci milik pengguna) dan penyimpanan browser.
{
const K='kunci-gemini',baca=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},tulisLS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const MODEL=['gemini-helium','gemini-4-hydrogen','gemini-3.8-flash','gemini-flash-latest','gemini-3.5-flash-lite'];let modelOk=null,trenCache;
const dlg=()=>document.getElementById('kunciDialog');
function mintaKunci(){return new Promise(ok=>{const d=dlg(),i=document.getElementById('kunciIsi');i.value=baca(K,'')||'';d.onclose=()=>{if(d.returnValue=='simpan'){const v=i.value.trim();tulisLS(K,v);modelOk=null;ok(v)}else if(d.returnValue=='hapus'){try{localStorage.removeItem(K)}catch{}ok('')}else ok(baca(K,''));d.returnValue=''};d.showModal()})}
async function dataTren(){if(trenCache!==undefined)return trenCache;try{const r=await fetch('tren.json?'+Math.floor(Date.now()/9e5));const j=await r.json();trenCache=j.item?.length&&Date.now()-j.waktu<4*864e5?j:null}catch{trenCache=null}return trenCache}
const salah=t=>Object.assign(new Error(t));
async function panggil(isi,{json,cari,signal,tekun}){let kunci=baca(K,'');if(!kunci)kunci=await mintaKunci();if(!kunci)throw salah('Kunci API Gemini belum diisi. Buka menu Kunci API.');let akhir;
  let extra=!!tekun;for(const m of modelOk?[modelOk,...MODEL.filter(x=>x!=modelOk)]:MODEL)for(let c=0;c<2;c++){let r;try{r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',signal,headers:{'content-type':'application/json','x-goog-api-key':kunci},body:JSON.stringify({contents:isi,generationConfig:{maxOutputTokens:60000,...(extra&&m=='gemini-helium'?{thinkingConfig:{thinkingLevel:'xhigh'}}:{}),...(json&&!cari?{responseMimeType:'application/json'}:{})},...(cari?{tools:[{google_search:{}}]}:{})})})}catch(e){if(signal?.aborted)throw{code:'cancelled'};akhir=salah('Jaringan terputus saat menghubungi Gemini. Coba lagi.');await new Promise(q=>setTimeout(q,1500));continue}
    const j=await r.json().catch(()=>({}));if(r.ok){const k=j.candidates?.[0],teks=(k?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(!teks)throw salah(j.promptFeedback?.blockReason||k?.finishReason=='SAFETY'?'Gemini menolak topik ini. Ubah topiknya, lalu coba lagi.':'Gemini tidak memberi jawaban. Coba lagi.');modelOk=m;return{teks,sumber:(k.groundingMetadata?.groundingChunks||[]).map(x=>x.web).filter(Boolean)}}
    if(r.status==400&&/api key/i.test(j.error?.message||'')||r.status==401||r.status==403)throw salah('Kunci API Gemini ditolak. Periksa lagi di menu Kunci API.');
    if(r.status==400&&extra){extra=false;c=-1;continue}
    akhir=r.status==429?salah(cari?'cari-429':'Kuota Gemini sedang habis. Tunggu sebentar atau coba besok.'):salah('Gemini sedang bermasalah ('+r.status+'). Coba lagi.');if(r.status>=500&&!c){await new Promise(q=>setTimeout(q,2500));continue}break}
  throw akhir}
const keIsi=x=>typeof x=='string'?[{role:'user',parts:[{text:x}]}]:x.map(q=>({role:q.role=='assistant'?'model':'user',parts:[{text:q.content}]}));
function urai(t){const f=/```(?:json)?\s*([\s\S]*?)```/.exec(t);for(const s of [t,f?.[1],t.slice(Math.min(...['{','['].map(c=>t.indexOf(c)).filter(i=>i>=0)),Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'))+1)])if(s)try{return JSON.parse(s)}catch{}throw salah('Jawaban Gemini tidak lengkap. Coba lagi, atau pilih durasi lebih pendek.')}
const inang=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return''}};
const sample=async(x,o={})=>{const r=await panggil(keIsi(x),{signal:o.signal});o.onText?.({text:r.teks,delta:r.teks});return{text:r.teks,truncated:false}};
sample.limits=async()=>({webSearch:{maxSearches:5}});
sample.json=async(x,o={})=>{if(!o.webSearch)return urai((await panggil(keIsi(x),{json:true,signal:o.signal,tekun:o.tekun})).teks);
  const d=await dataTren();if(d){const boleh=new Set(d.item.flatMap(i=>i.berita.map(b=>b.url))),t=x+`\n\nJANGAN mencari sendiri. Gunakan data Google Trends berikut (diambil ${new Date(d.waktu).toLocaleString('id-ID')}). "url" harus disalin persis dari data ini. Bila sebuah tren kurang pas dengan bidangnya, cari sudut yang menghubungkannya secara wajar, jangan dipaksakan.\n${JSON.stringify(d.item.map(i=>({negara:i.negara,tren:i.judul,pencarian:i.ramai,berita:i.berita})))}`;
    const j=urai((await panggil(keIsi(t),{json:true,signal:o.signal})).teks);if(Array.isArray(j))for(const q of j)if(!boleh.has(q.url))q.url='';return j}
  try{const r=await panggil(keIsi(x),{cari:true,signal:o.signal}),j=urai(r.teks);if(Array.isArray(j))for(const q of j){const h=inang(q.url),c=h&&r.sumber.find(s=>{const t=(s.title||'').toLowerCase().replace(/^www\./,'');return t&&(h.endsWith(t)||t.includes(h))});q.url=c?c.uri:''}return j}
  catch(e){if(e.message=='cari-429')throw salah('Pencarian Google tidak tersedia di kunci Gemini gratis. Jalankan dulu "Ambil data tren" di tab Actions GitHub, atau pilih Langsung pakai topik ini.');throw e}};
const D='proyek-video',isi=()=>baca(D,{}),dengar=new Set,kabari=()=>dengar.forEach(f=>f({docs:Object.entries(isi()).map(([id,d])=>({id,data:()=>d}))}));
const db={collection:()=>({doc:id=>({set:async d=>{const a=isi();a[id]=d;const v=Object.keys(a).filter(k=>k!='tim').sort();/* Ruang simpan browser dipakai bersama web lain di domain yang sama (mis. WMS), jadi dibatasi sekitar 1 MB. */while(JSON.stringify(a).length>5e5&&v.length>1)delete a[v.shift()];while(!tulisLS(D,a)&&v.length>1)delete a[v.shift()];kabari()},delete:async()=>{const a=isi();delete a[id];tulisLS(D,a);kabari()}}),onSnapshot:f=>{dengar.add(f);kabari()}})};
const downloads={save:async({filename,data})=>{const u=URL.createObjectURL(data),a=Object.assign(document.createElement('a'),{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);return{status:'saved'}}};
window.claude={use:async n=>({sample,db,downloads,user:{id:async()=>'saya'}})[n]??null};
document.getElementById('menuKunci').onclick=e=>{e.preventDefault();mintaKunci()};

// ---------- n8n ----------
const N='webhook-n8n',$=i=>document.getElementById(i),atur=()=>baca(N,{url:'',oto:false});let jadi=null,sibuk=false;const BATAS=15.5e6; // batas bawaan webhook n8n 16 MB
self.batasLaju=d=>atur().url?Math.min(6e6,Math.max(1.2e6,(14e6*8)/d-128e3)):6e6;
const tampil=()=>{$('kirimN8n').hidden=!(jadi&&atur().url)};
async function kirim(){const u=atur().url;if(!jadi||!u||sibuk)return;const v=jadi,k=$('ketN8n');if(v.blob.size>BATAS){k.textContent='Video lebih dari 16 MB, batas bawaan n8n. Render ulang supaya ukurannya disesuaikan.';return}
  sibuk=true;$('kirimN8n').disabled=true;k.textContent='Mengirim ke n8n';const f=new FormData;f.append('judul',v.judul.slice(0,100));f.append('caption',v.caption());f.append('dibuat',new Date().toISOString());f.append('video',v.blob,'video.mp4');
  try{const r=await fetch(u,{method:'POST',body:f});if(!r.ok)throw r.status;k.textContent='Terkirim ke n8n.';v.catat('Terkirim ke n8n: '+v.judul)}
  catch(e){k.textContent=e==404?'Webhook n8n tidak ditemukan. Pastikan workflow aktif dan yang dipakai Production URL.':e==413?'n8n menolak karena ukuran. Naikkan N8N_PAYLOAD_SIZE_MAX di server n8n.':typeof e=='number'?'n8n menjawab error '+e+'. Cek tab Executions di n8n.':'n8n tidak bisa dihubungi. Periksa URL-nya dan opsi Allowed Origins di node Webhook.';v.catat('Gagal kirim ke n8n: '+k.textContent)}
  finally{sibuk=false;$('kirimN8n').disabled=false}}
document.addEventListener('video-jadi',e=>{jadi=e.detail;$('ketN8n').textContent='';tampil();if(atur().url&&atur().oto)kirim()});document.addEventListener('video-batal',()=>{jadi=null;$('ketN8n').textContent='';tampil()});$('kirimN8n').onclick=kirim;
$('menuN8n').onclick=e=>{e.preventDefault();const d=$('n8nDialog'),a=atur();$('n8nUrl').value=a.url;$('n8nOto').checked=a.oto;d.onclose=()=>{if(d.returnValue=='simpan')tulisLS(N,{url:/^https?:\/\//.test($('n8nUrl').value.trim())?$('n8nUrl').value.trim():'',oto:$('n8nOto').checked});else if(d.returnValue=='hapus')tulisLS(N,{url:'',oto:false});d.returnValue='';tampil()};d.showModal()};
}
