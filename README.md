# Agen Video Shorts

Kantor virtual berisi dua belas karyawan AI yang membuat video pendek vertikal. Semua berjalan di browser.

## Memasang di GitHub Pages
1. Unggah semua isi folder ini ke repo, termasuk folder `.github`.
2. Settings > Pages > Deploy from a branch > `main` / root > Save.
3. Settings > Actions > General > Workflow permissions > Read and write permissions > Save.
4. Actions > Ambil data tren > Run workflow. Setelah itu data diperbarui tiap 6 jam.

## Kunci API
Buka webnya, pilih **Kunci API**, lalu tempel kunci Gemini dari https://aistudio.google.com/apikey.
Kunci hanya disimpan di browser itu. Jangan menaruh kunci di dalam repo.

## Otak cadangan
Bila semua model Gemini habis kuota, `cadangan.mjs` meneruskan tugas teks ke Groq dan Cloudflare Workers AI. Cerita hanya ditulis GPT-OSS 120B, tidak pernah model kecil.
- Cloudflare Pages: Settings > Bindings > Add > Workers AI dengan nama `AI`, dan secret `GROQ_API_KEY`. Lalu deploy ulang.
- GitHub Secrets: `GROQ_API_KEY`, serta `CLOUDFLARE_ACCOUNT_ID` dan `CLOUDFLARE_API_TOKEN` (izin Workers AI saja).

## n8n
1. Di n8n, impor `n8n-agen-video.json`, sambungkan akun YouTube di node terakhir, lalu aktifkan workflow.
2. Salin **Production URL** dari node Webhook, tempel di menu **n8n** pada web ini.
3. Video terkirim lewat tombol **Kirim ke n8n**, atau otomatis bila dicentang. Unggahan awalnya Private.

## Tim otomatis dan laporan Telegram
Workflow **Tim agen** membuat satu video setiap hari sekitar pukul 06.23 WIB dan mengirimnya ke Telegram, tanpa membuka web ini.
1. Di Telegram, buka @BotFather, kirim `/newbot`, simpan token-nya.
2. Di repo: Settings > Secrets and variables > Actions > New repository secret. Isi `TELEGRAM_BOT_TOKEN` dan `GEMINI_API_KEY`.
3. Kirim pesan apa saja ke bot Anda, lalu Actions > Tim agen > Run workflow. Bot membalas dengan chat ID. Simpan sebagai secret `TELEGRAM_CHAT_ID`.
4. Jalankan Run workflow sekali lagi untuk video pertama.

Perintah di Telegram: `/buat`, `/buat topik Anda`, `/tren`, `/bantuan`. Topik harian, gaya, durasi, dan nama karyawan diatur di `setelan.json`.

## Gaya Cerita 3D

- `dunia.js`: tempat, tokoh, benda, dan kamera 3D. Semua dibuat dari kode, tanpa aset luar.
- `cerita.js`: cara kerja penulis, penonton uji, editor, dan sutradara. Penulis wajib membuat beberapa premis orisinal, tidak meniru video lain, dan tidak mengulang cerita sebelumnya.
- Suara hidup memakai Gemini TTS, satu permintaan per video. Bila jatah gratisnya habis, otomatis memakai suara bawaan.

## Pemeran bergambar

`pemeran.js` memuat delapan tokoh tetap (penjual, kurir, perantau, ibu, gadis, anak, kakek, nenek). Gambarnya dibuat di Gemini, disimpan di `pemeran-*.webp`, dan tampil di dalam dunia 3D yang sama. Pilih di web lewat **Tokoh cerita**, atau untuk autopilot isi `"gaya_tokoh"` di `setelan.json` dengan `"gambar"` atau `"3d"`.

## Naskah siap pakai

`naskah.js` berisi serial "Bau Bawang" (6 part) lengkap dengan adegan. Buka lewat halaman **Proyek**. Dua part bergantian tiap hari juga menjadi contoh cara bertutur bagi penulis, bila kotak "Ajari tim cara bercerita" kosong.

### Versi film

Adegan yang punya `film` memakai gambar realistis satu layar penuh (`film-*.webp`, orang rekaan, dibuat di Gemini) dengan gerak kamera, menggantikan dunia 3D. Naskahnya ada di `FILM` dalam `naskah.js`.

## Tim riset

- `tren.mjs` berjalan tiap 6 jam dan mengisi `tren.json`: Google Trends, kabar TikTok dan Facebook dari RSS media, dan Shorts yang paling laju dari RSS resmi YouTube.
- Periset YouTube menonton 5 Shorts teratas lewat Gemini sekali sehari dan mencatat polanya saja (pembuka, irama, warna, grafis). Isi video tidak disalin.
- Kanal yang dipantau dan feed media diatur di `setelan.json` bagian `riset`. Isi `kanal_saya` dengan ID channel Anda (diawali UC) supaya tim belajar dari video Anda yang paling ditonton.

## Tim upload

Setiap video disertai paket unggah untuk YouTube, TikTok, dan Facebook beserta sampulnya. Mengunggahnya tetap Anda yang menekan, atau lewat n8n untuk YouTube.

## Pengelola akun

Halaman **Akun** berisi grafik tayangan, remark per video per akun, dan laporan untuk tim editor. YouTube terisi otomatis setelah `kanal_saya` diisi di `setelan.json`. TikTok dan Facebook diisi dari tangkapan layar statistik atau diketik. Datanya disimpan di browser itu saja, jadi laporan otomatis di Telegram hanya memakai angka YouTube.

## Monetisasi dan autopilot

Halaman **Monetisasi** berisi kemajuan menuju syarat YouTube, rencana marketing 7 hari, dan langkah pencairan. Workflow **Tim agen** membuat satu video tiap hari sekitar 15.23 WIB. Tanpa Telegram, hasilnya ada di Artifacts pada halaman run di GitHub Actions selama 14 hari.

### Unggah otomatis dan laporan email

`unggah.mjs` memeriksa mutu video, lalu menjadwalkannya ke YouTube, TikTok, dan Facebook lewat Buffer. Isi secret `BUFFER_API_KEY`. Video ditahan bila nilainya di bawah `nilai_minimal`, tidak bersuara, atau menyentuh topik sensitif. Atur atau matikan di `setelan.json` bagian `unggah`. `cara.youtube` berisi `notifikasi` (Buffer mengingatkan lewat HP, Anda yang menerbitkan) atau `otomatis` (butuh paket Buffer yang mengizinkannya). Laporan dikirim sebagai Issue yang menyebut pemilik repo, sehingga GitHub mengirimkannya ke email.

## Istirahat di teras
Saat tidak ada tugas, tim pindah ke teras dan ngobrol. Isinya bukan hiasan: `santai.js` mengirim data tren, angka channel, dan kritik video lama ke Gemini, lalu menyimpan kesimpulannya sebagai ilmu yang dibaca lagi oleh tiap karyawan saat bekerja. Di server, mode `santai` berjalan tiga kali sehari (sekitar 05.13, 11.47, dan 20.52 WIB) dan menulis `ilmu.json`. CEO menutup obrolan dengan satu hal yang dicoba di video berikutnya; hasilnya dicatat di `riwayat.json` supaya bisa dibandingkan. Perintah lewat Telegram tidak lagi dicek berkala; tambahkan jadwal dengan `MODE: perintah` bila ingin memakainya lagi.

## Serial
`serial.js` menyimpan buku serial di `serial.json`: tokoh, penampilan, tempat, dan kejadian tiap episode. Tiap serial 5 sampai 8 episode, lalu tim memulai serial baru. Episode dicatat hanya bila videonya lolos dan dijadwalkan. Matikan dengan `"serial": false` di `setelan.json`.
