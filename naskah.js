// Naskah siap pakai: serial "Bau Bawang". Tiap baris satu adegan: [tempat waktu kamera, pemeran, kalimat, tambahan].
// Pemeran "A sedih" = id, aksi atau rasa. Kalimat "B> teks | kata kunci | gerak | p" = penutur, kata yang bergerak, p = kata memenuhi layar.
const Naskah=(()=>{
const ORANG={A:{nama:'Muhi',jenis:'pria',rambut:'pendek',baju:'celemek',warna:'#2F4E86',kulit:2,badan:'sedang',umur:'muda',gambar:'penjual'},B:{nama:'Dedi',jenis:'pria',rambut:'belah',baju:'kemeja',warna:'#5C8DF0',kulit:1,badan:'sedang',umur:'muda',gambar:'perantau'},C:{nama:'Ibu',jenis:'wanita',rambut:'cepol',baju:'daster',warna:'#6B7FC4',kulit:1,badan:'sedang',umur:'tua',gambar:'nenek'},R:{nama:'Bu Ratna',jenis:'wanita',rambut:'hijab',baju:'kemeja',warna:'#8E5BA6',kulit:1,badan:'sedang',umur:'muda',gambar:'ibu'},S:{nama:'Adik',jenis:'pria',rambut:'pendek',baju:'kemeja',warna:'#F4F1EA',kulit:1,badan:'sedang',umur:'anak',gambar:'anak'},W:{nama:'Pembeli',jenis:'wanita',rambut:'panjang',baju:'kemeja',warna:'#E8D9B5',kulit:1,badan:'sedang',umur:'muda',gambar:'gadis'}};
const G='gerobak';
const PART=[
{judul:'Cuma Aku yang Disuruh Cuci Tangan',bagian:'Cuci Tangan Dulu',caption:'Satu meja ketawa. Aku ikut ketawa, biar cepat selesai.',isi:[
['kelas malam sedang','A datar kiri; B bicara kanan',['Di reuni SMA, cuma aku yang disuruh | cuma aku | mengecil','cuci tangan dulu sebelum salaman. | cuci tangan dulu | hantam | p'],{tulisan:'REUNI SMA'}],
['kelas malam dekat','B senang',['Yang nyuruh Dedi, dulu teman sebangkuku. | teman sebangkuku | pudar','B> Bau bawang, Hi. | Bau bawang | getar']],
['kelas malam lebar','B senang kiri; W senang tengah; A senang kanan',['Satu meja ketawa. | ketawa | membesar']],
['kelas malam dekat','A datar',['Aku ikut ketawa, biar cepat selesai. | cepat selesai | tutup']],
['kamar malam sedang','A sedih',['Di toilet, aku cuci tangan tiga kali. | tiga kali | ulang | p'],{props:'ember kanan'}],
['kamar malam dekat','A bingung',['Sabunnya wangi melati. | melati | naik','Hasilnya, bawang rasa melati. | bawang rasa melati | balik']],
['jalan malam lebar','A datar kanan',['Namaku Muhi. | Muhi | ketik','Aku jualan pentol kriwil keliling. | pentol kriwil | susun'],{props:G+' kiri'}],
['jalan malam sedang','A sedih kanan',['Malam itu aku pulang duluan. | pulang duluan | pudar','Alasanku, gerobak nggak ada yang jaga. | gerobak | diam'],{props:G+' kiri'}],
['jalan malam lebar','A datar kanan',['Padahal, nggak ada juga yang mau ngambil. | mau ngambil | coret'],{props:G+' kiri'}],
['halaman malam sedang','A datar kiri; C datar kanan',['Di rumah, Ibu pegang tanganku, lalu diciumnya. | tanganku | detak','Lama. | Lama | diam | p']],
['halaman malam dekat','C senang',['C> Bau Bapak. | Bau Bapak | buka | p','C> Waktu masih jualan. | masih jualan | pudar']],
['halaman malam dekat','A senang',['Aku nggak jadi cuci tangan yang keempat. | nggak jadi | coret']]]},
{judul:'Mas, Ini Pentol Apa Rambut?',bagian:'Pentol Apa Rambut?',caption:'Seratus tusuk. Laku sebelas. Dua di antaranya dibeli Ibu.',isi:[
['jalan pagi sedang','A datar kanan',['Sebelum orang ngetawain tanganku, | tanganku | getar','mereka ngetawain pentolku. | pentolku | hantam | p'],{props:G+' kiri'}],
['jalan pagi sedang','W bicara kiri; A kaget kanan',['Hari pertama jualan, ada yang nanya, | Hari pertama | ketik','W> Mas, ini pentol apa rambut? | rambut | balik']],
['dapur malam sedang','A bingung',['Gilinganku bekas, pisaunya tumpul. | tumpul | jatuh','Pentol yang harusnya bulat, keluarnya keriting. | keriting | getar'],{props:'mangkuk meja'}],
['dapur malam dekat','A sedih',['Mau beli pisau baru, uangnya sudah jadi tepung. | jadi tepung | pecah']],
['jalan siang lebar','A sedih kanan',['Aku bawa seratus tusuk. | seratus | membesar','Laku sebelas. | sebelas | mengecil | p'],{props:G+' kiri'}],
['jalan siang sedang','C senang kiri; A datar kanan',['Dua di antaranya dibeli Ibu, nyamar jadi pelanggan. | dibeli Ibu | detak','Nyamarnya cuma pakai masker. | masker | stabilo']],
['dapur malam sedang','A datar kiri; C datar kanan',['Sisanya kami makan malam itu. | Sisanya | susun','Besoknya juga. Besoknya lagi juga. | Besoknya lagi | ulang'],{props:'piring meja'}],
['dapur malam dekat','C senang',['Hari keempat, Ibu gigit bagian yang keriting. | keriting | getar','C> Hi, yang keriting ini malah garing. | garing | naik']],
['dapur malam dekat','A datar',['Malam itu, aku berhenti nyari cara supaya pentolku bulat. | berhenti | tutup']],
['jalan pagi sedang','A senang kanan',['Paginya, di gerobak kutulis besar-besar, | besar-besar | membesar','Pentol Kriwil. | Pentol Kriwil | ketik | p'],{props:G+' kiri'}]]},
{judul:'Diusir Tiga Kali Dalam Satu Pagi',bagian:'Sambalnya Marah',caption:'Hari paling sepi, dan satu anak yang jujur soal sambal.',isi:[
['jalan pagi sedang','A sedih kanan',['Aku pernah diusir tiga kali dalam satu pagi. | tiga kali | ulang | p'],{props:G+' kiri'}],
['kelas pagi lebar','A datar',['Depan sekolah, katanya ganggu jalan. | ganggu jalan | coret']],
['warung pagi sedang','A datar',['Depan ruko, ganggu pelanggan. | ganggu pelanggan | coret']],
['jalan siang sedang','A bingung kanan',['Depan pos ronda, ganggu yang tidur. | yang tidur | pudar'],{props:'kursi kiri'}],
['jalan siang lebar','A sedih kanan',['Akhirnya aku mangkal di ujung gang, dekat tempat sampah. | ujung gang | mengecil','Nggak ada yang ngusir. Nggak ada yang beli juga. | Nggak ada | pudar | p'],{props:'sampah kiri'}],
['jalan hujan sedang','S datar kiri; A datar kanan',['Sorenya hujan. | hujan | jatuh','Seorang anak SD neduh di bawah payung gerobakku. | payung | buka'],{props:'payung belakang'}],
['jalan hujan dekat','S datar',['Uangnya dua ribu, basah. | dua ribu | mengecil','Kukasih tiga tusuk. | tiga tusuk | susun']],
['jalan hujan dekat','S bicara',['Dia ngunyah, mikir, lalu bilang, | mikir | diam','S> Enak, Bang. Tapi sambalnya kayak marah. | marah | getar | p']],
['jalan hujan sedang','A senang',['Aku ketawa. | ketawa | naik','Lalu kutulis di buku kecil, sambal, kurangi. | kurangi | ketik'],{pegang:'buku'}],
['jalan sore dekat','A datar',['Itu hari paling sepi sejak aku jualan. | paling sepi | pudar','Tapi baru hari itu, ada yang ngasih tahu aku harus ngapain. | harus ngapain | buka']],
['jalan sore sedang','S senang kiri; A senang kanan',['Besoknya dia datang lagi. | datang lagi | balik','Bawa enam temannya. | enam temannya | membesar | p']]]},
{judul:'Pesanan Pertamaku, Kukembalikan Semua Uangnya',bagian:'Uang Kembali',caption:'Jujur kok rasanya kayak kalah.',isi:[
['halaman siang sedang','A sedih',['Pesanan besar pertamaku, | Pesanan besar | membesar','berakhir dengan aku ngembaliin semua uangnya. | semua uangnya | jatuh | p']],
['halaman pagi sedang','R bicara kiri; A senang kanan',['Bu Ratna pesan seratus tusuk buat arisan. | seratus tusuk | susun','Dua ratus ribu, dibayar di depan. | dibayar di depan | hantam']],
['dapur malam sedang','A senang',['Aku bangun jam dua pagi saking senangnya. | jam dua pagi | detak'],{props:'panci meja'}],
['dapur malam dekat','A datar',['Saking senangnya juga, sambal kututup waktu masih panas. | masih panas | getar']],
['halaman siang sedang','A kaget',['Siangnya asam. | asam | pecah | p','Aku baru sadar waktu sudah di depan pagarnya. | depan pagarnya | tutup']],
['halaman siang dekat','A bingung',['Pilihannya dua. Diam, atau rugi. | Diam, atau rugi | hantam | p']],
['halaman siang sedang','A sedih',['Uangnya tinggal seratus empat puluh. | seratus empat puluh | mengecil','Sisanya kupinjam dari Ibu. | Ibu | detak']],
['halaman siang sedang','A datar kiri; R datar kanan',['Kukembalikan utuh. | utuh | stabilo','Pentolnya kutinggal, sambalnya kubawa pulang. | kubawa pulang | pudar']],
['halaman siang dekat','R datar',['Bu Ratna cuma bilang, | cuma | mengecil','R> Oh. Ya sudah. | Ya sudah | diam']],
['jalan sore lebar','A sedih kanan',['Sepanjang jalan aku mikir, | Sepanjang jalan | ulang','jujur kok rasanya kayak kalah. | kayak kalah | jatuh | p'],{props:G+' kiri'}],
['kamar malam sedang','A datar',['Di buku kecil kutulis, sambal, tunggu dingin. | tunggu dingin | ketik'],{pegang:'buku'}]]},
{judul:'Ini Teman Saya, Tukang Pentol',bagian:'Teman Saya, Tukang Pentol',caption:'Tujuh orang minta nomorku. Yang ketujuh, mintanya pelan sekali.',isi:[
['kamar malam sedang','A kaget',['Tiga bulan kemudian, Bu Ratna nelepon. | nelepon | getar','Pesan tiga ratus tusuk, buat acara kantornya. | tiga ratus | membesar | p'],{pegang:'hp'}],
['kantor siang lebar','A datar',['Aku datang lewat pintu belakang, | pintu belakang | mengecil','pakai kemeja satu-satunya. | satu-satunya | stabilo']],
['kantor siang sedang','A kaget kiri; B datar kanan',['Di ruangan itu ada Dedi. | Dedi | hantam | p']],
['kantor siang dekat','B bicara',['B> Lho, Muhi? | Muhi | membesar','B> Ini teman saya. Tukang pentol. | Tukang pentol | hantam']],
['kantor siang lebar','B senang kiri; W senang kanan',['Beberapa orang senyum. | senyum | pudar','Aku kenal senyum itu. | Aku kenal | diam | p']],
['kantor siang dekat','A datar',['Aku diam, lanjut nata mangkok. | diam | diam'],{pegang:'mangkuk'}],
['kantor siang sedang','R bicara',['Lalu Bu Ratna berdiri. | berdiri | naik','R> Oh, kalian kenal? Ini yang saya ceritain. | saya ceritain | buka']],
['kantor siang dekat','R bicara',['R> Yang ngembaliin uang saya, padahal saya belum sempat nyicip. | ngembaliin uang saya | stabilo']],
['kantor siang sedang','A datar kiri; B sedih kanan',['Ruangan jadi sepi. | sepi | pudar | p','Dedi lihat mangkoknya, lalu lihat tanganku. | tanganku | detak']],
['kantor siang sedang','W senang kiri; A senang kanan',['Tiga ratus tusuk habis empat puluh menit. | habis | hantam','Tujuh orang minta nomorku. | Tujuh orang | susun']],
['kantor siang dekat','B sedih',['Yang ketujuh, Dedi. | Dedi | balik','Mintanya pelan sekali. | pelan sekali | mengecil']]]},
{judul:'Nggak Usah Cuci Tangan',bagian:'Nggak Usah Cuci Tangan',caption:'Di sini semua tangan bau kerjaan.',isi:[
['halaman sore sedang','B sedih',['Dua tahun setelah reuni itu, | Dua tahun | ulang','Dedi berdiri di depan dapurku. | depan dapurku | balik | p']],
['halaman sore dekat','B sedih',['Tangannya hitam, habis benerin rantai motor. | hitam | pudar']],
['dapur sore lebar','A senang kiri; W senang kanan',['Dapurku kecil. | kecil | mengecil','Tiga gerobak, empat orang kerja. | empat orang kerja | susun'],{props:'panci meja'}],
['dapur sore sedang','A senang kiri; C senang kanan',['Belum kaya. | Belum kaya | coret','Tapi Ibu sudah nggak perlu nyamar jadi pembeli. | nggak perlu nyamar | buka']],
['halaman sore sedang','B bicara kiri; A datar kanan',['Dedi bilang, kantornya ngurangin orang. | ngurangin orang | jatuh','Dia nanya, apa di sini butuh yang ngurus pesanan. | butuh | mengecil']],
['halaman sore dekat','A datar',['Aku sudah lama nyiapin jawaban buat hari seperti ini. | sudah lama | ulang','Kalimatnya bagus-bagus. Kulatih sambil nusuk pentol. | Kulatih | susun']],
['halaman sore dekat','A sedih',['Nggak ada satu pun yang keluar. | Nggak ada satu pun | pudar | p']],
['halaman sore sedang','B sedih kiri; A datar kanan',['Dedi ngulurin tangan, lalu buru-buru ditarik lagi. | ditarik lagi | mengecil','B> Bentar, Hi. Kotor. Aku cuci tangan dulu. | cuci tangan dulu | balik']],
['halaman sore dekat','A datar',['Kutarik tangannya, kusalami. | kusalami | detak | p']],
['halaman sore sedang','B sedih kiri; A senang kanan',['A> Nggak usah. | Nggak usah | coret','A> Di sini semua tangan bau kerjaan. | bau kerjaan | diam | p']]]}];
// aksi "R" dan seterusnya dipetakan ke id A sampai D yang dikenal mesin cerita
function buat(i){const p=PART[i],ids=[...new Set(p.isi.flatMap(q=>q[1].split(';').map(s=>s.trim()[0])))].sort((a,b)=>'ACBRSW'.indexOf(a)-'ACBRSW'.indexOf(b)),idk=Object.fromEntries(ids.map((x,n)=>[x,'ABCD'[n]]));if(ids.length>4)throw Error('Pemeran lebih dari empat di part '+(i+1));
  const adegan=p.isi.map(([tp,org,kal,x={}])=>{const [set,waktu,kamera]=tp.split(' ');return{set,waktu,kamera,gerak:'maju',orang:org.split(';').map((s,n)=>{const [id,r,pos='']=s.trim().split(' ');return{id:idk[id],aksi:r=='bicara'?'bicara':!n&&x.pegang?'pegang':'diam',rasa:r=='bicara'?'datar':r,pegang:n?'':x.pegang||'',posisi:pos,hadap:''}}),props:x.props?[(([nama,di])=>({nama,jumlah:1,di,gerak:'diam'}))(x.props.split(' '))]:[],papan:'',tulisan:x.tulisan||'',grafis:'',efek:'tidak',bunyi:'tidak',atas:'',bawah:'',latar:'jalan',pose:'jelaskan',stiker:'',grafik:'',panel:'',isi:'',benda:'',svg:null,
    baris:kal.map(k=>{let [t,fokus='',gerak='',m]=k.split('|').map(s=>s.trim()),s=/^([A-Z])> /.exec(t);if(s)t=t.slice(3);return{teks:t,...(s&&{siapa:idk[s[1]]}),kata:{mode:m=='p'?'penuh':'adegan',fokus,gerak}}})}});
  return{gaya:'cerita',nada:i==5?'hangat':'haru',judul:p.judul,caption:`${p.caption}\n\nBau Bawang, part ${i+1} dari ${PART.length}. Cerita rekaan.\n\n#ceritapendek #pedagangkaki lima #usahakecil #jualan`.replace('kaki lima','kakilima'),pemeran:Object.fromEntries(ids.map(x=>[idk[x],{...ORANG[x]}])),musik:i==5?'santai':i==4?'bangkit':'haru',narator:{jenis:'pria',gaya:'pelan, jujur, seperti bercerita ke teman'},benda:{},adegan}}
const teks=i=>PART[i].isi.flatMap(q=>q[2].map(k=>k.split('|')[0].trim().replace(/^[A-Z]> (.*)$/,'"$1"'))).join(' ');
// dibaca penulis sebagai contoh cara bertutur bila pemilik belum mengisi contohnya sendiri; bergantian tiap hari
const contoh=()=>{const h=Math.floor(Date.now()/864e5);return[h%6,(h+3)%6].map(i=>teks(i)).join('\n\n')};
return{judul:'Bau Bawang',daftar:PART.map(p=>p.bagian),buat,teks,contoh}})();
