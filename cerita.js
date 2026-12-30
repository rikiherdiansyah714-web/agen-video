// Otak cerita untuk gaya "Cerita 3D": penulis, penonton uji, penyunting, dan sutradara.
const Cerita=(()=>{
const BENTUK={berantai:'Solusi jadi masalah baru: setiap jalan keluar tokoh utama justru melahirkan masalah berikutnya yang lebih besar',misi:'Misi nekat dengan batas waktu: ada tenggat, dan setiap langkah makan waktu lebih banyak dari dugaan',duacara:'Dua orang, dua cara: masalahnya sama, caranya bertolak belakang, hasil akhirnya tidak terduga',benda:'Diceritakan dari sudut pandang sebuah BENDA yang ikut mengalami semuanya dan suka mengeluh',taruhan:'Taruhan konyol dengan orang dekat yang makin lama makin serius',detektif:'Detektif kecil: ada yang hilang atau bocor, tersangkanya satu per satu gugur, pelakunya ternyata hal sepele',salahpaham:'Salah paham yang terus membesar karena semua orang terlalu yakin',mundur:'Dibuka dari akhir yang kacau, lalu mundur ke kesalahan kecil yang memulai semuanya',aturan:'Tokoh memasang satu aturan aneh untuk diri sendiri dan harus menanggung akibatnya',khayalan:'Rencana di kepala lawan kenyataan: khayalannya megah, kejadiannya berantakan, lalu ketemu jalan tengah',naik:'Dari satu jadi terlalu banyak: hal kecil yang berhasil dibesarkan terus sampai di luar kendali'};
const t=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n),dalam=(v,o,d)=>v in o?v:d;
const MUSIK3={ceria:1,santai:1,lucu:1,tegang:1},BUNYI={tidak:0,ting:1,pop:1,gedebuk:1,uang:1,jreng:1,gagal:1,jangkrik:1,tepuk:1,boing:1,wus:1,meong:1,detak:1,ketuk:1};
const ATURAN=(k,o)=>`ATURAN CERITA
- Ini CERITA dengan tokoh yang bertindak, bukan daftar tips dan bukan orang yang menerangkan. Penonton belajar karena melihat akibat dari tindakan tokoh.
- Orisinal: karang sendiri tokoh, kejadian, dan leluconnya. Jangan meniru, menyadur, atau menyebut video, kanal, film, lagu, atau lelucon yang sudah ada. Jangan memakai tokoh terkenal, merek, atau orang nyata.
- PEMBUKA: kalimat pertama paling banyak 8 kata, langsung kejadian yang janggal sampai penonton bertanya "kok bisa?". Kalimat kedua memperbesar pertanyaan itu, jangan menjawabnya. Jawaban lengkapnya baru datang di akhir cerita. Dilarang membuka dengan sapaan, "tahukah kamu", "pernah nggak", "guys", penjelasan latar, atau data.
- PENAHAN: kira-kira tiap 5 sampai 7 kalimat, tutup satu pertanyaan dan langsung buka pertanyaan baru, misalnya orang yang tidak diundang datang, barang yang hilang muncul di tempat salah, atau rencana yang tampak berhasil lalu berbalik.
- LELUCON: rata-rata satu punchline tiap 3 sampai 4 kalimat, dengan jenis berganti-ganti: harapan lawan kenyataan, jawaban terlalu jujur, perbandingan sehari-hari yang tidak terduga, aturan tiga (dua normal, yang ketiga ngawur), orang yang tenang di situasi kacau. Kata paling lucu ditaruh di ujung kalimat. Jangan menjelaskan leluconnya.
- LELUCON BERULANG: tanam satu detail konyol di awal, munculkan lagi di tengah dalam keadaan lebih parah, lalu jadikan kunci penutup.
- Isi "jeda":true pada kalimat punchline yang butuh hening sejenak sebelum diucapkan. Paling banyak satu tiap 6 kalimat.
- Tokoh utama punya satu keinginan yang jelas dan satu sifat yang bikin repot diri sendiri.
- Antarkejadian harus tersambung sebab-akibat (karena itu, jadi, tapi, ternyata), jangan sekadar "lalu" dan "kemudian". Setiap 2 sampai 3 kalimat keadaan berubah.
- Lucunya dari situasi dan detail sehari-hari orang Indonesia yang spesifik, bukan dari pelesetan. Boleh berlebihan asal masih masuk akal di dunia ceritanya.
- Selipkan 1 sampai 3 pengetahuan yang benar dan berguna tentang topiknya sebagai bagian dari kejadian.
- Akhirnya membayar sesuatu yang sudah ditanam di awal, dengan kejutan. Kalimat terakhir memancing komentar lewat pertanyaan atau kejadian yang menggantung, bukan "jangan lupa like" dan bukan nasihat.
- Kalimat lisan 3 sampai 10 kata, satu kalimat satu butir, diakhiri tanda baca. Variasikan panjangnya. Tanpa emoji.
- Kebanyakan dibawakan narator. Sekitar seperempat butir adalah dialog tokoh, pendek dan kocak, maks 8 kata.
- Angka, hasil penjualan, dan klaim sebagai FAKTA hanya boleh bila ada di "Data dari sumber". Angka kejadian fiktif milik tokoh boleh, asal wajar dan tidak menjanjikan penghasilan.
- Bila topiknya agama: hangat dan hormat. Lucunya dari tingkah manusia, bukan dari ibadah, kitab, atau ajarannya. Jangan mengutip atau mengarang ayat, hadis, doa, atau hukum; cukup nilai umum seperti jujur, sabar, dan rajin. Jangan menggambarkan nabi.
- Angka dari sumber paling banyak satu, dan hanya bila menaikkan cerita. Cerita tidak boleh terdengar seperti berita.
- "lafal" hanya untuk kalimat yang memuat kata asing: tulis ulang seluruh kalimat seperti dibaca orang Indonesia. Selain itu "".`;
const SKEMA='{"judul":"maks 60 huruf, bikin penasaran, tidak menipu","caption":"1-2 kalimat","hashtag":["#..."],"tokoh":[{"id":"A","nama":"nama panggilan","peran":"","sifat":""}],"cerita":[{"siapa":"narator","teks":"","lafal":"","jeda":false},{"siapa":"A","teks":"","lafal":"","jeda":true}]}';
const panjang=d=>Math.round(d*2.35);
// durasi 0 = ikut cerita: penulis menentukan panjangnya sendiri, sekitar 45 detik sampai 2,5 menit (batas Shorts 3 menit)
const aturPanjang=(d,kini)=>d?`Panjang: sekitar ${panjang(d)} kata (antara ${Math.round(panjang(d)*.88)} dan ${Math.round(panjang(d)*1.12)}).`:kini?`Panjang sekarang ${kini} kata. Boleh memanjang atau memendek sesuai kebutuhan cerita, antara 110 dan 360 kata. Setiap kalimat harus menambah kejadian, pertanyaan, atau tawa. Yang tidak menambah apa-apa dibuang.`:'Panjang: ikuti kebutuhan cerita, antara 110 dan 360 kata. Premis sederhana cukup 110 sampai 160 kata. Premis dengan beberapa babak dan putaran nasib boleh 200 sampai 360 kata. Jangan memanjangkan dengan penjelasan; setiap kalimat harus menambah kejadian, pertanyaan, atau tawa.';
const promptIde=({x,gudang,lama,no})=>`Anda komedian pengamat kehidupan sehari-hari orang Indonesia. Topik: "${t(x.judul,200)}". ${x.alasan?'Konteks: '+x.alasan:''}
Beri 6 premis cerita pendek yang sangat berbeda satu sama lain, orisinal, dan mudah digambarkan. ${no?'Khusus kali ini: mulai dari benda, tempat, atau kebiasaan kecil yang jarang dibahas orang, lalu hubungkan ke topik.':'Khusus kali ini: mulai dari sifat manusia yang memalukan tapi semua orang punya, lalu hubungkan ke topik.'}
Tiap premis: siapa, mau apa, keputusan konyol apa, akibat tidak terduga apa. Jangan meniru video, film, atau lelucon yang sudah ada. Tanpa merek dan orang nyata.${lama.judul.length?' Jangan mirip dengan: '+lama.judul.join('; '):''}
Balas hanya JSON: {"premis":["...","..."]}`;
const bacaIde=r=>(Array.isArray(r?.premis)?r.premis:Array.isArray(r)?r:[]).map(q=>t(typeof q=='string'?q:Object.values(q||{}).join(' '),320)).filter(Boolean).slice(0,6);
function promptTulis({nama,x,gaya,durasi,lama,ide=[],pelajaran='',arahan,dialog,aturDialog}){const kunci=Object.keys(BENTUK).filter(k=>!lama.bentuk.includes(k)).sort(()=>Math.random()-.5).slice(0,3);
return `Anda ${nama}, penulis cerita pendek jenaka untuk video vertikal berbahasa Indonesia. Tulisan Anda terkenal karena penonton tidak bisa menebak kalimat berikutnya.
Topik: "${t(x.judul,200)}". ${x.sudut?'Sudut: '+x.sudut:''} ${x.arahan?'Arahan manajer: '+x.arahan:''} ${x.alasan?'Konteks: '+x.alasan:''}
Data dari sumber: ${x.angka||'tidak ada'}
Gaya bahasa: ${gaya}. ${aturPanjang(durasi)}
Pilihan bentuk cerita:
${kunci.map(k=>`- ${k}: ${BENTUK[k]}`).join('\n')}
${lama.judul.length?`Cerita yang sudah pernah dibuat, jangan mirip dan jangan pakai nama tokohnya: ${lama.judul.join('; ')}`:''}

${ide.length?`Hasil curah ide tim, boleh dipakai, digabung, dibalik, atau ditolak semuanya:\n${ide.map(q=>'- '+q).join('\n')}\n`:''}${pelajaran}
CARA KERJA: siapkan 4 premis yang benar-benar berbeda dari bentuk di atas, dari curah ide atau karangan sendiri. Buang premis yang pertama kali terpikir bila terasa pasaran. Pilih yang paling segar dan paling enak digambarkan. Lalu tulis 5 calon kalimat pertama dan pakai yang paling bikin orang berhenti menggeser layar. Baru tulis ceritanya.

${ATURAN()}
${arahan}Balas hanya JSON: {"premis":["4 premis, masing-masing 1 kalimat"],"pembuka":["5 calon kalimat pertama"],"dipilih":"premis terpilih dan kejutannya, 1 kalimat","bentuk":"${kunci.join('|')}",${SKEMA.slice(1,-1)}${dialog}}${aturDialog}`}
function bacaCerita(r,lama){const tk=(Array.isArray(r?.tokoh)?r.tokoh:lama?.tokoh||[]).slice(0,4).map((q,i)=>({id:/^[A-D]$/.test(q?.id)?q.id:'ABCD'[i],nama:t(q?.nama,14)||'Tokoh '+(i+1),peran:t(q?.peran,80),sifat:t(q?.sifat,120)})),ada=new Set(tk.map(q=>q.id)),dari=s=>{s=t(s,30);if(ada.has(s))return s;const q=tk.find(z=>z.nama.toLowerCase()==s.toLowerCase());return q?q.id:null};
  const c=(Array.isArray(r?.cerita)?r.cerita:[]).slice(0,110).map(q=>typeof q=='string'?{teks:q}:q).map(q=>({teks:t(q?.teks,130),siapa:dari(q?.siapa),...(q?.jeda===true?{jeda:1}:{}),...(t(q?.lafal,170)?{lafal:t(q.lafal,170)}:{})})).filter(q=>q.teks).map(q=>/[.,!?…]$/.test(q.teks)?q:{...q,teks:q.teks+'.'});if(c.length<4)throw{code:'invalid_json'};
  const hs=(Array.isArray(r.hashtag)?r.hashtag:[]).slice(0,8).map(h=>'#'+t(h,40).replace(/[^\p{L}\p{N}_]/gu,'')).filter(h=>h.length>1).join(' ');return{judul:t(r.judul,110)||lama?.judul||'Cerita',caption:t(r.caption,500)+(hs&&!/#\S/.test(r.caption||'')?'\n\n'+hs:''),tokoh:tk,cerita:c,bentuk:r.bentuk in BENTUK?r.bentuk:lama?.bentuk,premis:t(r.dipilih,300)||lama?.premis}}
const naskahTeks=c=>c.cerita.map((b,i)=>`${i+1}. ${b.siapa?c.tokoh.find(q=>q.id==b.siapa)?.nama:'NARATOR'}: ${b.jeda?'[JEDA] ':''}${b.teks}`).join('\n');
const promptUji=({nama,c,arahan,dialog,aturDialog,sebelum})=>`Anda ${nama}, penonton uji. Anda mewakili tiga orang: anak muda yang jempolnya cepat menggeser layar, ibu warung yang ingin hal berguna, dan orang yang sudah hafal semua konten pasaran. Jujur dan tidak basa-basi. Nilai 8 ke atas hanya untuk cerita yang benar-benar akan ditonton sampai habis.
Judul: ${c.judul}
${naskahTeks(c)}
${sebelum?'Ini versi perbaikan. Catatan Anda sebelumnya: '+sebelum:''}${arahan}
Beri nilai 1 sampai 10: pembuka (apakah berhenti menggeser dan penasaran sampai akhir), alur (sebab-akibat dan naik terus), lucu (hitung hanya yang benar-benar bikin tertawa), orisinal (tidak terasa pernah lihat), berguna, akhir (kejutan yang adil).
Balas hanya JSON: {"nilai":{"pembuka":0,"alur":0,"lucu":0,"orisinal":0,"berguna":0,"akhir":0},"bosan":[{"no":3,"kenapa":"di kalimat ini saya menggeser karena ..."}],"tertawa":[nomor kalimat yang bikin tertawa],"panjangnya":"pas, terlalu panjang di bagian mana, atau terlalu buru-buru di bagian mana","saran":["maks 4 perubahan yang paling mengangkat cerita, konkret"],"suka":"1 hal yang harus dipertahankan"${dialog}}${aturDialog}`;
const bacaUji=r=>{const v=Object.values(r?.nilai||{}).map(Number).filter(x=>x>=1&&x<=10);if(!v.length)throw{code:'invalid_json'};return{nilai:Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10,rinci:r.nilai,bosan:(Array.isArray(r.bosan)?r.bosan:[]).slice(0,5).map(q=>`kalimat ${+q?.no||'?'}: ${t(q?.kenapa,200)}`),tertawa:(Array.isArray(r.tertawa)?r.tertawa:[]).map(Number).filter(v=>v>0).slice(0,40),panjang:t(r.panjangnya,200),saran:(Array.isArray(r.saran)?r.saran:[]).slice(0,4).map(q=>t(q,260)),suka:t(r.suka,200),dialog:r.dialog}};
const promptEdit=({nama,c,uji,x,durasi,arahan,dialog,aturDialog})=>`Anda ${nama}, penyunting cerita. Tulis ulang naskah ini supaya jauh lebih menarik, berdasarkan reaksi penonton uji. Jangan hanya mengganti kata: bila sebuah bagian membosankan, ganti kejadiannya.
Topik: "${t(x.judul,200)}". Data dari sumber: ${x.angka||'tidak ada'}
Premis: ${c.premis||''}
Tokoh: ${JSON.stringify(c.tokoh)}
Naskah:
${naskahTeks(c)}
Reaksi penonton uji, nilai ${uji.nilai}: ${JSON.stringify(uji.rinci)}
Bagian yang bikin menggeser: ${uji.bosan.join(' | ')||'tidak ada'}
Kalimat yang bikin tertawa: ${uji.tertawa.join(', ')||'tidak ada'}. Bagian panjang tanpa tawa perlu diberi punchline baru, bukan sekadar kata lucu.
Soal panjang: ${uji.panjang||'-'}
Saran: ${uji.saran.join(' | ')||'tidak ada'}
Pertahankan: ${uji.suka}
${aturPanjang(durasi,c.cerita.map(b=>b.teks).join(' ').split(/\s+/).length)}

${ATURAN()}
${arahan}Balas hanya JSON: {"catatan":["maks 3 perubahan terpenting, 1 kalimat singkat"],${SKEMA.slice(1,-1)}${dialog}}${aturDialog}`;
// cerita panjang disutradarai per babak; babak berikutnya memakai pemeran yang sudah ditetapkan
const babak=c=>{const n=c.cerita.length,k=Math.ceil(n/26),l=Math.ceil(n/k);return[...Array(k)].map((_,i)=>[i*l+1,Math.min(n,(i+1)*l)])};
function promptSutradara({nama,c,arahan,dialog,aturDialog,dari=1,sampai=c.cerita.length,pemeran,terakhir}){return `Anda ${nama}, sutradara animasi 3D vertikal. Ubah naskah ini menjadi daftar adegan. Penonton harus paham ceritanya walau suaranya dimatikan.
Judul: ${c.judul}
Tokoh: ${JSON.stringify(c.tokoh)}
Naskah bernomor:
${naskahTeks(c)}

ATURAN GAMBAR
- Satu adegan untuk 1 kalimat. Dua kalimat boleh satu adegan hanya bila keduanya sangat pendek dan kejadiannya sama. Semua nomor ${dari} sampai ${sampai} harus terpakai, berurutan, masing-masing sekali.${sampai<c.cerita.length||dari>1?` Kerjakan HANYA nomor ${dari} sampai ${sampai}; sisanya hanya untuk konteks.`:''}${pemeran?`\n- Pemeran sudah tetap, salin apa adanya: ${JSON.stringify(pemeran)}. Adegan tepat sebelumnya: ${JSON.stringify(terakhir||{})}. Lanjutkan dengan mulus.`:''}
- Tunjukkan kejadiannya, jangan tokoh berdiri bicara ke kamera. "bicara" hanya saat tokoh itu mengucapkan dialog. Gambar sebaiknya menambah lelucon yang tidak diucapkan, misalnya narator bilang "tenang", gambarnya panik.
- Ganti ukuran dan arah kamera hampir tiap adegan, dan jangan memakai kamera yang sama tiga kali berturut-turut. ${dari>1?'(Aturan ini untuk pembuka, sudah dikerjakan.) ':''}Adegan 1 harus gambar paling janggal di seluruh video, dengan "tulisan" pendek yang memancing penasaran tanpa membocorkan jawabannya.
- Punchline digambarkan lewat reaksi: wajah dekat, orang lain yang diam menatap, atau benda yang salah tempat. Kalimat bertanda [JEDA] didahului hening, jadi adegan sebelumnya harus enak ditahan sebentar.
- Pakai 3 sampai 6 tempat, atau lebih bila ceritanya panjang atau berpindah. Waktu berubah sesuai cerita. Kalimat tentang mimpi, rencana, atau hitungan boleh memakai tempat "awan".
- Penampilan tokoh dirancang khas dan saling berbeda bentuk, bukan cuma beda warna baju.
- Bersih dan mudah dibaca: tiap adegan punya SATU kejadian. Props 0 sampai 2 macam saja, hanya yang penting untuk kejadian itu, dan banyak adegan sebaiknya tanpa props. Jangan ada yang menutupi tokoh.
- Jumlah benda dipakai untuk melucu di 1 atau 2 adegan puncak: 1 pesanan, lalu 30 kardus. Selain itu jumlahnya 1 sampai 3.

PILIHAN (pakai kata persis seperti ini)
set: ${Object.keys(SET).join(', ')}
waktu: ${Object.keys(WAKTU).join(', ')}
kamera: ${Object.keys(KAMERA).join(', ')} (detail = dekat ke benda pertama)
gerak kamera: maju, mundur, geser, putar, zoom (mendadak, untuk kejutan), diam
aksi: ${Object.keys(AKSI).join(', ')}
rasa: ${Object.keys(RASA).join(', ')}
posisi: kiri, tengah, kanan, jauh. hadap: kamera, kiri, kanan, belakang
benda siap pakai: ${Object.keys(Dunia.PROP).join(', ')}. Benda lain boleh, tulis nama bendanya saja, paling banyak 4 macam dalam satu video, tanpa merek
di: kiri, kanan, depan, belakang, meja
gerak benda: muncul, jatuh, tumpuk, terbang, goyang, masuk, hilang, ledak, diam
efek: ${Object.keys(EFEK3).join(', ')}
bunyi: ${Object.keys(BUNYI).join(', ')} (gagal = terompet sedih, jreng = kejutan dramatis, jangkrik = hening canggung). Paling banyak separuh adegan, sisanya "tidak"
rambut: ${RAMBUT.join(', ')}. baju: ${BAJU.join(', ')}. badan: kurus, sedang, gemuk. umur: anak, muda, tua
- "grafis": kartu animasi di atas layar untuk melucu atau memperjelas, di sekitar seperlima adegan, terutama punchline dan perubahan nasib. Tulis persis salah satu bentuk ini:
${Object.values(GRAFIS).map(q=>'  '+q).join('\n')}
  Jangan dipakai bersama "tulisan". Angkanya milik cerita, bukan data nyata. Paling banyak 2 kali untuk jenis yang sama, kecuali satu kartu yang sengaja berulang sebagai lelucon.
- "papan": tulisan di papan kayu atau papan yang dipegang (aksi "papan"), maks 18 huruf. "tulisan": tempelan besar di atas layar, maks 16 huruf, seperti "HARI KE-3" atau "SISA RP2.000". Keduanya hanya di sekitar sepertiga adegan. Jangan mengarang data yang terlihat seperti fakta.
${arahan}Balas hanya JSON:
{"pemeran":{"A":{"jenis":"pria|wanita","rambut":"","baju":"","warna":"#RRGGBB warna baju","kulit":0,"badan":"","umur":"","kacamata":false,"kumis":false}},
"musik":"${Object.keys(MUSIK3).join('|')}","narator":{"jenis":"pria|wanita","gaya":"cara membaca, maks 8 kata"},
"adegan":[{"kalimat":[1],"set":"","waktu":"","kamera":"","gerak":"","orang":[{"id":"A","aksi":"","rasa":"","pegang":"benda atau kosong","posisi":"","hadap":""}],"props":[{"nama":"","jumlah":1,"di":"","gerak":""}],"papan":"","tulisan":"","grafis":"","efek":"","bunyi":""}]${dialog}}${aturDialog}`}
function bacaAdegan(r,c){const pel={};c.tokoh.forEach((q,i)=>{const p=r?.pemeran?.[q.id]||{};pel[q.id]={nama:q.nama,jenis:/wanita|perempuan/.test(p.jenis)?'wanita':'pria',rambut:RAMBUT.includes(p.rambut)?p.rambut:RAMBUT[i*3%RAMBUT.length],baju:BAJU.includes(p.baju)?p.baju:'kaos',warna:/^#[0-9a-f]{6}$/i.test(p.warna||'')?p.warna:['#FFC52E','#E85A8C','#43B36B','#5C8DF0'][i%4],kulit:Math.max(0,Math.min(3,p.kulit|0)),badan:['kurus','sedang','gemuk'].includes(p.badan)?p.badan:'sedang',umur:['anak','muda','tua'].includes(p.umur)?p.umur:'muda',kacamata:p.kacamata===true,kumis:p.kumis===true}});
  const n=c.cerita.length,ad=[];let maks=0;for(const q of Array.isArray(r?.adegan)?r.adegan:[]){const no=(Array.isArray(q?.kalimat)?q.kalimat:[q?.kalimat]).map(Number).filter(v=>v>maks&&v<=n);if(!no.length)continue;const akhir=Math.max(...no);
    ad.push({dr:maks,ke:akhir,set:dalam(q.set,SET,ad.at(-1)?.set||'halaman'),waktu:dalam(q.waktu,WAKTU,ad.at(-1)?.waktu||'siang'),kamera:dalam(q.kamera,KAMERA,'sedang'),gerak:['maju','mundur','geser','putar','zoom','diam'].includes(q.gerak)?q.gerak:'maju',orang:(Array.isArray(q.orang)?q.orang:[]).filter(o=>pel[o?.id]).slice(0,4).map(o=>({id:o.id,aksi:dalam(o.aksi,AKSI,'diam'),rasa:dalam(o.rasa,RASA,'datar'),pegang:t(o.pegang,40).replace(/^(kosong|tidak ada|-|null)$/i,''),posisi:/^(kiri|tengah|kanan|jauh)$/.test(o.posisi)?o.posisi:'',hadap:/^(kiri|kanan|belakang)$/.test(o.hadap)?o.hadap:''})),
     props:(Array.isArray(q.props)?q.props:[]).filter(p=>t(p?.nama,40)).slice(0,5).map(p=>({nama:t(p.nama,40),jumlah:Math.max(1,Math.min(40,p.jumlah|0||1)),di:/^(kiri|kanan|depan|belakang|meja|tengah)$/.test(p.di)?p.di:'kanan',gerak:['muncul','jatuh','tumpuk','terbang','goyang','masuk','hilang','ledak','diam'].includes(p.gerak)?p.gerak:'muncul'})),papan:t(q.papan,26),tulisan:t(q.tulisan,20),grafis:bacaGrafis(q.grafis)?t(q.grafis,140):'',efek:dalam(q.efek,EFEK3,'tidak'),bunyi:dalam(q.bunyi,BUNYI,'tidak')});maks=akhir}
  if(ad.length<Math.min(4,n/3))throw{code:'invalid_json'};ad.at(-1).ke=n;const out=ad.flatMap(({dr,ke,...a})=>{const b=c.cerita.slice(dr,ke),h=[];for(let i=0;i<b.length;i+=2)h.push({...a,...(i?{kamera:a.kamera=='dekat'?'sedang':'dekat',props:a.props.map(p=>({...p,gerak:'diam'})),bunyi:'tidak',tulisan:'',grafis:''}:{}),baris:b.slice(i,i+2).map(z=>({...z}))});return h});
  for(const a of out){if(a.orang.some(o=>o.aksi=='papan')&&!a.papan)a.orang.forEach(o=>{if(o.aksi=='papan')o.aksi='diam'});for(const b of a.baris)if(b.siapa&&!a.orang.some(o=>o.id==b.siapa)&&a.orang.length<3)a.orang.push({id:b.siapa,aksi:'bicara',rasa:'datar',pegang:'',posisi:'',hadap:''})}
  // tiga kamera sama berturut-turut dipecah
  for(let i=2;i<out.length;i++)if(out[i].kamera==out[i-1].kamera&&out[i].kamera==out[i-2].kamera)out[i].kamera=out[i].kamera=='sedang'?'miring':'sedang';
  return{pemeran:pel,musik:r.musik in MUSIK3?r.musik:'lucu',narator:{jenis:/wanita|perempuan/.test(r.narator?.jenis)?'wanita':'pria',gaya:t(r.narator?.gaya,70)},adegan:out.map(a=>({atas:'',bawah:'',latar:{dapur:'dapur',kamar:'kamar',warung:'toko',pasar:'toko',kelas:'kantor',mushola:'kamar',kantor:'kantor',gudang:'toko'}[a.set]||'jalan',pose:'jelaskan',stiker:'',grafik:'',panel:'',isi:'',benda:'',svg:null,...a})),dialog:r.dialog}}
// nama benda yang belum punya model 3D, untuk digambar ilustrator
const bendaBaru=D=>[...new Set(D.adegan.flatMap(a=>[...(a.props||[]).map(p=>p.nama),...(a.orang||[]).map(o=>o.pegang)]))].filter(n=>n&&!Dunia.kenal(n)).slice(0,6);
const CONTOH={gaya:'cerita',judul:'Diskon yang Terlalu Berhasil',caption:'Ucup bikin diskon supaya warungnya ramai. Warungnya memang ramai. Dompetnya yang sepi. Kalau kamu jadi Ucup, diskonnya dihitung dari mana dulu?\n\n#ceritausaha #jualan #umkm #diskon',musik:'lucu',narator:{jenis:'pria',gaya:'cepat, jenaka, seperti teman bercerita'},benda:{},
 pemeran:{A:{nama:'Ucup',jenis:'pria',rambut:'jabrik',baju:'celemek',warna:'#F39A2B',kulit:1,badan:'kurus',umur:'muda'},B:{nama:'Bu Darmi',jenis:'wanita',rambut:'hijab',baju:'daster',warna:'#E85A8C',kulit:0,badan:'gemuk',umur:'muda',kacamata:true}},
 adegan:[
 {set:'warung',waktu:'siang',kamera:'lebar',gerak:'zoom',orang:[{id:'A',aksi:'tidur',rasa:'capek'}],props:[],tulisan:'Sepi banget',efek:'tidak',bunyi:'jangkrik',baris:[{teks:'Warung Ucup sepi sampai lalat pun bosan.'}]},
 {set:'warung',waktu:'siang',kamera:'dekat',gerak:'maju',orang:[{id:'A',aksi:'papan',rasa:'licik'}],props:[],papan:'Diskon 50%',tulisan:'',efek:'bintang',bunyi:'ting',baris:[{teks:'Jadi dia pasang diskon separuh harga.'}]},
 {set:'warung',waktu:'siang',kamera:'sedang',gerak:'geser',orang:[{id:'B',aksi:'lari',rasa:'senang',hadap:'kanan'}],props:[{nama:'keranjang',jumlah:1,di:'kanan',gerak:'muncul'}],tulisan:'',grafis:'meter: Stok warung 100 > 0',efek:'getar',bunyi:'gedebuk',baris:[{teks:'Lima menit kemudian, gempa.'},{siapa:'B',teks:'Saya ambil semuanya!'}]},
 {set:'jalan',waktu:'siang',kamera:'atas',gerak:'mundur',orang:[{id:'B',aksi:'dorong',rasa:'bangga',hadap:'kanan'}],props:[{nama:'karung',jumlah:14,di:'kanan',gerak:'tumpuk'}],tulisan:'',efek:'tidak',bunyi:'wus',baris:[{teks:'Raknya bersih. Lantainya hampir ikut.'}]},
 {set:'warung',waktu:'malam',kamera:'dekat',gerak:'maju',orang:[{id:'A',aksi:'pegang',pegang:'kalkulator',rasa:'bingung'}],props:[],tulisan:'',grafis:'saldo: Laba hari ini 900000 > -35000',efek:'tidak',bunyi:'detak',baris:[{teks:'Malamnya, Ucup menghitung laba.'}]},
 {set:'awan',waktu:'siang',kamera:'sedang',gerak:'putar',orang:[{id:'A',aksi:'nari',rasa:'senang'}],props:[{nama:'uang',jumlah:12,di:'belakang',gerak:'terbang'}],tulisan:'',efek:'uang',bunyi:'uang',baris:[{teks:'Di kepalanya, dia sudah kaya.'}]},
 {set:'warung',waktu:'malam',kamera:'detail',gerak:'zoom',orang:[{id:'A',aksi:'kaget',rasa:'kaget',posisi:'kiri'}],props:[{nama:'dompet',jumlah:1,di:'depan',gerak:'jatuh'}],tulisan:'Laba: minus',efek:'tidak',bunyi:'gagal',baris:[{teks:'Ternyata diskonnya lebih besar dari untungnya.'}]},
 {set:'dapur',waktu:'malam',kamera:'miring',gerak:'maju',orang:[{id:'A',aksi:'mikir',rasa:'licik'}],props:[{nama:'nota',jumlah:3,di:'meja',gerak:'terbang'}],tulisan:'',efek:'tidak',bunyi:'pop',baris:[{teks:'Besoknya dia hitung modal dulu, baru diskon.'}]},
 {set:'warung',waktu:'pagi',kamera:'sedang',gerak:'maju',orang:[{id:'A',aksi:'papan',rasa:'bangga',posisi:'kiri'},{id:'B',aksi:'mikir',rasa:'marah',posisi:'kanan'}],props:[],papan:'Beli 2 hemat dikit',tulisan:'',efek:'tidak',bunyi:'tidak',baris:[{siapa:'B',teks:'Lho, diskon separuhnya mana?'}]},
 {set:'jalan',waktu:'sore',kamera:'lebar',gerak:'geser',orang:[{id:'A',aksi:'kabur',rasa:'panik',hadap:'kanan'},{id:'B',aksi:'lari',rasa:'marah',hadap:'kanan',posisi:'kiri'}],props:[],tulisan:'',efek:'getar',bunyi:'boing',baris:[{teks:'Menurutmu, Ucup harus jawab apa?'}]}]};
return{babak,promptIde,bacaIde,BENTUK,BUNYI,promptTulis,bacaCerita,promptUji,bacaUji,promptEdit,promptSutradara,bacaAdegan,bendaBaru,CONTOH,kata:c=>c.cerita.map(b=>b.teks).join(' ').split(/\s+/).length}})();
