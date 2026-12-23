# Split Bill by YMD: aturan kerja untuk Claude

Pemilik repo (Yan, akun GitHub `Malegiw`) ingin setiap perubahan app langsung di-commit dan di-push tanpa diminta lagi.

## Setiap kali app diubah

1. Edit `index.html`. Seluruh app ada di satu file ini; jangan pecah ke file lain tanpa diminta.
2. Jalankan `node scripts/check.mjs` dan uji di headless browser (desktop 1280px, HP 390px, mode gelap) sebelum commit. Jalankan juga linter Hallmark (`node <folder skill hallmark>/scripts/sloplint.mjs index.html --scope app`); hasil harus 0 FAIL.
3. Commit ke `main` dengan pesan jelas dalam bahasa Indonesia, lalu `git push origin main`. GitHub Actions akan cek dan deploy ke GitHub Pages.
4. Publish ulang artifact yang sama, slug `61a332f7-1e12-4feb-9d5e-9b984fc2b090` (https://claude.ai/artifact/D4HijvH7gXjy75kdVefNQf), dengan `index.html` yang sama. Kapabilitas artifact (`sample` dengan gambar, `db`, `user`) ikut terbawa; jangan dihapus.
5. Laporkan singkat ke user: apa yang berubah, link commit, dan bahwa Pages serta artifact sudah diperbarui.

## Yang harus dijaga

- Hitungan: total semua orang ditambah bagian yang belum dibagi harus sama dengan total struk. Uji dengan data contoh (total Rp 355.345).
- Catatan lisensi MIT Bencho di akhir script `index.html` dan di `THIRD_PARTY.md` tidak boleh hilang.
- Desain mengikuti aturan Arc: berat huruf 400 dan 500, tanpa huruf kapital semua, tanpa em dash, tanpa gradasi dekoratif atau glow. Palet: raven black (tinta: tombol gelap, pil terpilih, slab total; di mode gelap jadi powder blue), powder blue (latar, tint, hover, fokus, pilihan), poppy red (`--accent`, hanya aksi utama dan progress). Warna orang tetap sebagai data.
- Scan dengan AI langganan Claude dan riwayat di akun hanya jalan di artifact Claude; di Pages scan harus tetap akurat tanpa kunci API (blok "On-device receipt reader" dan "Rows to bill" di `index.html`).
- Kalau blok scan diubah: `node scripts/check.mjs` ikut menguji parser dengan `scripts/scan-rows.json` (hasil baca struk buatan). Uji juga dengan foto struk asli sebelum commit. Foto struk asli milik siapa pun tidak boleh masuk repo ini karena repo publik.
- Hasil scan yang tidak cocok dengan total di struk harus dikatakan apa adanya, tidak boleh tampil sebagai cocok.
- App dua bahasa (ID dan EN). Teks bahasa Indonesia adalah kunci: setiap teks baru yang tampil ke user dibungkus `$t('...')` (atau `data-i18n` di HTML) dan terjemahannya ditambahkan ke objek `EN`. Angka dan tanggal mengikuti bahasa (id-ID atau en-US/en-GB).
