// Alamat /cadangan di Cloudflare Pages. Sudah dijaga login oleh _middleware.js; kunci tidak pernah dikirim ke browser.
import {jawab} from '../cadangan.mjs';
export async function onRequestPost({request:q,env}){if(q.headers.get('origin')!=new URL(q.url).origin||!/^application\/json/.test(q.headers.get('content-type')||''))return new Response('Ditolak',{status:403});
  const x=await q.json().catch(()=>null);if(!x)return Response.json({pesan:'Permintaan tidak sah.'},{status:400});const r=await jawab(x,env);return Response.json(r.isi,{status:r.status})}
