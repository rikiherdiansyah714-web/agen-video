{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const TAHAP=KARYAWAN.map(k=>[k.id,{tren:'Cari yang viral',topik:'Pilih topik dan beri arahan',naskah:'Tulis naskah',edit:'Periksa naskah',gambar:'Gambar adegan',suara:'Isi suara',video:'Render video'}[k.id]]);
let TIM={nama:{},arahan:{}},catatan=[],mulaiKerja={},kerja={},hasil={};const nm=id=>TIM.nama[id]||KARYAWAN.find(k=>k.id==id).nama,arah=id=>TIM.arahan[id]?.trim()?`\nArahan tetap dari pemilik akun untuk tugas ini (ikuti selama tidak bertentangan dengan aturan lain): ${TIM.arahan[id].trim()}\n`:'';
function catat(id,t){catatan.unshift({w:Date.now(),n:id?nm(id):'Kantor',t});catatan.length=Math.min(catatan.length,150);lukisLog()}
function lukisLog(){$('daftarLog').replaceChildren(...(catatan.length?catatan.map(c=>el('li',{},el('time',{textContent:new Date(c.w).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}),el('b',{textContent:c.n}),el('span',{textContent:c.t}))):[el('li',{textContent:'Belum ada kegiatan. Beri tugas di halaman Kantor.'})]))}
const POSE={jelaskan:'Menjelaskan',tunjuk:'Menunjuk',bingung:'Bingung',semangat:'Semangat',lambai:'Melambai'},LTR={dapur:'Dapur',kamar:'Kamar',toko:'Toko',kantor:'Kantor',jalan:'Jalan'},EFK={tidak:'Tanpa efek',uang:'Hujan uang',tanya:'Tanda tanya',bintang:'Bintang',centang:'Centang',silang:'Silang',konfeti:'Konfeti',hati:'Hati',panah:'Panah',fokus:'Garis fokus'};
const b=(...x)=>x.map(s=>({teks:s}));
const CONTOH={judul:'3 ide jualan dari rumah',caption:'Bingung mau jualan apa? Ini 3 ide yang bisa dimulai dari rumah. Kamu pilih 1, 2, atau 3? Tulis di komen!\n\n#idejualan #jualanrumahan #usaharumahan #umkm',adegan:[
 {atas:'Modal',bawah:'pas-pasan?',latar:'dapur',pose:'bingung',efek:'tanya',panel:'obrolan',isi:'Pengen jualan, tapi modal pas-pasan; Tetap bisa, mulai dari rumah',svg:BENDA.dompet,baris:b('Modal pas-pasan,','tapi pengen jualan?')},
 {atas:'Es kopi',bawah:'botolan',latar:'dapur',pose:'tunjuk',efek:'tidak',stiker:'Ide 1',panel:'objek',isi:'Bikin malam; Antar pagi',svg:BENDA.kopi,baris:b('Satu.','Es kopi botolan.','Bikin malam,','antar pagi.')},
 {atas:'Frozen food',bawah:'rumahan',latar:'dapur',pose:'tunjuk',efek:'tidak',stiker:'Ide 2',panel:'langkah',isi:'Masak; Bekukan; Jual',svg:BENDA.beku,baris:b('Dua.','Frozen food rumahan.','Simpan di freezer,','jual pelan-pelan.')},
 {atas:'Hampers',bawah:'custom',latar:'toko',pose:'tunjuk',efek:'uang',stiker:'Ide 3',panel:'daftar',isi:'Terima uang muka; Belanja bahan; Rakit hampers',svg:BENDA.hampers,baris:b('Tiga.','Hampers custom.','Uang muka masuk,','baru belanja bahan.')},
 {atas:'Kamu pilih',bawah:'yang mana?',latar:'jalan',pose:'lambai',efek:'konfeti',panel:'daftar',isi:'Es kopi botolan; Frozen food; Hampers custom',svg:null,baris:b('Pilih satu,','mulai minggu ini.','Tulis di komen!')}]};
let P,D=CONTOH,sample,unduhan,koleksi,ctl,video=null,tren=[],topik='',lanjutKe=null,rekaman=null,idSimpan=null,status={},campuran=null;
const pesan=e=>({not_granted:'Izin memakai Claude belum diberikan. Muat ulang halaman, lalu izinkan.',rate_limited:e.reason=='usage_limit'?'Kuota Claude Anda sedang habis. Coba lagi nanti.':'Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.',session_expired:'Sesi Claude berakhir. Masuk lagi, lalu coba.',refused:'Claude menolak topik ini. Ubah topiknya, lalu coba lagi.',invalid_json:'Jawaban Claude terpotong. Coba lagi, atau pilih durasi lebih pendek.',cancelled:'Dihentikan.',sampling_disabled:'Claude tidak tersedia untuk akun ini.'}[e?.code]||(e instanceof Error?e.message:'Ada gangguan. Coba lagi.'));

// ---------- pratinjau ----------
const cv=$('layar'),cx=cv.getContext('2d');let ac,src,t0=0,pos=0,putar=false,raf;
const jam=s=>`${s/60|0}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function lukis(){if(!P)return;gambar(cx,P,Math.min(pos,P.durasi-.03));$('geser').value=pos/P.durasi*1000;$('waktu').textContent=jam(pos)+' / '+jam(P.durasi)}
function berhenti(){putar=false;cancelAnimationFrame(raf);try{src?.stop()}catch{}src=null;$('main').textContent='Putar'}
function mulai(){if(!P)return;if(pos>=P.durasi-.05)pos=0;ac??=new AudioContext();ac.resume();campuran??=campur(P,$('musik').value,.28);const buf=ac.createBuffer(1,campuran.length,OUT);buf.copyToChannel(campuran,0);src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.start(0,pos);t0=ac.currentTime-pos;putar=true;$('main').textContent='Jeda';
  const f=()=>{if(!putar)return;pos=ac.currentTime-t0;if(pos>=P.durasi){pos=P.durasi;berhenti()}lukis();if(putar)raf=requestAnimationFrame(f)};f()}
$('main').onclick=()=>putar?berhenti():mulai();$('geser').oninput=e=>{berhenti();pos=e.target.value/1000*P.durasi;lukis()};

const tokoh=()=>({kupluk:{gaya:'kupluk',topi:'#E6332B',baju:KUNING},hijab:{gaya:'hijab',topi:'#E85A8C',baju:'#5C8DF0'},rambut:{gaya:'rambut',baju:'#43B36B'}})[$('tokoh').value];
async function susun(){document.body.classList.toggle('modern',$('gayavideo').value=='modern');berhenti();const a=await Promise.all(D.adegan.map(async x=>({...x,img:await muatGambar(x.svg,x.foto)})));return{pembawa:tokoh(),gaya:{gaya:$('gayavideo').value,suara:$('visual').value,energi:$('energi').value,tema:$('tema').value,bunyi:$('bunyi').value,akun:$('akun').value.trim()},adegan:a.filter(x=>x.baris.some(l=>l.teks.trim())).map(x=>({...x,baris:x.baris.filter(l=>l.teks.trim())}))}}
async function pratinjauDiam(){const q=await susun();if(!q.adegan.length)return;await isiSuara(q,{mode:'diam',laju:1});P=q;campuran=null;pos=Math.min(pos,P.durasi);lukis()}
const kotor=()=>{video=null;$('unduh').hidden=true;$('ketUnduh').textContent='';$('ketPutar').textContent='Belum dirender. Pratinjau tanpa suara narator.';clearTimeout(kotor.t);kotor.t=setTimeout(pratinjauDiam,350);kunci()};

// ---------- daftar tahap ----------
function lukisTahap(){$('tahap').replaceChildren(...TAHAP.map(([k,n])=>{const s=status[k]||{},li=el('li',{className:s.st||''}),d=el('div',{},el('b',{textContent:n}),el('span',{className:'kecil siapa',textContent:nm(k)+(hasil[k]?.dtk?`, ${hasil[k].dtk} detik`:'')}));if(s.ket)d.append(el('span',{className:'kecil',textContent:s.ket}));
  if(s.st=='jalan'&&s.maju!=null){const i=el('i');i.style.width=s.maju*100+'%';d.append(el('div',{className:'batang'},i))}
  if(k=='tren'&&tren.length)d.append(el('div',{className:'tren'},...tren.map((x,i)=>{const r=el('article',{className:x.judul==topik?'terpilih':''},el('b',{textContent:x.judul}),el('p',{className:'kecil',textContent:x.alasan}));if(/^https?:\/\//.test(x.url||''))r.append(el('a',{className:'kecil',href:x.url,target:'_blank',rel:'noopener',textContent:x.sumber||x.url}),el('br'));const p=el('button',{textContent:'Buat dari topik ini',disabled:!!ctl});p.style.marginTop='6px';p.onclick=()=>{topik=x.judul;jalankan(2,x)};r.append(p);return r})));
  li.append(el('span',{className:'titik',ariaHidden:'true'}),d);return li}))}
const set=(k,st,ket,maju)=>{const l=status[k]?.st;status[k]={st,ket,maju};if(st=='jalan'&&l!='jalan'){mulaiKerja[k]=Date.now();delete hasil[k];catat(k,ket)}
  if(st=='selesai'){if(l=='jalan'){hasil[k]={dtk:Math.max(1,Math.round((Date.now()-mulaiKerja[k])/1000))};kerja[k]=(kerja[k]||0)+1}hasil[k]={...hasil[k],ket};if(l!='selesai')catat(k,'Selesai: '+ket);const n=TAHAP[TAHAP.findIndex(x=>x[0]==k)+1];if(n&&ctl)Kantor.kirim(k,n[0])}
  if(st=='gagal')catat(k,'Berhenti: '+ket);Kantor.status(k,st,maju!=null?ket.replace(/, sekitar.*/,'')+' '+Math.round(maju*100)+'%':ket);lukisTahap();lukisTim();if(k=='suara'||k=='video')$('ketPutar').textContent=st=='selesai'?'Pratinjau siap diputar.':ket?`${nm(k)}: ${ket}${maju!=null&&st=='jalan'?' '+Math.round(maju*100)+'%':''}`:''};

// ---------- tugas untuk Claude ----------
const teks=(x,n=200)=>String(x??'').slice(0,n);
async function cariTren(sig){const web=!!(await sample.limits().catch(()=>null))?.webSearch,hari=new Date().toLocaleDateString('id-ID',{dateStyle:'full'});
  const r=await sample.json(`Hari ini ${hari}. Anda ${nm('tren')}, periset konten video pendek untuk penonton Indonesia. ${web?'Cari di web apa yang sedang ramai dalam beberapa minggu terakhir (berita, Google Trends, TikTok, YouTube Shorts, Reddit)':'Usulkan topik yang selalu dicari orang'} yang cocok dengan bidang ini: "${teks($('topik').value)}".
${{id:'Fokus pada yang ramai di Indonesia.',luar:'Fokus pada yang sedang viral di LUAR NEGERI (Amerika, Korea, Jepang, Eropa, dan lainnya) dan belum terlalu ramai di Indonesia, lalu sesuaikan sudut ceritanya untuk penonton Indonesia. Cari juga dalam bahasa Inggris.',semua:'Campur: sebagian yang ramai di Indonesia, sebagian yang viral di luar negeri. Cari juga dalam bahasa Inggris.'}[$('wilayah').value]}${arah('tren')}
Pilih 5 topik yang bisa jadi video kartun ${$('durasi').value} detik. Hindari gosip orang pribadi, politik, tragedi, dan klaim kesehatan.${web?' Setiap topik harus didukung halaman yang benar-benar Anda temukan.':''}
Balas hanya JSON array, urut dari yang paling berpeluang: [{"judul":"topik singkat, maks 70 huruf","alasan":"kenapa menarik sekarang, 1 kalimat","sudut":"sudut cerita videonya, 1 kalimat","angka":"data angka yang tertulis di halaman itu beserta keterangannya, atau kosong","sumber":"${web?'nama situs':''}","url":"${web?'https://...':''}"}]`,{webSearch:web,signal:sig,cache:false});
  tren=(Array.isArray(r)?r:[]).slice(0,5).map(x=>({judul:teks(x.judul,120),alasan:teks(x.alasan,300),sudut:teks(x.sudut,300),angka:web?teks(x.angka,400):'',sumber:teks(x.sumber,80),url:web?teks(x.url,600):''})).filter(x=>x.judul);if(!tren.length)throw{code:'invalid_json'};Kantor.papan(tren.map(x=>x.judul));return web}
async function pilihTopik(sig){const r=await sample.json(`Anda ${nm('topik')}, manajer tim video pendek Indonesia. Bidang akun: "${teks($('topik').value)}". Pilih SATU topik terbaik dari temuan periset: paling relevan dengan bidangnya, aman, dan bisa dijelaskan dalam ${$('durasi').value} detik.${arah('topik')}
Temuan: ${JSON.stringify(tren.map((x,i)=>({no:i+1,judul:x.judul,alasan:x.alasan,sudut:x.sudut})))}
Balas hanya JSON: {"no":1,"alasan":"kenapa dipilih, 1 kalimat singkat","arahan":"arahan untuk penulis naskah, maks 2 kalimat"}`,{signal:sig,cache:false});const x=tren[Math.max(0,Math.min(tren.length-1,(+r?.no||1)-1))];return{...x,arahan:teks(r?.arahan,400),pilihan:teks(r?.alasan,240)}}
const SKEMA='{"judul":"...","caption":"caption siap tempel 1-2 kalimat","hashtag":["#..."],"adegan":[{"atas":"","bawah":"","latar":"","pose":"","efek":"","stiker":"","grafik":"","panel":"","isi":"","benda":"","baris":[{"teks":"","lafal":""}]}]}';
async function periksaNaskah(sig,x){const kirim={judul:D.judul,caption:D.caption,adegan:D.adegan.map(({svg,foto,...a})=>a)};
  const r=await sample.json(`Anda ${nm('edit')}, editor video pendek Indonesia yang teliti. Periksa naskah ini lalu kembalikan versi yang sudah dirapikan.
Topik: "${teks(x.judul)}". ${x.angka?'Data dari sumber: '+x.angka:'Tidak ada data angka dari sumber.'}${arah('edit')}
Naskah: ${JSON.stringify(kirim)}
Periksa: adegan pertama langsung menarik; tiap potongan 2 sampai 6 kata dan enak diucapkan; tidak ada pengulangan; angka, klaim, atau janji tanpa sumber dibuang; ajakan penutup jelas; judul "atas" dan "bawah" maks 13 huruf; ejaan benar; pilihan latar, pose, dan efek tetap memakai nilai yang sudah ada di naskah. Pertahankan jumlah adegan dan total kata kurang lebih sama. "lafal" hanya untuk potongan berisi kata asing.
Balas hanya JSON: {"catatan":["maks 3 perubahan penting, masing-masing 1 kalimat singkat"],"naskah":${SKEMA}}`,{signal:sig,cache:false});
  const c=(Array.isArray(r?.catatan)?r.catatan:[]).slice(0,3).map(q=>teks(q,200)).filter(Boolean);terapkan(r?.naskah,x);return c}
async function tulisNaskah(sig,x){const d=+$('durasi').value,n=Math.round(d*2.1),a=Math.max(4,Math.round(d/6));
  const r=await sample.json(`Anda ${nm('naskah')}, penulis naskah. Tulis naskah video kartun vertikal berbahasa Indonesia untuk TikTok, Reels, dan Shorts.
Topik: "${teks(x.judul)}". ${x.sudut?'Sudut cerita: '+x.sudut:''} ${x.arahan?'Arahan manajer: '+x.arahan:''} ${x.alasan?'Konteks: '+x.alasan:''} ${x.angka?'Data dari sumber: '+x.angka:''}
Gaya: ${$('gaya').value}. Panjang: ${a} adegan, total sekitar ${n} kata narasi (jangan lebih dari ${Math.round(n*1.15)}).
Aturan isi:
- Adegan pertama langsung memancing rasa penasaran. Adegan terakhir mengajak komentar dengan pertanyaan yang gampang dijawab.
- Isinya konkret dan berguna. Jangan mengarang angka, hasil, kutipan, atau janji penghasilan. Jangan menyebut nama orang.
- Narasi dipecah per potongan 2 sampai 6 kata, satu potongan satu baris, diakhiri tanda baca. Kalimat lisan sehari-hari, tanpa emoji.
- "lafal" hanya untuk potongan yang memuat kata asing: tulis ulang seluruh potongan seperti dibaca orang Indonesia (contoh "Simpan di freezer," jadi "Simpan di frizer,").
Aturan tampilan:
- "atas" dan "bawah" adalah judul besar dua baris, masing-masing maks 13 huruf.
- latar: dapur, kamar, toko, kantor, atau jalan. pose: jelaskan, tunjuk, bingung, semangat, atau lambai. efek: tidak, uang, tanya, bintang, centang, silang, konfeti, hati, panah (menunjuk benda), atau fokus (momen mengejutkan). Pakai yang cocok dengan isi, jangan sama berturut-turut.
- "stiker": tulisan tempel maks 10 huruf untuk kata kunci (contoh "Hemat!"), di sekitar separuh adegan, sisanya "".
- "grafik": diagram beranimasi pengganti benda, format "batang: Kopi 40%; Teh 25%" (jenis: batang, garis, donat, angka; label maks 10 huruf; 2 sampai 5 data; jenis angka cukup 1 data). Isi HANYA bila angkanya tertulis di "Data dari sumber" atau di topik. Selain itu "". Jangan pernah mengarang angka.
${$('gayavideo').value=='modern'?'- Video ini bergaya presentasi modern dengan satu jendela aplikasi per adegan. "panel": objek, daftar, langkah, obrolan, telepon, atau tim; ganti-ganti, jangan sama berturut-turut. "isi": isi panel dipisah titik koma, 2 sampai 4 butir, tiap butir maks 4 kata (obrolan boleh 8 kata; tim berformat "Nama: tugas"). Isi harus sejalan dengan narasi.':'- "panel" dan "isi" kosongkan.'}
- "benda": satu benda nyata yang mudah digambar dan mewakili adegan (tanpa merek, tanpa orang), atau "" bila adegan cukup pembawa cerita saja. Paling banyak satu adegan boleh kosong.
${arah('naskah')}Balas hanya JSON: ${SKEMA}`,{signal:sig,cache:false});
  terapkan(r,x)}
function terapkan(r,x){const ad=(r?.adegan||[]).slice(0,14).map(q=>({atas:teks(q.atas,22),bawah:teks(q.bawah,22),latar:LATAR[q.latar]?q.latar:'dapur',pose:POSE[q.pose]?q.pose:'jelaskan',efek:EFK[q.efek]?q.efek:'tidak',benda:teks(q.benda,120),stiker:teks(q.stiker,14),panel:PANEL[q.panel]?q.panel:'',isi:teks(q.isi,240),grafik:bacaGrafik(q.grafik)?teks(q.grafik,200):'',svg:null,baris:(Array.isArray(q.baris)?q.baris:[]).map(l=>typeof l=='string'?{teks:l}:{teks:teks(l?.teks,120),...(l?.lafal?{lafal:teks(l.lafal,160)}:{})}).filter(l=>l.teks.trim())})).filter(q=>q.baris.length);
  if(!ad.length)throw{code:'invalid_json'};
  D={judul:teks(r.judul||x.judul,120),caption:teks(r.caption,600)+(Array.isArray(r.hashtag)&&r.hashtag.length&&!/#\S+/.test(r.caption)?'\n\n'+r.hashtag.slice(0,8).map(h=>'#'+teks(h,40).replace(/[^\p{L}\p{N}_]/gu,'')).join(' '):''),adegan:ad};lukisNaskah()}
async function mintaGambar(sig,daftar,cb){const sel=/###\s*(\d+)\s*([\s\S]*?<\/svg>)/g;
  const urai=t=>{for(const m of t.matchAll(sel)){const q=daftar[+m[1]-1],i=m[2].indexOf('<svg');if(q&&i>=0&&q.svgBaru!==true){const s=bersihkan(m[2].slice(i));if(s){q.svg=s;q.svgBaru=true;cb&&cb()}}}};
  daftar.forEach(q=>delete q.svgBaru);
  const {text}=await sample(`Gambar ${daftar.length} benda sebagai SVG untuk video kartun. Gayanya harus sama semua, seperti contoh ini:
${BENDA.paket}
${BENDA.beku}
Aturan: viewBox="0 0 400 400"; benda besar, hampir memenuhi bidang, berdiri di dasar (y sekitar 395); garis tepi #21172A tebal 10; warna datar cerah dari #E6332B #FFCC29 #43B36B #5C8DF0 #8ED8F2 #E9AE63 #FF6FA0 #fff; tanpa latar belakang, bayangan, gradien, merek, logo, tokoh terkenal, atau orang. Bentuk harus langsung dikenali.${arah('gambar')} Hanya path, rect, circle, ellipse, line, polygon, g, dan text pendek. Maks 25 bentuk per gambar.
Balas hanya dengan format ini untuk tiap benda, tanpa teks lain:
###1
<svg ...>...</svg>

Benda:
${daftar.map((q,i)=>`${i+1}. ${q.benda}`).join('\n')}`,{signal:sig,cache:false,onText:({text})=>urai(text)});urai(text);const n=daftar.filter(q=>q.svgBaru).length;daftar.forEach(q=>delete q.svgBaru);return n}

// ---------- alur kerja ----------
function kunci(){const j=!!ctl;$('jalan').disabled=j||!sample;$('henti').hidden=!j;$('render').disabled=j;$('tambah').disabled=j;$('lanjut').hidden=j||lanjutKe==null;for(const e of document.querySelectorAll('#adegan button,#adegan input,#adegan select,#adegan textarea,#simpanan button'))e.disabled=j||(e.textContent=='Gambar ulang'&&!sample)}
async function jalankan(dari,x){if(ctl)return;if($('suara').value=='rekaman'&&!rekaman&&dari>=5){$('ketJalan').textContent='Pilih file rekaman dulu.';$('rekam').focus();return}
  if(!$('h-kantor').hidden)scrollTo({top:0,behavior:'smooth'});ctl=new AbortController;const sig=ctl.signal,cek=$('cara').value=='cek';lanjutKe=null;$('kabar').hidden=true;berhenti();$('ketJalan').textContent='';TAHAP.slice(dari).forEach(([k])=>{delete status[k];Kantor.status(k,'')});let k;kunci();lukisTahap();
  try{
    if(dari<=0){k='tren';tren=[];topik='';Kantor.papan([]);set(k,'jalan','Mencari yang viral di web');const web=await cariTren(sig);set(k,'selesai',web?`${tren.length} topik teratas dengan sumbernya.`:'Pencarian web tidak tersedia di akun ini. Ini ide dari Claude, bukan data viral terbaru.')}
    if(dari<=1){k='topik';if(cek){set(k,'','Menunggu Anda memilih topik di atas.');return}set(k,'jalan','Menimbang topik');x=await pilihTopik(sig);topik=x.judul;Kantor.papan(tren.map(q=>q.judul),topik);set(k,'selesai',x.judul+(x.pilihan?'. '+x.pilihan:''))}
    else if(dari==2){topik=x.judul;Kantor.papan(tren.length?tren.map(q=>q.judul):[x.judul],topik);set('topik','selesai','Topik dari Anda: '+x.judul)}
    if(dari<=2){k='naskah';set(k,'jalan','Menulis naskah');idSimpan=null;await tulisNaskah(sig,x);await pratinjauDiam();const w=()=>D.adegan.flatMap(a=>a.baris.map(l=>l.teks)).join(' ').split(/\s+/).length;set(k,'selesai',`${D.adegan.length} adegan, ${w()} kata`);
      k='edit';set(k,'jalan','Memeriksa naskah');const c=await periksaNaskah(sig,x);await pratinjauDiam();set(k,'selesai',c.length?c.join(' '):'Naskah sudah rapi.')}
    if(dari<=4){k='gambar';const q=D.adegan.filter(a=>a.benda&&!a.svg&&!a.foto&&!a.grafik);if(q.length){let n=0;set(k,'jalan','Menggambar',0);n=await mintaGambar(sig,q,()=>{n++;set(k,'jalan',`Menggambar ${n} dari ${q.length}`,n/q.length)});lukisNaskah();await pratinjauDiam();set(k,'selesai',n<q.length?`${n} dari ${q.length} gambar jadi. Sisanya bisa digambar ulang di Studio.`:`${n} gambar`)}else set(k,'selesai','Memakai gambar yang ada');
      simpan();if(cek){lanjutKe=5;set('suara','','Menunggu Anda. Periksa naskahnya di Studio, lalu tekan Lanjutkan.');return}}
    k='suara';if($('suara').value=='rekaman'&&!rekaman)throw Error('Naskah sudah siap. Rekam suaranya, pilih filenya, lalu tekan Render ulang.');
    const m=$('suara').value,q=await susun();if(!q.adegan.length)throw Error('Naskahnya masih kosong.');
    if(m=='ai'){set(k,'jalan','Memuat mesin suara, sekitar 43 MB',0);await siapkanSuara(p=>set(k,'jalan','Memuat mesin suara, sekitar 43 MB, cukup sekali',p),sig);set(k,'jalan','Membaca naskah',0)}
    await isiSuara(q,{mode:m,laju:1.03,rekaman,batal:sig,lapor:p=>set(k,'jalan','Membaca naskah',p)});P=q;pos=Math.min(2,P.durasi/2);campuran=campur(P,$('musik').value,.28);lukis();set(k,'selesai',jam(P.durasi)+' menit');$('ketPutar').textContent='Pratinjau siap diputar.';
    k='video';set(k,'jalan','Merender. Biarkan tab ini tetap terbuka.',0);const r=await renderMP4(P,campuran,p=>set(k,'jalan','Merender. Biarkan tab ini tetap terbuka.',p),sig);video=r.blob;set(k,'selesai',(video.size/1e6).toFixed(1)+' MB, 1080 × 1920');
    $('unduh').textContent='Unduh MP4';$('unduh').hidden=!unduhan;$('ketUnduh').textContent=(unduhan?'':'Unduhan tidak tersedia di tampilan ini. Buka halaman ini di claude.ai lewat browser. ')+(r.audio=='opus'?'Suara memakai format Opus. Bila aplikasi lain tidak mau memutarnya, render di Chrome Windows, Mac, atau Android.':'');catat(null,'Video selesai: '+D.judul);$('kabar').hidden=false;simpan()
  }catch(e){set(k,e?.code=='cancelled'?'':'gagal',pesan(e));if(!(e?.code))console.error(e)}
  finally{ctl=null;kunci();lukisTahap()}}
$('form').onsubmit=e=>{e.preventDefault();const j=$('topik').value.trim();if(!j){$('topik').focus();return}if($('s-langsung').checked){tren=[];delete status.tren;jalankan(2,{judul:j})}else jalankan(0)};
$('henti').onclick=()=>ctl?.abort();$('lanjut').onclick=()=>jalankan(lanjutKe);$('render').onclick=()=>jalankan(5);
$('unduh').onclick=async()=>{if(!video)return;const f=(D.judul.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'video')+'.mp4';try{await unduhan.save({filename:f,data:video});$('unduh').textContent='Unduh lagi'}catch(e){$('ketUnduh').textContent=e.code=='declined'?'Unduhan dibatalkan.':'Belum bisa diunduh. Coba lagi.'}};
$('suara').onchange=()=>{$('kotakRekam').hidden=$('suara').value!='rekaman'};for(const i of ['gayavideo','visual','energi','tema','bunyi','akun'])$(i).addEventListener(i=='akun'?'input':'change',()=>{if(!ctl)video?kotor():(clearTimeout(kotor.t),kotor.t=setTimeout(pratinjauDiam,250))});$('musik').onchange=()=>{campuran=null;berhenti();if(video)kotor()};$('tokoh').onchange=()=>{if(!ctl)video?kotor():pratinjauDiam()};
$('rekam').onchange=async e=>{const f=e.target.files[0];rekaman=null;if(!f)return;try{const o=new OfflineAudioContext(1,SR,SR),a=await o.decodeAudioData(await f.arrayBuffer());if(a.duration>180)throw 0;const m=new Float32Array(a.length);for(let c=0;c<a.numberOfChannels;c++){const d=a.getChannelData(c);for(let i=0;i<m.length;i++)m[i]+=d[i]/a.numberOfChannels}let x=0;for(const v of m)x=Math.max(x,Math.abs(v));if(!x)throw 0;for(let i=0;i<m.length;i++)m[i]*=.8/x;rekaman=m;$('ketJalan').textContent=`Rekaman ${jam(a.duration)} siap dipakai.`}catch{$('ketJalan').textContent='Rekaman tidak bisa dibaca. Pakai MP3 atau WAV, maksimal 3 menit.'}};

// ---------- penyunting naskah ----------
function pilihan(o,v,f,nama){const s=el('select',{ariaLabel:nama});for(const [k,n] of Object.entries(o))s.append(el('option',{value:k,textContent:n,selected:k==v}));s.onchange=()=>f(s.value);return s}
function lukisNaskah(){$('caption').value=D.caption;$('adegan').replaceChildren(...D.adegan.map((a,i)=>{const ub=(k,v)=>{a[k]=v;kotor()};
  const g=a.svg||a.foto?el('img',{className:'thumb',alt:a.benda||'Gambar adegan '+(i+1)}):el('div',{className:'thumb'});if(a.svg||a.foto)g.src=a.foto||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(a.svg);
  const ff=el('input',{type:'file',accept:'image/*',hidden:true}),ft=el('button',{textContent:a.foto?'Hapus foto':'Pakai foto'});ft.onclick=()=>{if(a.foto){delete a.foto;lukisNaskah();kotor()}else ff.click()};ff.onchange=async()=>{const f=ff.files[0];if(!f)return;try{const m=await createImageBitmap(f),k=600/Math.max(m.width,m.height),w=m.width*k,h=m.height*k,q=document.createElement('canvas');q.width=q.height=640;const x=q.getContext('2d'),l=320-w/2,at=632-h;x.beginPath();x.roundRect(l,at,w,h,28);x.fillStyle='#fff';x.fill();x.save();x.clip();x.drawImage(m,l,at,w,h);x.restore();x.lineWidth=14;x.strokeStyle='#fff';x.stroke();x.lineWidth=6;x.strokeStyle=INK;x.stroke();a.foto=q.toDataURL('image/png');lukisNaskah();kotor()}catch{ket.textContent='Foto tidak bisa dibaca. Pakai JPG atau PNG.'}};
  const is=el('input',{value:a.isi||'',maxLength:240,placeholder:'Isi panel, pisahkan dengan titik koma',ariaLabel:'Isi panel'});is.oninput=()=>ub('isi',is.value);
  const st=el('input',{value:a.stiker||'',maxLength:14,placeholder:'Stiker, mis. Hemat!',ariaLabel:'Stiker'}),gf=el('input',{value:a.grafik||'',maxLength:200,placeholder:'Diagram, mis. batang: Kopi 40%; Teh 25%',ariaLabel:'Diagram'});st.oninput=()=>ub('stiker',st.value.trim());gf.oninput=()=>{a.grafik=gf.value;ket.textContent=gf.value.trim()&&!bacaGrafik(gf.value)?'Diagram belum terbaca. Contoh: batang: Kopi 40%; Teh 25%':'';kotor()};
  const br=el('button',{textContent:'Gambar ulang',disabled:!sample}),ket=el('span',{className:'kecil'}),bd=el('input',{value:a.benda||'',placeholder:'mis. kotak bekal',ariaLabel:'Benda'});bd.oninput=()=>{a.benda=bd.value};
  br.onclick=async()=>{if(ctl)return;if(!bd.value.trim()){ket.textContent='Isi bendanya dulu.';bd.focus();return}ctl=new AbortController;kunci();br.textContent='Menggambar';const lama=a.svg;try{const n=await mintaGambar(ctl.signal,[a]);if(!n){a.svg=lama;throw Error('Gambarnya gagal. Coba lagi.')}ctl=null;lukisNaskah();kotor()}catch(e){ket.textContent=pesan(e);br.textContent='Gambar ulang'}finally{ctl=null;kunci()}};
  const at=el('input',{value:a.atas,maxLength:22,ariaLabel:'Judul atas'}),bw=el('input',{value:a.bawah,maxLength:22,ariaLabel:'Judul bawah'});at.oninput=()=>ub('atas',at.value);bw.oninput=()=>ub('bawah',bw.value);
  const ta=el('textarea',{rows:Math.max(2,a.baris.length),value:a.baris.map(l=>l.teks).join('\n'),ariaLabel:'Narasi adegan '+(i+1)});ta.oninput=()=>{const l=new Map(a.baris.map(x=>[x.teks,x]));a.baris=ta.value.split('\n').map(s=>l.get(s)||{teks:s});kotor()};
  const geser=d=>{const [q]=D.adegan.splice(i,1);D.adegan.splice(i+d,0,q);lukisNaskah();kotor()},n1=el('button',{textContent:'Naik',onclick:()=>i&&geser(-1)}),n2=el('button',{textContent:'Turun',onclick:()=>i<D.adegan.length-1&&geser(1)}),hp=el('button',{textContent:'Hapus',onclick:()=>{if(D.adegan.length<2)return;D.adegan.splice(i,1);lukisNaskah();kotor()}});
  return el('div',{className:'adg'},el('div',{className:'kiri'},g,br,ft,ff),el('div',{},el('div',{className:'dua'},at,bw,bd),ta,el('div',{className:'dua lebar',style:'margin-top:8px'},st,gf),el('div',{className:'dua lebar khususModern',style:'margin-top:8px'},pilihan(PANEL,jenisPanel({...a,img:a.svg||a.foto,grafik:''}),v=>ub('panel',v),'Panel'),is),el('div',{className:'dua khususKartun',style:'margin-top:8px'},pilihan(LTR,a.latar,v=>ub('latar',v),'Latar'),pilihan(POSE,a.pose,v=>ub('pose',v),'Pose'),pilihan(EFK,a.efek,v=>ub('efek',v),'Efek')),el('div',{className:'baris alat'},n1,n2,hp,ket)))}));kunci()}
$('tambah').onclick=()=>{D.adegan.push({atas:'Judul',bawah:'baru',latar:'dapur',pose:'jelaskan',efek:'tidak',benda:'',svg:null,baris:[{teks:'Tulis narasi di sini.'}]});lukisNaskah();kotor();$('adegan').lastChild.scrollIntoView({block:'center'})};
$('caption').oninput=()=>{D.caption=$('caption').value};
const salin=async(b,t)=>{const n=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Tersalin'}catch{b.textContent='Gagal menyalin'}setTimeout(()=>b.textContent=n,1500)};
$('salinCap').onclick=e=>salin(e.target,D.caption);$('salinNaskah').onclick=e=>salin(e.target,D.adegan.map(a=>a.baris.map(l=>l.teks).join(' ')).join('\n\n'));

// ---------- simpan ----------
async function simpan(){if(!koleksi||D===CONTOH)return;try{const isi={judul:D.judul,isi:JSON.stringify({...D,adegan:D.adegan.map(({foto,...x})=>x)}),waktu:Date.now()};idSimpan??='v'+Date.now();await koleksi.doc(idSimpan).set(isi)}catch(e){console.warn('simpan',e)}}
function daftarSimpan(s){const tm=s.docs.find(x=>x.id=='tim')?.data();if(tm&&!$('laci').open){TIM={nama:{...tm.nama},arahan:{...tm.arahan}};for(const k of KARYAWAN)Kantor.nama(k.id,nm(k.id));lukisTim();lukisTahap()}
  const d=s.docs.filter(x=>x.id!='tim').map(x=>({id:x.id,...x.data()})).sort((a,b)=>b.waktu-a.waktu);$('kosongSimpan').hidden=!!d.length;$('simpanan').replaceChildren(...d.map(x=>{const bk=el('button',{textContent:'Buka'}),hp=el('button',{textContent:'Hapus'});bk.onclick=()=>{try{D=JSON.parse(x.isi)}catch{return}idSimpan=x.id;pos=0;lanjutKe=null;status={};tren=[];lukisTahap();lukisNaskah();kotor();buka('studio')};
  hp.onclick=()=>{if(hp.textContent=='Hapus'){hp.textContent='Yakin?';setTimeout(()=>hp.textContent='Hapus',2500)}else koleksi.doc(x.id).delete().catch(()=>{})};return el('div',{},el('span',{textContent:x.judul+' · '+new Date(x.waktu).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}),bk,hp)}));kunci()}

// ---------- tim ----------
const kepala=k=>{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');x.fillStyle=k.warna;x.fillRect(0,0,180,180);x.setTransform(.62,0,0,.62,90,472);x.translate(0,-LANTAI);if(k.gaya=='panjang'||k.gaya=='cepol'){if(k.gaya=='panjang')kotak(x,-150,LANTAI-705,300,300,120);else bulat(x,0,LANTAI-722,42);isi(x,'#33222B',9)}orang(x,{gaya:k.gaya=='hijab'?'hijab':k.gaya=='kupluk'||k.gaya=='topi'?'kupluk':'rambut',topi:k.gaya=='hijab'?'#F7B6CF':k.gaya=='topi'?'#4A72E8':'#E6332B',baju:'#FFF3DC'},0,1,0,0,'jelaskan');return c};
const KATA={jalan:'Sedang bekerja',selesai:'Selesai',gagal:'Berhenti'};
function lukisTim(){for(const k of KARYAWAN){const e=$('tim-'+k.id);if(!e)continue;const s=status[k.id]||{};e.className='orang '+(s.st||'');e.querySelector('h3').textContent=nm(k.id);e.querySelector('.st').textContent=(KATA[s.st]||(s.ket?'Menunggu':'Siap'))+(kerja[k.id]?`, ${kerja[k.id]} tugas selesai di sesi ini`:'');e.querySelector('.ket').textContent=s.ket||''}}
$('daftarTim').append(...KARYAWAN.map(k=>{const b=el('button',{textContent:'Beri arahan'});b.onclick=()=>bukaLaci(k.id);return el('article',{id:'tim-'+k.id,className:'orang'},kepala(k),el('div',{},el('h3',{textContent:k.nama}),el('p',{className:'kecil',textContent:k.jabatan}),el('p',{textContent:k.tugas}),el('p',{className:'st kecil'}),el('p',{className:'ket kecil'}),b))}));
let laci;function bukaLaci(id){laci=id;const k=KARYAWAN.find(q=>q.id==id),s=status[id]||{};$('laciNama').textContent=nm(id);$('laciJab').textContent=k.jabatan;$('laciTugas').textContent=k.tugas;$('laciKet').textContent=s.ket?`${KATA[s.st]||'Menunggu'}. ${s.ket}`:'Siap menerima tugas.';$('namaBaru').value=nm(id);$('arahanBaru').value=TIM.arahan[id]||'';const ai=!['suara','video'].includes(id);$('kotakArahan').hidden=!ai;$('laciAtur').textContent=ai?'':id=='suara'?'Tugas ini diatur lewat pilihan Suara, Musik, dan Efek bunyi.':'Tugas ini diatur lewat pilihan Grafik suara, Gerakan, dan Warna.';$('laci').showModal()}
$('formLaci').onsubmit=e=>{const ok=e.submitter?.value=='simpan';if(!ok)return;TIM.nama[laci]=teks($('namaBaru').value.trim(),20)||KARYAWAN.find(q=>q.id==laci).nama;TIM.arahan[laci]=teks($('arahanBaru').value,600);Kantor.nama(laci,nm(laci));lukisTim();lukisTahap();catat(laci,'Arahan diperbarui.');koleksi?.doc('tim').set({nama:TIM.nama,arahan:TIM.arahan}).catch(()=>catat(laci,'Arahan belum tersimpan permanen. Coba simpan lagi.'))};
// ---------- navigasi ----------
const HAL=['kantor','studio','tim','proyek','log'];function buka(h){if(!HAL.includes(h))h='kantor';for(const x of HAL)$('h-'+x).hidden=x!=h;document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(location.hash!='#'+h&&(location.hash||h!='kantor'))history.replaceState(null,'','#'+h);if(h!='studio')berhenti();scrollTo(0,0)}
addEventListener('hashchange',()=>buka(location.hash.slice(1)));document.querySelectorAll('nav a[href^="#"]:not(#menuKunci)').forEach(a=>a.onclick=e=>{e.preventDefault();buka(a.hash.slice(1))});$('keStudio').onclick=()=>buka('studio');

// ---------- mulai ----------
const ISIAN=['wilayah','gayavideo','visual','energi','tema','bunyi','akun','topik','cara','durasi','gaya','tokoh','suara','musik'];
async function boot(s){if(s?.D){D=s.D;tren=s.tren||[];topik=s.topik||'';idSimpan=s.id||null;for(const i of ISIAN)if(s.f?.[i]!=null&&s.f[i]!=='')$(i).value=s.f[i];$('s-langsung').checked=!!s.f?.l;$('suara').onchange()}
  if(s?.log){catatan=s.log;kerja=s.kerja||{};TIM=s.TIM||TIM}if(!Kantor.siap($('ruang'),{proyek:()=>P,pilih:bukaLaci})){$('ruang').hidden=true;$('tanpa3d').hidden=false}for(const k of KARYAWAN)Kantor.nama(k.id,nm(k.id));if(tren.length)Kantor.papan(tren.map(x=>x.judul),topik);buka(location.hash.slice(1));lukisLog();lukisTim();
  lukisTahap();lukisNaskah();await Promise.race([Promise.all([document.fonts.load('400 100px "Lilita One"'),document.fonts.load('700 86px "Baloo 2"'),document.fonts.load('700 86px "Outfit"')]),new Promise(r=>setTimeout(r,4000))]).catch(()=>{});pos=4.2;await pratinjauDiam()}
window.claude?.hot?.snapshot?.(()=>({D:D===CONTOH?null:D,tren,topik,id:idSimpan,log:catatan,kerja,TIM,f:{...Object.fromEntries(ISIAN.map(i=>[i,$(i).value])),l:$('s-langsung').checked}}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
const tanpaClaude=()=>{$('ketJalan').textContent='Penyunting dan render tetap bisa dipakai.'};
if(window.claude?.use){claude.use('sample').then(s=>{sample=s;s?lukisNaskah():tanpaClaude();kunci()});claude.use('downloads').then(d=>{unduhan=d;if(video&&d)$('unduh').hidden=false});
 Promise.all([claude.use('db'),claude.use('user')]).then(async([d,u])=>{const id=d&&u&&await u.id();if(!id)return;koleksi=d.collection('data/users/'+id);koleksi.onSnapshot(daftarSimpan,()=>{})}).catch(()=>{})}else tanpaClaude();
kunci();
}
