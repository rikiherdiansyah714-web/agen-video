// Versi web mandiri: menggantikan layanan Claude dengan Gemini (kunci milik pengguna) dan penyimpanan browser.
{
const K='kunci-gemini',baca=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},tulisLS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const MODEL=['gemini-helium','gemini-4-hydrogen','gemini-3.8-flash','gemini-flash-latest','gemini-3.5-flash-lite'];let trenCache;
const dlg=()=>document.getElementById('kunciDialog');
function mintaKunci(){return new Promise(ok=>{const d=dlg(),i=document.getElementById('kunciIsi');i.value=baca(K,'')||'';d.onclose=()=>{if(d.returnValue=='simpan'){const v=i.value.trim();tulisLS(K,v);ok(v)}else if(d.returnValue=='hapus'){try{localStorage.removeItem(K)}catch{}ok('')}else ok(baca(K,''));d.returnValue=''};d.showModal()})}
async function dataTren(){if(trenCache!==undefined)return trenCache;try{const r=await fetch('tren.json?'+Math.floor(Date.now()/9e5));const j=await r.json();trenCache=j.item?.length&&Date.now()-j.waktu<4*864e5?j:null}catch{trenCache=null}return trenCache}
const salah=t=>Object.assign(new Error(t));
// Server Gemini gratis kadang penuh atau menggantung: tiap panggilan dibatasi waktunya, lalu pindah ke model berikutnya.
// Helium gratis hanya 20 permintaan per hari, jadi disimpan untuk menulis cerita, menyunting, dan menyutradarai.
const SEDANG=['gemini-4-hydrogen','gemini-3.8-flash','gemini-flash-latest','gemini-helium','gemini-3.5-flash-lite'],PINTAR=['gemini-helium','gemini-4-hydrogen','gemini-3.8-flash']; // cerita tidak pernah ditulis model kecil
const RINGAN=['gemini-3.8-flash','gemini-flash-latest','gemini-3.5-flash-lite','gemini-4-hydrogen','gemini-helium'];
const BATAS_WAKTU=self.batasGemini||[75e3,3e5],rehat={};
// Saat Gemini habis kuota, minta /cadangan (Groq lalu Cloudflare). Hanya untuk teks; menonton video, membaca gambar, dan mencari tetap Gemini.
async function cadangan(isi,{json,berat,signal}){if(isi.some(q=>q.parts.some(p=>typeof p.text!='string')))return null;
  try{const r=await fetch('cadangan',{method:'POST',signal,headers:{'content-type':'application/json'},body:JSON.stringify({json:!!json,berat:!!berat,pesan:isi.map(q=>({role:q.role=='model'?'assistant':'user',content:q.parts.map(p=>p.text).join('\n')}))})});const j=await r.json();if(!r.ok||!j.teks){if(j.gagal)console.warn('Otak cadangan gagal: '+j.gagal.join('; '));return null}self.otakCadangan=[...(self.otakCadangan||[]),j.model];console.info('Dijawab otak cadangan: '+j.model);return{teks:j.teks,sumber:[]}}
  catch(e){if(signal?.aborted)throw{code:'cancelled'};return null}}
async function panggil(isi,{json,cari,signal,tekun,geser,lama,santai,obrol}){let kunci=baca(K,'');if(!kunci)kunci=await mintaKunci();if(!kunci)throw salah('Kunci API Gemini belum diisi. Buka menu Kunci API.');let akhir;
  const tidur=ms=>new Promise((ok,no)=>{const t=setTimeout(ok,ms);signal?.addEventListener('abort',()=>{clearTimeout(t);no({code:'cancelled'})},{once:true})});
  for(let putaran=0;putaran<2;putaran++){if(putaran)await tidur(self.jedaGemini??2e4);
  const urut=[...(obrol?['gemini-flash-latest','gemini-3.5-flash-lite','gemini-3.8-flash']:santai?['gemini-4-hydrogen','gemini-flash-latest','gemini-3.5-flash-lite']:geser?SEDANG:tekun?PINTAR:RINGAN)].sort((a,b)=>((rehat[a]||0)>Date.now())-((rehat[b]||0)>Date.now()));
  for(const m of urut){let extra=true;for(let c=0;c<2;c++){let r,j;const ac=new AbortController,batal=()=>ac.abort(),jam=setTimeout(batal,BATAS_WAKTU[tekun||lama?1:0]*(geser?1.6:1));signal?.addEventListener('abort',batal);
    try{r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',signal:ac.signal,headers:{'content-type':'application/json','x-goog-api-key':kunci},body:JSON.stringify({contents:isi,generationConfig:{maxOutputTokens:60000,...(extra&&m=='gemini-helium'&&{thinkingConfig:{thinkingLevel:tekun?'xhigh':'low'}}),...(json&&!cari&&{responseMimeType:'application/json'})},...(cari&&{tools:[{google_search:{}}]})})});j=await r.json()}
    catch(e){if(signal?.aborted)throw{code:'cancelled'};if(!r||ac.signal.aborted){akhir=salah(ac.signal.aborted?'Gemini terlalu lama menjawab. Coba lagi.':'Tidak bisa menghubungi Gemini. Periksa koneksi internet.');rehat[m]=Date.now()+3e5;break}j={}}
    finally{clearTimeout(jam);signal?.removeEventListener('abort',batal)}
    if(r.ok){const k=j.candidates?.[0],teks=(k?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(teks)return{teks,sumber:(k.groundingMetadata?.groundingChunks||[]).map(x=>x.web).filter(Boolean)};if(j.promptFeedback?.blockReason||k?.finishReason=='SAFETY')throw salah('Gemini menolak topik ini. Ubah topiknya, lalu coba lagi.');akhir=salah('Gemini tidak memberi jawaban. Coba lagi.');break}
    if(r.status==400&&/api key/i.test(j.error?.message||'')||r.status==401||r.status==403)throw salah('Kunci API Gemini ditolak. Periksa lagi di menu Kunci API.');
    if(r.status==400&&extra&&m=='gemini-helium'){extra=false;c=-1;continue}
    akhir=r.status==429?salah(cari?'cari-429':'Kuota gratis Gemini sedang habis. Coba lagi nanti; jatah harian terisi lagi sekitar jam 3 sore WIB.'):salah('Gemini sedang bermasalah ('+r.status+'). Coba lagi.');if(r.status>=500&&!c){await tidur(2500);continue}rehat[m]=Date.now()+(r.status==404?864e5:r.status==429&&/per day/i.test(JSON.stringify(j.error||''))?36e5:12e4);break}}
  if(cari)break;
  // tugas ringan langsung ke cadangan; cerita mencoba Gemini sekali lagi dulu demi mutu
  if(putaran||!tekun){const q=await cadangan(isi,{json,berat:tekun,signal});if(q)return q}}
  throw akhir}
const keIsi=x=>typeof x=='string'?[{role:'user',parts:[{text:x}]}]:x.map(q=>({role:q.role=='assistant'?'model':'user',parts:[{text:q.content}]}));
function urai(t){const f=/```(?:json)?\s*([\s\S]*?)```/.exec(t);for(const s of [t,f?.[1],t.slice(Math.min(...['{','['].map(c=>t.indexOf(c)).filter(i=>i>=0)),Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'))+1)])if(s)try{return JSON.parse(s)}catch{}throw salah('Jawaban Gemini tidak lengkap. Coba lagi, atau pilih durasi lebih pendek.')}
const inang=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return''}};
const sample=async(x,o={})=>{const r=await panggil(keIsi(x),{signal:o.signal});o.onText?.({text:r.teks,delta:r.teks});return{text:r.teks,truncated:false}};
sample.limits=async()=>({webSearch:{maxSearches:5}});
sample.json=async(x,o={})=>{if(!o.webSearch)return urai((await panggil(keIsi(x),{json:true,signal:o.signal,tekun:o.tekun,geser:o.ringan,santai:o.santai,obrol:o.obrol})).teks);
  const d=await dataTren();if(d){const boleh=new Set([...d.item.flatMap(i=>i.berita.map(b=>b.url)),...(d.sosial||[]).map(q=>q.url)]),t=x+`\n\nJANGAN mencari sendiri. Gunakan data Google Trends berikut (diambil ${new Date(d.waktu).toLocaleString('id-ID')}). "url" harus disalin persis dari data ini. Bila sebuah tren kurang pas dengan bidangnya, cari sudut yang menghubungkannya secara wajar, jangan dipaksakan.\n${JSON.stringify(d.item.map(i=>({negara:i.negara,tren:i.judul,pencarian:i.ramai,berita:i.berita})))}${d.sosial?.length?`\nYang sedang diberitakan media dari TikTok dan Facebook ("url" juga boleh dari sini, sebut platformnya di "alasan"):\n${JSON.stringify(d.sosial)}`:''}`;
    const j=urai((await panggil(keIsi(t),{json:true,signal:o.signal})).teks);if(Array.isArray(j))for(const q of j)if(!boleh.has(q.url))q.url='';return j}
  try{const r=await panggil(keIsi(x),{cari:true,signal:o.signal}),j=urai(r.teks);if(Array.isArray(j))for(const q of j){const h=inang(q.url),c=h&&r.sumber.find(s=>{const t=(s.title||'').toLowerCase().replace(/^www\./,'');return t&&(h.endsWith(t)||t.includes(h))});q.url=c?c.uri:''}return j}
  catch(e){if(e.message=='cari-429')throw salah('Pencarian Google tidak tersedia di kunci Gemini gratis. Jalankan dulu "Ambil data tren" di tab Actions GitHub, atau pilih Langsung pakai topik ini.');throw e}};
// data riset dari tren.json, dan "menonton" video YouTube publik langsung oleh Gemini
sample.riset=async()=>{const d=await dataTren();return{video:d?.video||[],sosial:d?.sosial||[],jam:d?.jam||[],dipantau:d?.dipantau||0,saya:d?.saya||[],tren:(d?.item||[]).map(i=>`${i.negara}: ${i.judul} (${i.ramai})`)}};
sample.nonton=async(ids,teks,o={})=>urai((await panggil([{role:'user',parts:[...ids.map(id=>({fileData:{fileUri:'https://www.youtube.com/watch?v='+id}})),{text:teks}]}],{json:true,signal:o.signal,lama:true})).teks);
sample.lihat=async(data,teks,o={})=>urai((await panggil([{role:'user',parts:[{inlineData:{mimeType:'image/jpeg',data}},{text:teks}]}],{json:true,signal:o.signal})).teks);
const D='proyek-video',isi=()=>baca(D,{}),dengar=new Set,kabari=()=>dengar.forEach(f=>f({docs:Object.entries(isi()).map(([id,d])=>({id,data:()=>d}))}));
const db={collection:()=>({doc:id=>({set:async d=>{const a=isi();a[id]=d;const v=Object.keys(a).filter(k=>k!='tim').sort();/* Ruang simpan browser dipakai bersama web lain di domain yang sama (mis. WMS), jadi dibatasi sekitar 1 MB. */while(JSON.stringify(a).length>5e5&&v.length>1)delete a[v.shift()];while(!tulisLS(D,a)&&v.length>1)delete a[v.shift()];kabari()},delete:async()=>{const a=isi();delete a[id];tulisLS(D,a);kabari()}}),onSnapshot:f=>{dengar.add(f);kabari()}})};
// ---------- suara hidup dari Gemini: jatah gratisnya kecil, jadi seluruh naskah dibaca dalam satu permintaan dan hasilnya diingat ----------
const TTS=['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts','gemini-3.1-flash-tts-preview'],PRIA=['Puck','Achird','Zubenelgenubi','Iapetus'],WANITA=['Leda','Laomedeia','Aoede','Sulafat'],ingat=new Map;
self.suaraGemini=async(L,P,sig)=>{const kunci=baca(K,'');if(!kunci)throw{kode:'tts',pesan:'Kunci API Gemini belum diisi.'};const n=P.narator||{},bh=[...(P.judul||'')].reduce((a,c)=>a+c.charCodeAt(0),0),tk=L.find(l=>l.siapa)?.siapa,jt=P.pemeran?.[tk]?.jenis,nar=n.tetap?(n.jenis=='wanita'?'Sulafat':'Achird'):(n.jenis=='wanita'?WANITA:PRIA)[bh%4],tok=jt=='wanita'?['Zephyr','Autonoe'][bh%2]:['Fenrir','Sadachbia'][bh%2],gy=(n.gaya||'santai, jelas')+(P.nada&&P.nada!='lucu'?', tenang dan dekat, seperti bercerita ke satu orang, tidak dibuat-buat':', tempo cepat, lidah Indonesia sehari-hari');
  const g=[];for(const l of L){const s=l.siapa?'TOKOH':'NARATOR',q=g.at(-1);if(q&&q.s==s)q.t+=' '+l.lafal;else g.push({s,t:l.lafal})}const id=JSON.stringify([g,nar,tok,gy]);if(ingat.has(id))return ingat.get(id);let akhir='';
  for(const m of TTS){const ac=new AbortController,b=()=>ac.abort(),jam=setTimeout(b,24e4);sig?.addEventListener('abort',b);try{
    const isi=g.map(q=>({type:'text',text:q.t,annotations:[{type:'speech_metadata',...(tk?{speaker:q.s}:{}),style:q.s=='TOKOH'?(P.nada&&P.nada!='lucu'?'alami, seperti orang sungguhan bicara':'ekspresif, kocak, spontan'):gy}]}));
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',signal:ac.signal,headers:{'content-type':'application/json','x-goog-api-key':kunci},body:JSON.stringify({model:m,input:[{type:'user_input',content:isi}],response_format:{type:'audio'},generation_config:{speech_config:tk?{speakers:[{speaker:'NARATOR',voice:nar},{speaker:'TOKOH',voice:tok}]}:[{voice:nar}]}})}),j=await r.json().catch(()=>({}));
    if(!r.ok){akhir=r.status==429?'Jatah suara gratis Gemini hari ini sudah habis.':'Suara Gemini sedang bermasalah ('+r.status+').';continue}const d=j.steps?.flatMap(x=>x.content||[]).find(x=>x.data&&/audio/.test(x.mime_type||x.type));if(!d){akhir='Gemini tidak mengirim suara.';continue}
    const s=atob(d.data),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const v=new DataView(u.buffer);let o=0,laju=24000;if(s.startsWith('RIFF')){o=12;while(o+8<u.length){const t=s.substr(o,4),z=v.getUint32(o+4,true);if(t=='fmt ')laju=v.getUint32(o+12,true);if(t=='data'){o+=8;break}o+=8+z+z%2}}
    const q=new Float32Array((u.length-o)>>1);for(let i=0;i<q.length;i++)q[i]=v.getInt16(o+i*2,true)/32768;if(q.length<laju){akhir='Suara dari Gemini kosong.';continue}const h={data:q,laju,model:m};ingat.set(id,h);if(ingat.size>4)ingat.delete(ingat.keys().next().value);return h}
   catch(e){if(sig?.aborted)throw{code:'cancelled'};akhir='Suara Gemini terlalu lama atau koneksi terputus.'}finally{clearTimeout(jam);sig?.removeEventListener('abort',b)}}
  throw{kode:'tts',pesan:akhir}};
const downloads={save:async({filename,data})=>{const u=URL.createObjectURL(data),a=Object.assign(document.createElement('a'),{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);return{status:'saved'}}};
window.claude={use:async n=>({sample,db,downloads,user:{id:async()=>'saya'}})[n]??null};
document.getElementById('menuKunci').onclick=e=>{e.preventDefault();mintaKunci()};

// ---------- pindah data ke alamat web lain; kunci API sengaja tidak ikut ----------
const DATA=['proyek-video','cerita-lalu','pelajaran-tim2','contoh-cerita','riset-gaya','ciri-khas','akun-media','target-cuan','ilmu-tim'],ketData=t=>document.getElementById('ketData').textContent=t;
document.getElementById('simpanData').onclick=()=>{const isi={};for(const k of DATA){const v=localStorage.getItem(k);if(v!=null)isi[k]=v}downloads.save({filename:'data-agen-video.json',data:new Blob([JSON.stringify({jenis:'agen-video',waktu:Date.now(),isi})],{type:'application/json'})});ketData('File data-agen-video.json tersimpan di folder unduhan.')};
document.getElementById('ambilData').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.jenis!='agen-video'||!j.isi)throw 0;const a=DATA.filter(k=>typeof j.isi[k]=='string');if(!a.length)throw 0;for(const k of a)localStorage.setItem(k,j.isi[k]);ketData('Data masuk. Halaman dimuat ulang.');setTimeout(()=>location.reload(),900)}catch{ketData('File ini bukan data dari Agen Video Shorts, atau ruang simpan browser penuh.')}};
// ---------- n8n ----------
const N='webhook-n8n',$=i=>document.getElementById(i),atur=()=>baca(N,{url:'',oto:false});let jadi=null,sibuk=false;const BATAS=15.5e6; // batas bawaan webhook n8n 16 MB
self.batasLaju=d=>atur().url?Math.min(6e6,Math.max(1.2e6,(14e6*8)/d-128e3)):Math.min(6e6,72e7/d);
const tampil=()=>{$('kirimN8n').hidden=!(jadi&&atur().url)};
async function kirim(){const u=atur().url;if(!jadi||!u||sibuk)return;const v=jadi,k=$('ketN8n');if(v.blob.size>BATAS){k.textContent='Video lebih dari 16 MB, batas bawaan n8n. Render ulang supaya ukurannya disesuaikan.';return}
  sibuk=true;$('kirimN8n').disabled=true;k.textContent='Mengirim ke n8n';const f=new FormData;f.append('judul',v.judul.slice(0,100));f.append('caption',v.caption());f.append('dibuat',new Date().toISOString());f.append('video',v.blob,'video.mp4');
  try{const r=await fetch(u,{method:'POST',body:f});if(!r.ok)throw r.status;k.textContent='Terkirim ke n8n.';v.catat('Terkirim ke n8n: '+v.judul)}
  catch(e){k.textContent=e==404?'Webhook n8n tidak ditemukan. Pastikan workflow aktif dan yang dipakai Production URL.':e==413?'n8n menolak karena ukuran. Naikkan N8N_PAYLOAD_SIZE_MAX di server n8n.':typeof e=='number'?'n8n menjawab error '+e+'. Cek tab Executions di n8n.':'n8n tidak bisa dihubungi. Periksa URL-nya dan opsi Allowed Origins di node Webhook.';v.catat('Gagal kirim ke n8n: '+k.textContent)}
  finally{sibuk=false;$('kirimN8n').disabled=false}}
document.addEventListener('video-jadi',e=>{jadi=e.detail;$('ketN8n').textContent='';tampil();if(atur().url&&atur().oto)kirim()});document.addEventListener('video-batal',()=>{jadi=null;$('ketN8n').textContent='';tampil()});$('kirimN8n').onclick=kirim;
$('menuN8n').onclick=e=>{e.preventDefault();const d=$('n8nDialog'),a=atur();$('n8nUrl').value=a.url;$('n8nOto').checked=a.oto;d.onclose=()=>{if(d.returnValue=='simpan')tulisLS(N,{url:/^https?:\/\//.test($('n8nUrl').value.trim())?$('n8nUrl').value.trim():'',oto:$('n8nOto').checked});else if(d.returnValue=='hapus')tulisLS(N,{url:'',oto:false});d.returnValue='';tampil()};d.showModal()};
}
