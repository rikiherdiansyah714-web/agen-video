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
