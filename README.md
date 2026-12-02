# Website AZKO Living Plaza Ahmad Yani Bekasi

Website statis (HTML + CSS + JavaScript), tanpa server, tanpa biaya.

## Struktur

```
index.html              halaman utama
assets/css/style.css    tampilan
assets/js/config.js     DATA WEBSITE (yang paling sering diubah)
assets/js/app.js        logika tampilan (tidak perlu diubah)
assets/img/             logo, foto sales, gambar etalase
```

## Mengubah isi website

Semua isi yang sering berubah ada di **`assets/js/config.js`**:

- Nomor WA toko, email, jam buka, alamat → bagian `toko`
- Data sales (nama, nomor WA, email, LinkedIn, foto) → bagian `sales`
  (bisa tambah lebih dari satu orang)
- Katalog PDF per kategori → bagian `katalog`
  - Tambah PDF: salin satu baris `{ nama: ..., ukuran: ..., link: ... }`
  - `grup` (opsional) membuat subjudul, misalnya `grup: "Power Tools"`
  - Link PDF diambil dari Google Drive: Bagikan → "Siapa saja yang memiliki link" → Salin link

Bisa diedit langsung di GitHub: buka file → ikon pensil → Commit changes.
Website otomatis ter-update dalam ±1 menit.

## PENTING: akses Google Drive

Agar customer bisa membuka PDF, folder **AZKO BROSUR DAN KATALOG** harus dibagikan dengan
setelan **"Siapa saja yang memiliki link — Pelihat"**.

## Upload ke GitHub (pertama kali)

1. Buat repository baru di github.com, misalnya `azko-ayani`.
2. Upload semua isi folder ini (Add file → Upload files), atau lewat terminal:
   ```
   git init
   git add .
   git commit -m "Website AZKO Living Plaza Ahmad Yani"
   git branch -M main
   git remote add origin https://github.com/USERNAME/azko-ayani.git
   git push -u origin main
   ```

## Online-kan dengan Cloudflare Pages (gratis)

1. Masuk dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git.
2. Pilih repository `azko-ayani`.
3. Framework preset: **None**. Build command: *(kosongkan)*. Build output directory: *(kosongkan)*.
4. Save and Deploy. Website tersedia di `https://azko-ayani.pages.dev`.

Setiap kali ada perubahan di GitHub, Cloudflare otomatis memperbarui website.
