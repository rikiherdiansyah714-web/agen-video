// Waktu nongkrong: saat tidak ada tugas, tim duduk di teras dan membahas data asli. Hasilnya "ilmu" yang dibaca lagi saat bekerja.
function buatSantai({$,el,nm,arah,teks,catat,sample,sibuk,riset,laporan,pelajaran,ciri,tulis}){
  const LS='ilmu-tim',JAM=36e5,baca=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},simpan=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  const UNTUK={topik:'Pilih topik',naskah:'Cerita',uji:'Tes penonton',edit:'Penyuntingan',sutradara:'Adegan',upload:'Judul dan sampul',akun:'Pemasaran'};
  const TEMA=['Dua detik pertama: apa yang bikin orang berhenti menggeser','Kenapa sebuah cerita diselesaikan sampai akhir','Judul dan sampul yang bikin penasaran tanpa menipu','Sambungan antar adegan supaya cerita tidak terasa lompat','Humor yang lahir dari tokohnya, bukan tempelan','Kalimat penutup yang bikin orang menulis komentar','Topik ramai mana yang bisa jadi cerita orang kecil','Angka video kita: apa yang naik, apa yang turun, dan dugaan sebabnya'];
  const KOSONG={w:0,aturan:[],sesi:[]};let D=KOSONG,riw=[],istirahat=false,shift=null,sejak=Date.now(),putar=0,no=0,baris=0,siap=false,paksa=0;
  const rapi=d=>({w:+d?.w||0,aturan:(d?.aturan||[]).filter(a=>a?.aturan&&UNTUK[a.untuk]&&Date.now()-a.w<21*24*JAM).sort((a,b)=>b.w-a.w).slice(0,14),sesi:(d?.sesi||[]).filter(s=>s?.obrolan?.length).sort((a,b)=>b.w-a.w).slice(0,5)});
  const gabung=(a,b)=>{const u=(x,f)=>[...new Map(x.map(q=>[f(q),q])).values()];return rapi({w:Math.max(a.w,b.w),aturan:u([...a.aturan,...b.aturan],q=>q.aturan.toLowerCase()),sesi:u([...a.sesi,...b.sesi],q=>q.w)})};
  const ambil=async f=>{try{const r=await fetch(f+'?'+Math.floor(Date.now()/3e5));return r.ok?await r.json():null}catch{return null}};
  async function muat(){const [a,b]=await Promise.all([ambil('ilmu.json'),ambil('riwayat.json')]);D=gabung(rapi(baca(LS,KOSONG)),rapi(a));if(Array.isArray(b))riw=b;lukis();return D}
  const keputusan=()=>D.sesi.find(s=>s.keputusan)?.keputusan||'';
  // dipakai di setiap perintah untuk karyawan yang bersangkutan
  function ilmu(id){const a=D.aturan.filter(q=>q.untuk==id).slice(0,4),k=['naskah','topik','sutradara'].includes(id)&&keputusan();return(a.length?'\nIlmu dari obrolan tim (pakai yang cocok, jangan dipaksakan): '+a.map(q=>q.aturan).join(' | ')+'\n':'')+(k?`\nYang diminta bos dicoba di video ini: ${k}\n`:'')}
  async function nongkrong(){const d=await riset(),tema=TEMA[Math.floor(Date.now()/(8*JAM))%TEMA.length],h=new Date().toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'});
    const data={video_ramai:(d.video||[]).slice(0,10).map(v=>({judul:v.judul,kanal:v.kanal,tonton:v.tonton,umur_jam:v.umur??v.jam})),pola_dari_menonton:d.pola||null,kabar_media_sosial:(d.sosial||[]).slice(0,8).map(q=>q.judul),tren:(d.tren||[]).slice(0,14),video_kita:(d.saya||[]).slice(0,10).map(v=>({judul:v.judul,tonton:v.tonton,suka:v.suka,hari:v.hari})),produksi_terakhir:riw.slice(-8).map(r=>({judul:r.judul,nilai_penonton_uji:r.nilai,kritik:r.catatan,yang_dicoba:r.coba}))};
    const tanya=`Sekarang ${h}. Tim kecil pembuat cerita pendek vertikal di YouTube Shorts, TikTok, dan Facebook sedang istirahat di teras kantor: kopi, gorengan, ngobrol santai. Tapi sambil bercanda mereka benar-benar membedah data dan mengasah kemampuan.
Orangnya, per meja: ${MEJA_TERAS.map((m,i)=>`meja ${i}: `+m.ids.map(id=>`${id}=${nm(id)} (${SEMUA.find(k=>k.id==id).jabatan})`).join(', ')).join(' | ')}.
${ciri()?`Ciri khas channel: ${ciri()}\n`:''}Bahan malam ini: "${tema}".
DATA ASLI (satu-satunya sumber fakta dan angka): ${JSON.stringify(data)}
${pelajaran()}${laporan()}${arah('ceo')}
Ilmu yang sudah dipegang tim: ${JSON.stringify(D.aturan.map((a,i)=>({no:i,untuk:a.untuk,aturan:a.aturan})))}

Cara berpikir sebelum menulis: bandingkan data, cari satu pola yang tidak langsung kelihatan, cari contoh yang membantah pola itu, baru simpulkan. Kalau datanya sedikit, akui dan jadikan percobaan, bukan kesimpulan.
Balas hanya JSON:
{"obrolan":[{"dari":"id","ke":"id di meja yang sama","teks":"maks 22 kata"}],"ilmu":[{"untuk":"${Object.keys(UNTUK).join('|')}","aturan":"satu perintah kerja yang konkret dan bisa langsung dilakukan, maks 24 kata","bukti":"data mana yang mendukung, sebut judul atau angkanya, maks 20 kata"}],"gugur":[nomor ilmu lama yang dibantah data],"keputusan":"satu hal yang diminta ${nm('ceo')} dicoba di video berikutnya, maks 28 kata","ringkas":"inti obrolan dalam 1 kalimat"}
Aturan:
- "obrolan" 14 sampai 18 baris, tersebar di ketiga meja, bahasa tongkrongan yang wajar (gue, lu, sih, dong). Ada yang iseng soal kopi atau gorengan, ada yang membantah, ada yang berubah pikiran. ${nm('ceo')} lebih banyak bertanya "buktinya apa", lalu menutup dengan keputusan. Tanpa emoji.
- "ilmu" 2 sampai 4 butir, tidak mengulang yang sudah dipegang, dan tidak menyuruh meniru isi, tokoh, atau kalimat video orang lain. Yang boleh ditiru hanya cara kerjanya.
- Jangan mengarang angka, hasil, atau kejadian. Jangan membahas bencana, kejahatan, politik, atau orang nyata. Jangan menyarankan judul menipu, beli tontonan, atau spam.
- "dari" dan "ke" diisi kode sebelum tanda sama dengan (misalnya "naskah"), bukan nama orangnya.`;
    // AI kadang menulis nama orang, bukan kodenya: keduanya diterima
    const kode=x=>{const t=teks(x,60).trim().toLowerCase();return(SEMUA.find(k=>k.id==t)||SEMUA.find(k=>nm(k.id).toLowerCase()==t)||SEMUA.find(k=>t.split(/[^a-z]+/).includes(k.id))||SEMUA.find(k=>t.includes(nm(k.id).toLowerCase())))?.id};
    let r,ob=[],bentuk='';for(let c=0;c<2&&ob.length<4;c++){r=await sample().json(tanya,{cache:false,santai:true});if(Array.isArray(r))r=r.find(q=>q?.obrolan)||{obrolan:r};const a=[r?.obrolan,r?.obrolan?.baris,r?.percakapan,r?.dialog].find(Array.isArray)||(r?.obrolan&&typeof r.obrolan=='object'?Object.values(r.obrolan).flat():[]);bentuk=Object.keys(r||{}).join(',')+' / '+Object.keys(a[0]||{}).join(',');
      ob=a.map(o=>({d:kode(o?.dari??o?.id??o?.siapa),k:kode(o?.ke),t:teks(o?.teks??o?.kalimat??o?.text,170).trim()})).filter(o=>o.d&&o.t).slice(0,20).map(o=>{const m=MEJA_TERAS.find(q=>q.ids.includes(o.d));return{...o,k:m.ids.includes(o.k)&&o.k!=o.d?o.k:m.ids.find(q=>q!=o.d)}})}
    if(ob.length<4)throw Error('Obrolan tim tidak lengkap. Bentuk jawaban: '+bentuk.slice(0,120));
    const w=Date.now(),baru=(Array.isArray(r.ilmu)?r.ilmu:[]).map(q=>({...q,untuk:kode(q?.untuk)})).filter(q=>UNTUK[q.untuk]&&teks(q.aturan).trim()&&teks(q.bukti).trim()).slice(0,4).map(q=>({w,untuk:q.untuk,aturan:teks(q.aturan,220),bukti:teks(q.bukti,200)})),gugur=new Set((Array.isArray(r.gugur)?r.gugur:[]).map(Number));
    D=gabung({w,aturan:baru,sesi:[{w,tema,ringkas:teks(r.ringkas,240),keputusan:teks(r.keputusan,260),obrolan:ob}]},{...D,aturan:D.aturan.filter((_,i)=>!gugur.has(i))});simpan(LS,D);no=0;baris=0;lukis();catat('ceo','Obrolan teras: '+(D.sesi[0].ringkas||tema)+(baru.length?` ${baru.length} ilmu baru.`:''));return D}

  // ---------- tampilan ----------
  const kapan=w=>new Date(w).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  function lukis(){const s=D.sesi[0],k=sibuk(),t=$('ketTeras');t.textContent=shift?`Tim sedang bekerja di server sejak ${shift}. Hasilnya dikirim ke email.`:k?'Tim sedang mengerjakan tugas.':istirahat?(s?`Nongkrong di teras, membahas: ${s.tema.toLowerCase()}.`:'Nongkrong di teras.'):'Tim ada di mejanya.';$('tombolTeras').textContent=istirahat?'Panggil ke meja':'Ajak nongkrong';$('tombolTeras').disabled=k||!!shift;
    const kp=keputusan();$('keputusanBos').hidden=!kp;$('keputusanBos').replaceChildren(el('b',{textContent:nm('ceo')+' minta dicoba: '}),kp);
    const v=riw.at(-1),b=[];if(v)b.push(`Video otomatis terakhir: ${v.judul} (${v.waktu})`);if(s)b.push(`Riset sambil nongkrong terakhir: ${kapan(s.w)}`);$('shiftTerakhir').textContent=b.join('. ')||'Belum ada hasil dari server.';
    $('kotakIlmu').hidden=!D.aturan.length;$('daftarIlmu').replaceChildren(...D.aturan.map(a=>el('li',{},el('b',{textContent:`${nm(a.untuk)}, ${UNTUK[a.untuk].toLowerCase()}`}),el('p',{textContent:a.aturan}),el('p',{className:'kecil',textContent:`Dasarnya: ${a.bukti} (${kapan(a.w)})`}))))}
  function mulai(){if(istirahat||sibuk()||shift)return;istirahat=true;Kantor.istirahat(true);putar=Date.now()+7000;lukis()}
  function selesai(){sejak=Date.now();if(!istirahat){lukis();return}istirahat=false;Kantor.istirahat(false);lukis()}
  $('tombolTeras').onclick=()=>{if(istirahat){paksa=Date.now()+10*6e4;selesai()}else{paksa=0;mulai()}};
  const ISENG=[['naskah','uji','Kopinya kepahitan, tapi pas buat mikir pembuka.'],['suara','video','Coba dengar, jeda satu detik sebelum kalimat terakhir itu enak ya.'],['tren','riset','Gorengannya tinggal dua. Yang riset paling rajin dapat satu.'],['ceo','topik','Santai dulu. Ide bagus sering datang pas lagi nggak dikejar.'],['gambar','upload','Warna hangat di sampul lebih enak dilihat malam-malam.'],['sutradara','edit','Kalau adegannya bisa dimengerti tanpa suara, berarti sudah benar.'],['akun','ceo','Nanti begitu ada angka baru, gue yang pertama lapor, Pak.']];
  let menulis=false;async function risetSendiri(){const q=baca('jatah-teras',{h:'',n:0}),h=new Date().toDateString();if(menulis||Date.now()-D.w<9*JAM||(q.h==h&&q.n>=2)||!baca('kunci-gemini',''))return;menulis=true;simpan('jatah-teras',{h,n:q.h==h?q.n+1:1});try{await nongkrong()}catch(e){console.warn('teras',e?.message)}finally{menulis=false}}
  function detak(){if(document.hidden||!siap)return;const k=sibuk();if((k||shift)&&istirahat)selesai();if(k){sejak=Date.now();return}if(!istirahat){if(!shift&&Date.now()-sejak>12e3&&Date.now()>paksa)mulai();return}
    if($('h-kantor').hidden||Date.now()<putar)return;const s=D.sesi[no];let o,baruTulis=false;if(s&&baris<s.obrolan.length){o=s.obrolan[baris++];baruTulis=no==0&&!s.tampil}else if(s){if(no==0)s.tampil=true;no=no+1<D.sesi.length?no+1:0;baris=0;putar=Date.now()+25e3;risetSendiri();return}else{const q=ISENG[Math.floor(Math.random()*ISENG.length)];o={d:q[0],k:q[1],t:q[2]};risetSendiri()}
    const ms=Math.min(6500,1700+o.t.length*45);Kantor.ucap(o.d,o.k,o.t,ms);if(baruTulis)tulis({d:o.d,k:o.k,t:o.t});putar=Date.now()+ms+(s?900:9000);if(Math.random()<.16){const a=SEMUA.filter(q=>q.id!=o.d&&q.id!=o.k&&q.id!='ceo');Kantor.ambilKopi(a[Math.floor(Math.random()*a.length)].id)}}
  // apakah tim sedang bekerja di server GitHub? (repo publik, tanpa kunci)
  async function cekServer(){if(document.hidden||self.tanpaKantor)return;let j;try{const r=await fetch('https://api.github.com/repos/rikiherdiansyah714-web/agen-video/actions/runs?status=in_progress&per_page=10');if(!r.ok)return;j=await r.json()}catch{return}
    const a=(j.workflow_runs||[]).find(q=>q.name=='Tim agen'&&Date.now()-Date.parse(q.run_started_at)>3*6e4),lama=!!shift;shift=a?new Date(a.run_started_at).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}):null;if(!!shift!=lama&&!sibuk()){if(shift&&istirahat)selesai();for(const k of KARYAWAN)Kantor.status(k.id,shift?'jalan':'','');if(lama)muat()}lukis()}
  setInterval(detak,500);setInterval(cekServer,24e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden){cekServer();muat()}});
  return{muat,ilmu,nongkrong,keputusan,selesai,lukis,mulai:()=>{siap=true;sejak=Date.now();muat();cekServer()}}}
