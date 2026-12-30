// Dijalankan GitHub Actions: mengambil Google Trends beberapa negara ke tren.json
import {writeFile} from 'node:fs/promises';
const NEGARA={ID:'Indonesia',US:'Amerika Serikat',KR:'Korea Selatan',JP:'Jepang',GB:'Inggris',MY:'Malaysia'};
const bersih=s=>s.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&apos;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
const ambil=(x,t)=>bersih(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`).exec(x)?.[1]||'');
const item=[];
for(const [g,negara] of Object.entries(NEGARA))try{const r=await fetch(`https://trends.google.com/trending/rss?geo=${g}`,{headers:{'user-agent':'Mozilla/5.0'}});if(!r.ok)throw Error(r.status);const x=await r.text();
  for(const [,i] of [...x.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,g=='ID'?20:8))item.push({negara,judul:ambil(i,'title'),ramai:ambil(i,'ht:approx_traffic'),berita:[...i.matchAll(/<ht:news_item>([\s\S]*?)<\/ht:news_item>/g)].slice(0,2).map(m=>({judul:ambil(m[1],'ht:news_item_title'),url:ambil(m[1],'ht:news_item_url'),sumber:ambil(m[1],'ht:news_item_source')})).filter(b=>/^https?:/.test(b.url))})}
  catch(e){console.error(negara,e.message)}
if(!item.length){console.error('Tidak ada data');process.exit(1)}
await writeFile('tren.json',JSON.stringify({waktu:Date.now(),item}));console.log(item.length,'tren');
