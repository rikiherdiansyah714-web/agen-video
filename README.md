# Agen Video Shorts

Kantor virtual berisi tujuh karyawan AI yang membuat video pendek vertikal. Semua berjalan di browser.

## Memasang di GitHub Pages
1. Unggah semua isi folder ini ke repo, termasuk folder `.github`.
2. Settings > Pages > Deploy from a branch > `main` / root > Save.
3. Settings > Actions > General > Workflow permissions > Read and write permissions > Save.
4. Actions > Ambil data tren > Run workflow. Setelah itu data diperbarui tiap 6 jam.

## Kunci API
Buka webnya, pilih **Kunci API**, lalu tempel kunci Gemini dari https://aistudio.google.com/apikey.
Kunci hanya disimpan di browser itu. Jangan menaruh kunci di dalam repo.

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
