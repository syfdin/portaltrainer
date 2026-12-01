# Portal Link Trainer · Raja Gadai

Halaman satu pintu untuk seluruh link kerja Training & Development Raja Gadai. Dibangun dengan React + Vite, dilengkapi pencarian langsung, filter kategori, mode tampilan kartu/daftar, dan akses cepat ke link yang paling sering dipakai trainer.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`).

Build produksi:

```bash
npm run build
npm run preview
```

## Mengubah link

Semua tautan disimpan di satu tempat: **`src/data/links.js`**.

- Ganti nilai `url` pada object link yang ingin diperbarui.
- Nama, deskripsi, kategori, icon, dan kata kunci pencarian juga diatur di file ini.
- Link dengan `featured: true` otomatis muncul di bagian **Akses Cepat**.
- Urutan Akses Cepat diatur lewat `quickOrder` (angka kecil tampil lebih dulu).
- Link dengan `quickOnly: true` hanya tampil di Akses Cepat dan tidak masuk daftar utama maupun pencarian.

Tidak ada komponen React yang perlu diubah saat memperbarui tautan.

## Mengganti logo

Logo di kiri atas diambil dari folder **`public/`**.

1. Simpan logo perusahaan dengan nama **`logo.png`** di folder **`public/`**.
2. Path logo diatur pada `siteConfig.logo` di `src/data/links.js` (default: `/logo.png`).
3. Teks alternatif logo diatur lewat `siteConfig.logoAlt`.
4. Gunakan PNG dengan latar transparan agar menyatu dengan header. Logo akan otomatis menyesuaikan tinggi header tanpa merusak proporsinya.

Jika file logo belum tersedia atau gagal dimuat, header otomatis menampilkan logo RG bawaan.

## Mengganti gambar QR absensi

Tombol **QR Absensi Peserta** di Akses Cepat akan membuka modal QR, bukan pindah ke tab baru.

1. Simpan gambar QR dengan nama **`qr-absensi.png`** di folder **`public/`**.
2. Path gambar diatur pada `qrImage` di `src/data/links.js` (default: `/qr-absensi.png`).
3. Bila nama file berbeda, cukup ubah nilai `qrImage`; teks alternatifnya diatur lewat `qrImageAlt`.

Jika gambar belum ada atau gagal dimuat, modal menampilkan pesan cadangan dan tautan absensi, sehingga halaman tetap bisa digunakan.

## Struktur utama

```
src/
├─ data/links.js        # konfigurasi link dan kategori
├─ components/          # komponen UI yang dapat dipakai ulang
├─ App.jsx              # pencarian & filter
├─ App.css              # layout dan tampilan responsif
└─ index.css            # design token dan style dasar
```

## Catatan

- Semua tautan eksternal dibuka di tab baru dengan `rel="noopener noreferrer"`.
- Tampilan responsif: 3 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile.
- Icon menggunakan [Lucide React](https://lucide.dev/), tipografi menggunakan Plus Jakarta Sans yang dibundel secara lokal.
