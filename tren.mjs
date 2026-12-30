// Dijalankan GitHub Actions: kumpulkan bahan riset ke tren.json.
// 1) Google Trends, 2) kabar viral TikTok dan Facebook dari RSS media, 3) Shorts yang laju tontonannya paling kencang dari RSS resmi YouTube.
import {writeFile,readFile} from 'node:fs/promises';
const S=JSON.parse(await readFile('setelan.json','utf8')),NEGARA={ID:'Indonesia',US:'Amerika Serikat',KR:'Korea Selatan',JP:'Jepang',GB:'Inggris',MY:'Malaysia'};
const bersih=s=>s.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&apos;|&#0?39;|&#8217;/g,"'").replace(/&quot;|&#822[01];/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const ambil=(x,t)=>bersih(new RegExp(`<${t}(?: [^>]*)?>([\\s\\S]*?)</${t}>`).exec(x)?.[1]||'');
const feed=async u=>{const r=await fetch(u,{headers:{'user-agent':'Mozilla/5.0 (compatible; AgenVideoShorts/1.0)'},signal:AbortSignal.timeout(2e4)});if(!r.ok)throw Error('HTTP '+r.status);return r.text()};
const TABU=/\b(korban|longsor|banjir|gempa|tsunami|kebakaran|kecelakaan|tewas|meninggal|mayat|jenazah|bunuh|pembunuhan|perkosa\w*|pelecehan|penganiayaan|perang|teror|bom|wafat|duka|musibah|bencana|narkoba|judi|asusila|mesum|cerai|selingkuh|seks\w*|pornografi|objektivikasi|cyberbull\w*|perundungan|hoaks|polisi|tersangka|pidana|penipuan|menteri|presiden|dpr|pemilu|partai|gugat\w*|lawsuit|court|killed|death|died|murder|shooting|trump|congress|sexual|porn)\b/i;
const item=[];
for(const [g,negara] of Object.entries(NEGARA))try{const x=await feed(`https://trends.google.com/trending/rss?geo=${g}`);
  for(const [,i] of [...x.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,g=='ID'?20:8))item.push({negara,judul:ambil(i,'title'),ramai:ambil(i,'ht:approx_traffic'),berita:[...i.matchAll(/<ht:news_item>([\s\S]*?)<\/ht:news_item>/g)].slice(0,2).map(m=>({judul:ambil(m[1],'ht:news_item_title'),url:ambil(m[1],'ht:news_item_url'),sumber:ambil(m[1],'ht:news_item_source')})).filter(b=>/^https?:/.test(b.url))})}
  catch(e){console.error(negara,e.message)}
if(!item.length){console.error('Tidak ada data');process.exit(1)}

// TikTok dan Facebook tidak punya data tren terbuka yang gratis, jadi yang dibaca adalah media yang memberitakannya.
const sosial=[],kini=Date.now();for(const u of S.riset?.feed_media||[])try{const x=await feed(u),a=[...x.matchAll(/<(item|entry)[ >]([\s\S]*?)<\/\1>/g)].map(m=>m[2]);let n=0;
  for(const i of a){const judul=ambil(i,'title'),isi=judul+' '+ambil(i,'description')+' '+ambil(i,'summary'),url=ambil(i,'link')||/<link[^>]*href="([^"]+)"/.exec(i)?.[1]||'',platform=/tik\s?tok/i.test(isi)?'TikTok':/facebook|\breels?\b/i.test(isi)?'Facebook':/viral|warganet|netizen|medsos|media sosial|\bfyp\b/i.test(isi)?'Media sosial':'';
    if(!platform||TABU.test(isi)||!/^https?:/.test(url)||sosial.some(q=>q.judul==judul))continue;n++;sosial.push({platform,judul:judul.slice(0,160),url,sumber:new URL(u).hostname.replace(/^(www|rss|feed)\./,''),dilihat:kini})}
  console.log('media',new URL(u).hostname,a.length,'berita,',n,'soal media sosial')}catch(e){console.error('media',u,e.message)}
// kabar tujuh hari terakhir tetap disimpan, karena RSS hanya memuat berita terbaru
const lama=await readFile('tren.json','utf8').then(JSON.parse).catch(()=>({}));for(const q of lama.sosial||[])if(kini-(q.dilihat||0)<7*864e5&&!TABU.test(q.judul)&&!sosial.some(z=>z.url==q.url))sosial.push(q);
sosial.sort((a,b)=>(b.platform!='Media sosial')-(a.platform!='Media sosial'));

const kanal=async(id,nama)=>{const x=await feed('https://www.youtube.com/feeds/videos.xml?channel_id='+encodeURIComponent(id));return[...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([,e])=>{const terbit=ambil(e,'published'),tonton=+(/views="(\d+)"/.exec(e)?.[1]||0),hari=Math.max(.5,(Date.now()-new Date(terbit))/864e5);return{id:ambil(e,'yt:videoId'),judul:ambil(e,'title').slice(0,120),kanal:nama||ambil(x,'title'),pendek:/\/shorts\//.test(e),tonton,suka:+(/starRating count="(\d+)"/.exec(e)?.[1]||0),terbit,hari:Math.round(hari),laju:Math.round(tonton/hari)}})};
let semua=[];for(const k of S.riset?.kanal_dipantau||[])try{const v=(await kanal(k.id,k.nama)).filter(q=>q.pendek);semua.push(...v);console.log('kanal',k.nama,v.length)}catch(e){console.error('kanal',k.nama,e.message)}
semua=semua.filter(q=>q.hari<=60&&!TABU.test(q.judul)).sort((a,b)=>b.laju-a.laju);
const per={},video=semua.filter(q=>(per[q.kanal]=(per[q.kanal]||0)+1)<=3).slice(0,12);
// jam unggah yang paling sering dipakai video terlaris (WIB)
const jm={};for(const q of semua.slice(0,20)){const j=(new Date(q.terbit).getUTCHours()+7)%24;jm[j]=(jm[j]||0)+1}const jam=Object.entries(jm).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([j,n])=>({jam:+j,video:n}));
let saya=[];if(/^UC[\w-]{20,}$/.test(S.riset?.kanal_saya||''))try{saya=(await kanal(S.riset.kanal_saya)).map(({id,judul,tonton,suka,terbit,hari})=>({id,judul,tonton,suka,terbit,hari,riwayat:[...((lama.saya||[]).find(q=>q.id==id)?.riwayat||[]),[Date.now(),tonton,suka]].slice(-40)}))}catch(e){console.error('kanal sendiri',e.message);saya=lama.saya||[]}
const ps={},terpilih=sosial.filter(q=>(ps[q.sumber]=(ps[q.sumber]||0)+1)<=5).slice(0,30); // paling banyak lima per media
await writeFile('tren.json',JSON.stringify({waktu:Date.now(),item,sosial:terpilih,video,jam,dipantau:Math.min(20,semua.length),saya}));console.log(item.length,'tren,',sosial.length,'kabar media sosial,',video.length,'video acuan');
