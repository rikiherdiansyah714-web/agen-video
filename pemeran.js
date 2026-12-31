// Pemeran bergambar: delapan tokoh tetap channel. Gambarnya dibuat di Gemini, lalu dipasang di dalam dunia 3D (dunia.js).
// Tiap berkas pemeran-*.webp berisi 8 pose (4 kolom x 2 baris): biasa, biasa bicara, menjelaskan, menjelaskan bicara, tertawa, tersenyum, sedih, kaget.
const PEMERAN={
  penjual:{ket:'mas penjual atau pedagang, 30-an, kaus kuning, celemek cokelat',jenis:'pria',umur:'muda',ciri:/celemek/},
  kurir:{ket:'mas kurir atau sopir, 25-an, topi dan jaket merah, tas selempang',jenis:'pria',umur:'muda',ciri:/topi|helm|jaket|rompi/},
  perantau:{ket:'pemuda perantau, buruh, mahasiswa, atau karyawan, 22-an, kemeja flanel biru, ransel',jenis:'pria',umur:'muda',ciri:/ikal|jabrik|belah|kemeja/},
  ibu:{ket:'ibu atau istri, 35-an, hijab merah muda, tunik ungu',jenis:'wanita',umur:'muda',ciri:/hijab|daster|celemek/},
  gadis:{ket:'perempuan pekerja muda, 25-an, rambut sebahu, blus krem',jenis:'wanita',umur:'muda',ciri:/panjang|cepol|kuncir|kemeja|jas/},
  anak:{ket:'anak laki-laki SD, kemeja putih, celana merah, ransel biru',jenis:'pria',umur:'anak',ciri:/$^/},
  kakek:{ket:'bapak tua atau kakek, 65-an, peci hitam, batik cokelat, sarung',jenis:'pria',umur:'tua',ciri:/peci/},
  nenek:{ket:'nenek, 70-an, sanggul putih, kebaya biru',jenis:'wanita',umur:'tua',ciri:/cepol|kemeja/}};
const Pemeran=(()=>{const siap={};
  // pilihan sutradara dipakai lebih dulu; sisanya dicocokkan dari jenis, umur, dan penampilan, tanpa kembar selama masih ada
  function cocokkan(pel){const h={},pakai=new Set,id=Object.keys(pel||{});for(const i of id){const g=Object.keys(PEMERAN).find(n=>PEMERAN[n].nama?.test(pel[i].nama||''))||pel[i].gambar;if(PEMERAN[g]&&!pakai.has(g)){h[i]=g;pakai.add(g)}}
    for(const i of id){if(h[i])continue;const p=pel[i],s=`${p.rambut} ${p.baju}`;let b=null,m=-1e9;for(const [n,q] of Object.entries(PEMERAN)){const v=(q.umur==(p.umur||'muda')?6:0)+(q.jenis==(p.jenis||'pria')?5:0)+(q.ciri.test(s)?2:0)-(pakai.has(n)?4.5:0);if(v>m){m=v;b=n}}h[i]=b;pakai.add(b)}return h}
  async function muat(n){if(siap[n])return;for(let c=0;;c++)try{const i=new Image;i.src=`pemeran-${n}.webp?v=1`+(c?'&c='+c:'');await i.decode();siap[n]=i;return}catch(e){if(c>=2)throw Error('Gambar pemeran '+n+' gagal dimuat.');await new Promise(r=>setTimeout(r,800*(c+1)))}}
  // satu saja gagal dimuat, semua kembali ke tokoh 3D supaya gayanya tidak campur
  async function pasang(pel){if(!pel)return pel;const h=cocokkan(pel);try{await Promise.all(Object.values(h).map(muat))}catch(e){console.warn(e.message+' Memakai tokoh 3D.');return pel}return Object.fromEntries(Object.entries(pel).map(([i,p])=>[i,{...p,pakaiGambar:h[i]}]))}
  const prompt=()=>`- PEMERAN BERGAMBAR: setiap tokoh diperankan salah satu pemeran tetap ini. Isi "gambar" pada tiap pemeran dengan namanya, pilih yang paling cocok dengan umur, jenis kelamin, dan pekerjaannya, dan jangan memakai pemeran yang sama untuk dua tokoh: ${Object.entries(PEMERAN).map(([n,q])=>`${n} (${q.ket})`).join('; ')}. Tambahkan "gambar":"" di tiap pemeran pada JSON. Penampilan mereka sudah tetap, jadi "jenis", "umur", "rambut", dan "baju" mengikuti keterangan itu.
- Pemeran bergambar selalu berdiri menghadap penonton. Jangan pakai aksi duduk, tidur, motoran, nari, angkat, atau mohon. Ceritakan lewat rasa, jarak kamera, benda, dan tempat.`;
  return{cocokkan,pasang,prompt,gambar:n=>siap[n],aktif:()=>document.getElementById('gayatokoh')?.value=='gambar'}})();
