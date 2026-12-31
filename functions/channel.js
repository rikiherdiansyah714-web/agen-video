// Angka channel langsung dari RSS resmi YouTube. Dijaga login oleh _middleware.js, jadi hanya pemilik yang membuka.
import S from '../setelan.json';
const ambil=(x,t)=>(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`).exec(x)?.[1]||'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
export async function onRequestGet(){const id=S.riset?.kanal_saya||'';if(!/^UC[\w-]{20,}$/.test(id))return Response.json({pesan:'Channel belum diatur.'},{status:404});
  try{const r=await fetch('https://www.youtube.com/feeds/videos.xml?channel_id='+id,{signal:AbortSignal.timeout(8000),cf:{cacheTtl:240,cacheEverything:true}});if(!r.ok)throw Error('HTTP '+r.status);const x=await r.text();
    const video=[...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([,e])=>({id:ambil(e,'yt:videoId'),judul:ambil(e,'title').slice(0,120),tonton:+(/views="(\d+)"/.exec(e)?.[1]||0),suka:+(/starRating count="(\d+)"/.exec(e)?.[1]||0),terbit:ambil(e,'published')})).filter(v=>v.id);
    return Response.json({w:Date.now(),video})}catch(e){return Response.json({pesan:'YouTube belum menjawab.'},{status:502})}}
