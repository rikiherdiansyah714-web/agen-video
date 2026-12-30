// Dijalankan GitHub Actions: membuka web ini di Chrome tanpa layar, menyuruh tim membuat video, lalu melapor ke Telegram.
// Log repo publik bisa dibaca semua orang, jadi isi laporan dan kunci tidak pernah dicetak ke log.
import http from 'node:http';import {readFile,writeFile,mkdtemp} from 'node:fs/promises';import {execFileSync} from 'node:child_process';import path from 'node:path';import os from 'node:os';import puppeteer from 'puppeteer-core';
const E=process.env,TG=(E.TELEGRAM_API||'https://api.telegram.org')+'/bot'+E.TELEGRAM_BOT_TOKEN,CHAT=(E.TELEGRAM_CHAT_ID||'').trim(),akar=import.meta.dirname;
const aman=s=>String(s??'').replaceAll(E.TELEGRAM_BOT_TOKEN||'\0','***').replaceAll(E.GEMINI_API_KEY||'\0','***');
async function tg(cara,isi,berkas){for(let c=0;;c++)try{let o;if(berkas){const f=new FormData;for(const [k,v] of Object.entries(isi))f.append(k,typeof v=='object'?JSON.stringify(v):String(v));for(const [k,v] of Object.entries(berkas))f.append(k,v,v.name);o={method:'POST',body:f}}else o={method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(isi)};
  const r=await(await fetch(TG+'/'+cara,o)).json();if(!r.ok)throw Object.assign(Error(cara+': '+r.description),{kode:r.error_code,tunggu:r.parameters?.retry_after});return r.result}catch(e){if(c>=3||(e.kode&&e.kode!=429&&e.kode<500))throw Error(aman(e.message));await new Promise(r=>setTimeout(r,(e.tunggu||2**c*2)*1000))}}
const kirim=(t,x={})=>tg('sendMessage',{chat_id:CHAT,text:t.slice(0,4000),link_preview_options:{is_disabled:true},...x});
const baca=async f=>JSON.parse(await readFile(path.join(akar,f),'utf8'));
const S=await baca('setelan.json'),riwayat=await baca('riwayat.json').catch(()=>[]);
const URUT=[['tren','Cari yang viral'],['topik','Pilih topik'],['naskah','Tulis cerita'],['uji','Tes ke penonton'],['edit','Perbaiki cerita'],['sutradara','Atur adegan'],['gambar','Gambar benda khusus'],['suara','Isi suara'],['video','Render video']],nm=id=>S.nama_karyawan?.[id]||id;

const JENIS={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
function layani(){return new Promise(ok=>{const s=http.createServer(async(q,r)=>{try{const p=path.normalize(decodeURIComponent(new URL(q.url,'http://x').pathname)).replace(/^\/+/,'')||'index.html';if(p.startsWith('.')||p.includes('node_modules'))throw 0;const b=await readFile(path.join(akar,p));r.writeHead(200,{'content-type':JENIS[path.extname(p)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1',()=>ok(s))})}

async function buat({topik,langsung}){
  const mulai=Date.now(),hari=Math.floor((mulai+7*36e5)/864e5),gaya=S.gaya_video=='bergantian'?['kartun','modern'][hari%2]:S.gaya_video;topik||=S.topik[hari%S.topik.length];
  const pesan=await kirim(`${nm('topik')}: Tugas diterima. Tim mulai kerja.\nBidang: ${topik}`),srv=await layani(),url='http://127.0.0.1:'+srv.address().port+'/';
  const br=await puppeteer.launch({executablePath:E.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required'],protocolTimeout:600000});
  let terakhir='';try{const pg=await br.newPage();await pg.setViewport({width:1200,height:900});await pg.setRequestInterception(true);const uji=E.UJI_MODUL?(await import(E.UJI_MODUL)).default:null;
    pg.on('request',q=>{if(uji&&uji(q))return;q.continue()});
    const lewat=riwayat.slice(-25).map(x=>x.judul).join('; ');
    await pg.evaluateOnNewDocument((k,tim,cl)=>{self.tanpaKantor=true;self.mutuRingan=true;self.lebar3D=720;localStorage.setItem('cerita-lalu',JSON.stringify(cl.lalu));localStorage.setItem('pelajaran-tim2',JSON.stringify({uji:cl.uji}));localStorage.setItem('kunci-gemini',JSON.stringify(k));localStorage.setItem('proyek-video',JSON.stringify({tim}));document.addEventListener('video-jadi',e=>{window.__jadi=e.detail})},E.GEMINI_API_KEY,{nama:S.nama_karyawan||{},arahan:lewat?{tren:'Jangan mengulang topik yang mirip dengan ini: '+lewat,topik:'Jangan pilih topik yang mirip dengan ini: '+lewat}:{}},{lalu:riwayat.slice(-12).map(x=>({b:x.bentuk||'',j:x.judul})),uji:riwayat.slice(-8).map(x=>x.catatan).filter(Boolean)});
    await pg.goto(url,{waitUntil:'networkidle2',timeout:120000});await pg.waitForFunction(()=>!document.getElementById('jalan').disabled&&document.querySelector('.adg'),{timeout:60000});
    await pg.evaluate(()=>{self.batasLaju=d=>Math.min(6e6,44e6*8/d-128e3)}); // batas kirim video bot Telegram 50 MB
    await pg.evaluate((o)=>{const $=i=>document.getElementById(i);for(const [i,v] of Object.entries(o.f)){if(v==null||v==='')continue;const e=$(i),l=e.value;e.value=v;if(e.tagName=='SELECT'&&e.value!==v)e.value=l}$(o.langsung?'s-langsung':'s-tren').checked=true;$('form').requestSubmit()},{langsung,f:{topik,wilayah:S.cari_viral_di,gayavideo:gaya,durasi:String(S.durasi),gaya:S.gaya_bahasa,tokoh:S.pembawa_cerita,tema:S.warna,visual:S.grafik_suara,akun:S.nama_akun,cara:'auto',suara:S.suara||'gemini'}});
    const lihat=()=>pg.evaluate(()=>({kerja:!document.getElementById('henti').hidden,jadi:!!window.__jadi,t:[...document.querySelectorAll('#tahap>li')].map(l=>({st:l.className,ket:[...l.querySelectorAll(':scope>div>span.kecil:not(.siapa)')].map(x=>x.textContent).join(' ')}))}));
    const papan=x=>URUT.map(([id,n],i)=>{const q=x.t[i]||{};return({selesai:'✅',jalan:'⏳',gagal:'❌'}[q.st]||'▫️')+` ${nm(id)}, ${n}`+(q.st=='selesai'||q.st=='gagal'?`\n     ${q.ket.slice(0,220)}`:'')}).join('\n');
    let x,ubah=0;for(;;){await new Promise(r=>setTimeout(r,2500));x=await lihat();const p=papan(x);if(p!=terakhir&&Date.now()-ubah>4000){terakhir=p;ubah=Date.now();await tg('editMessageText',{chat_id:CHAT,message_id:pesan.message_id,text:`Bidang: ${topik}\n\n${p}`.slice(0,4000)}).catch(()=>{})}
      if(!x.kerja)break;if(Date.now()-mulai>100*6e4)throw Error('Lebih dari 100 menit, dihentikan.')}
    await tg('editMessageText',{chat_id:CHAT,message_id:pesan.message_id,text:`Bidang: ${topik}\n\n${papan(x)}`.slice(0,4000)}).catch(()=>{});
    if(!x.jadi){const g=x.t.findIndex(q=>q.st=='gagal');throw Error(g>=0?`${nm(URUT[g][0])} berhenti: ${x.t[g].ket}`:'Video tidak selesai.')}
    await new Promise(r=>setTimeout(r,15000)); // biarkan obrolan tim selesai
    const d=await pg.evaluate(()=>({catatan:(()=>{try{return JSON.parse(localStorage.getItem('pelajaran-tim2')).uji.at(-1)||''}catch{return''}})(),bentuk:(()=>{try{return JSON.parse(localStorage.getItem('cerita-lalu')).at(-1).b}catch{return''}})(),judul:__jadi.judul,caption:__jadi.caption(),besar:__jadi.blob.size,obrolan:[...document.querySelectorAll('#daftarObrolan li')].map(l=>l.querySelector('b').textContent.split(' ke ')[0]+': '+l.querySelector('p').textContent),topik:[...document.querySelectorAll('.tren article')].map(a=>({pilih:a.className=='terpilih',judul:a.querySelector('b').textContent,url:a.querySelector('a')?.href||''}))}));
    const bag=[],K=3e6;for(let i=0;i<d.besar;i+=K)bag.push(Buffer.from(await pg.evaluate(async(i,K)=>{const u=new Uint8Array(await __jadi.blob.slice(i,i+K).arrayBuffer());let s='';for(let j=0;j<u.length;j+=32768)s+=String.fromCharCode(...u.subarray(j,j+32768));return btoa(s)},i,K),'base64'));
    const dir=await mkdtemp(path.join(os.tmpdir(),'v-')),a=path.join(dir,'a.mp4'),b=path.join(dir,'b.mp4');await writeFile(a,Buffer.concat(bag));execFileSync('ffmpeg',['-y','-loglevel','error','-i',a,'-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',b]); // Chrome di server memakai suara Opus; diganti AAC supaya diterima semua aplikasi
    const nama=(d.judul.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'video')+'.mp4';
    await tg('sendVideo',{chat_id:CHAT,caption:d.judul.slice(0,1000),width:1080,height:1920,supports_streaming:true},{video:new File([await readFile(b)],nama,{type:'video/mp4'})});
    await kirim(d.caption||d.judul);
    if(d.obrolan.length)await kirim('Obrolan tim\n\n'+d.obrolan.join('\n'));
    const lain=d.topik.map(q=>`${q.pilih?'👉':'•'} ${q.judul}${q.url?'\n   '+q.url:''}`).join('\n');
    await kirim(`Laporan ${nm('topik')}\nVideo: ${d.judul}\nWaktu kerja: ${Math.round((Date.now()-mulai)/6e4)||1} menit\n${lain?'\nTopik yang dipertimbangkan:\n'+lain:''}\n\nCek isi dan angkanya sebelum diunggah. Mau video lain? Balas: /buat topik Anda`);
    riwayat.push({waktu:new Date().toISOString().slice(0,10),judul:d.judul,bentuk:d.bentuk,catatan:d.catatan});await writeFile(path.join(akar,'riwayat.json'),JSON.stringify(riwayat.slice(-60),null,1)+'\n');return true}
  catch(e){await kirim(`${nm('topik')}: Video hari ini gagal.\n${aman(e.message).slice(0,600)}\n\nCoba lagi dengan /buat, atau kirim pesan ini ke Claude.`).catch(()=>{});throw Error('Gagal membuat video')}
  finally{await br.close().catch(()=>{});srv.close()}}

const BANTUAN='Perintah yang bisa dipakai:\n/buat cari yang viral lalu buat video\n/buat topik Anda, langsung buat video topik itu\n/tren lihat yang sedang ramai\n/bantuan lihat daftar ini\n\nPerintah diperiksa berkala, jadi balasannya bisa terlambat beberapa menit.';
async function perintah(){const u=await tg('getUpdates',{timeout:0,allowed_updates:['message']});if(!u.length)return;let tugas=null;await tg('getUpdates',{offset:u.at(-1).update_id+1,timeout:0,allowed_updates:['message']}); // tandai sudah dibaca
  for(const {message:m} of u){if(!m?.text)continue;const dari=String(m.chat.id);if(!CHAT){await tg('sendMessage',{chat_id:dari,text:`Chat ID Anda: ${dari}\nSimpan di GitHub Secrets dengan nama TELEGRAM_CHAT_ID.`});continue}if(dari!=CHAT)continue; // hanya pemilik yang boleh memerintah
    const [,c,isi='']=/^\/(\w+)(?:@\w+)?\s*([\s\S]*)$/.exec(m.text.trim())||[];if(c=='buat')tugas={topik:isi.trim().slice(0,200),langsung:!!isi.trim()};
    else if(c=='tren'){const t=await baca('tren.json');await kirim(!t.item.length?'Data tren belum ada. Jalankan "Ambil data tren" di GitHub Actions.':`Yang ramai di Google Trends (${new Date(t.waktu).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})}):\n\n`+t.item.filter((_,i,a)=>a.slice(0,i).filter(q=>q.negara==a[i].negara).length<5).map(q=>`${q.negara}: ${q.judul} (${q.ramai})`).join('\n'))}
    else await kirim(BANTUAN)}
  if(tugas)await buat(tugas)}

const cumaPerintah=E.MODE=='perintah'||(E.TELEGRAM_BOT_TOKEN&&!CHAT); // tanpa chat ID: bot membalas pesan dengan chat ID pengirim
const perlu=['TELEGRAM_BOT_TOKEN',...(cumaPerintah?[]:['TELEGRAM_CHAT_ID','GEMINI_API_KEY'])].filter(k=>!E[k]);
if(perlu.length){console.log('Belum diisi di GitHub Secrets: '+perlu.join(', ')+'. Dilewati.');process.exit(0)}
try{if(cumaPerintah)await perintah();else await buat({topik:(E.TOPIK||'').trim().slice(0,200),langsung:!!(E.TOPIK||'').trim()});console.log('Selesai')}catch(e){console.error(aman(e.message));process.exit(1)}
