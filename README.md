# Split Bill by YMD

App bagi tagihan dalam satu halaman. Isi siapa saja yang ikut, tandai siapa makan apa, dan app menghitung bagian tiap orang lengkap dengan diskon, service, pajak dan biaya lain. Bisa juga membaca foto struk.

## Fitur

- **Peserta**: ketik nama lalu Enter, atau beberapa sekaligus dipisah koma.
- **Pesanan**: tap pil wajah di bawah tiap item untuk memilih siapa yang makan, dan nyalakan Atur porsi kalau jatahnya beda (misalnya 2 kerupuk untuk Budi, 1 untuk Yan). Jumlah item memakai rolling counter: tap, tahan, atau seret angkanya.
- **Diskon, service, pajak**: dalam % atau Rp, diskon bisa diberi batas maksimal, pajak bisa dihitung setelah service. Semua dibagi proporsional sesuai porsi makan.
- **Biaya lain**: ongkir, parkir, biaya aplikasi, tip. Dibagi rata atau sesuai porsi.
- **Pembayaran**: pilih siapa yang talangin, rekening tujuan, pembulatan ke atas per orang (100, 500, 1.000), dan cek selisih dengan total di struk.
- **Struk live**: total bergulir, bar pembagian per orang, checklist siapa yang sudah transfer, dan geser untuk menandai semua lunas.
- **Tiket per orang**: rincian bagian tiap orang yang bisa disalin jadi pesan WhatsApp.
- **Scan foto struk**: struk dicari, diluruskan dan dipotong dari foto dulu (struk panjang dibagi beberapa potongan supaya tetap tajam), lalu dibaca AI. Angka dicek silang: jumlah item dengan subtotal, rincian dengan total, tunai dikurangi kembalian.
- **Riwayat**: simpan dan buka lagi bill lama (di akun Claude saat dibuka di Claude, atau di browser).
- **Bahasa ID / EN**: semua teks, pesan WhatsApp, format angka dan tanggal ikut bahasa yang dipilih, dan pilihan tersimpan di browser.
- **Suara**: efek bunyi saat ditandai lunas, mesin kasir saat semua lunas, dan tick saat jumlah atau porsi berubah. Tombol Suara menyalakan atau mematikannya.
- Satu jenis huruf (Geist) di seluruh app, mode gelap, dan tampilan HP.

## Cara pakai

| Tempat | Alamat |
| --- | --- |
| Artifact di Claude (dengan scan AI dan riwayat di akun) | https://claude.ai/artifact/D4HijvH7gXjy75kdVefNQf |
| GitHub Pages (setelah diaktifkan) | https://malegiw.github.io/split-bill-by-ymd/ |
| Lokal | buka `index.html` di browser |

Di GitHub Pages dan lokal, scan memakai AI Claude kalau kamu menyimpan kunci API sendiri (dikirim langsung dari browser ke api.anthropic.com, biaya masuk ke akun API kamu). Tanpa kunci, struk dibaca di perangkat: foto diluruskan dari arah tulisannya, tiap baris dibaca model PP-OCRv6 yang dilatih pada struk Indonesia (`@nota-kit/models`, lewat onnxruntime-web), lalu angka dicocokkan dengan subtotal, total, tunai dan kembalian. Unduhan sekitar 10 MB sekali, lalu tersimpan di browser. Fotonya tidak dikirim ke mana pun. Kalau pembaca itu gagal dimuat, dipakai Tesseract.js. Riwayat tersimpan di browser.

## Struktur

```
index.html                    seluruh app: HTML, CSS dan JavaScript dalam satu file
scripts/check.mjs             cek sintaks script dan atribusi lisensi sebelum deploy
.github/workflows/deploy.yml  cek lalu deploy ke GitHub Pages setiap push ke main
CLAUDE.md                     aturan kerja untuk Claude (auto commit, push, publish)
THIRD_PARTY.md                lisensi kode pihak ketiga
```

## Alur update

Setiap perubahan di `main` otomatis dicek lalu di-deploy ke GitHub Pages oleh GitHub Actions. Claude mengikuti `CLAUDE.md`: edit `index.html`, jalankan cek, commit, push, lalu publish ulang artifact yang sama.

Cek manual:

```bash
node scripts/check.mjs
```

## Kredit

Komponen interaksi (suara, rolling counter, checklist, slide to confirm, toast stack, picker) diadaptasi dari blok gratis Bencho oleh Lorenzo Cabra, lisensi MIT. Rinciannya di [THIRD_PARTY.md](THIRD_PARTY.md).
