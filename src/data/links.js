/**
 * PUSAT KONFIGURASI PORTAL LINK TRAINER
 * ---------------------------------------------------------------------------
 * Cukup ubah nilai `url` di bawah ini untuk mengganti tujuan setiap tombol.
 * Tidak perlu menyentuh komponen React.
 *
 * Untuk menambah link baru:
 * 1. Salin salah satu object di bawah.
 * 2. Beri `id` baru yang unik.
 * 3. Sesuaikan `title`, `description`, `category`, `url`, dan `icon`.
 * 4. Tambahkan `featured: true` bila ingin tampil di Akses Cepat.
 *    Urutkan dengan `quickOrder` (angka kecil tampil lebih dulu).
 * 5. Tambahkan `quickOnly: true` bila link hanya boleh muncul di Akses Cepat.
 *
 * Icon yang tersedia: qr-code, clipboard-list, clipboard-check, activity,
 * shield-alert, users, database, images, book-open, upload.
 */

export const siteConfig = {
  brand: 'Raja Gadai',
  portalName: 'Portal Link Trainer',
  department: 'Training & Development',
  division: 'Learning & Development',
  // Simpan logo perusahaan di folder public, lalu sesuaikan namanya di sini.
  logo: '/logo.png',
  logoAlt: 'Logo Raja Gadai',
};

export const categories = [
  { id: 'Semua', label: 'Semua' },
  { id: 'Absensi & Pelatihan', label: 'Absensi & Pelatihan' },
  { id: 'Laporan & Monitoring', label: 'Laporan & Monitoring' },
  { id: 'Data & Dokumen', label: 'Data & Dokumen' },
];

export const categoryAccents = {
  'Absensi & Pelatihan': 'violet',
  'Laporan & Monitoring': 'violet',
  'Data & Dokumen': 'violet',
};

export const links = [
  // --- Kategori: Absensi & Pelatihan ---
  {
    id: 1,
    title: 'Absensi Pelatihan Peserta',
    description:
      'Peserta scan QR untuk mencatat kehadiran di sesi pelatihan.',
    category: 'Absensi & Pelatihan',
    url: 'https://bit.ly/AbsensiPelatihanRajaGadai?r=qr',
    // Simpan gambar QR di folder public, lalu sesuaikan namanya di sini.
    qrImage: '/qr-absensi.png',
    qrImageAlt: 'QR code absensi peserta pelatihan Raja Gadai',
    icon: 'qr-code',
    featured: true,
    quickOnly: true,
    quickOrder: 1,
    quickLabel: 'QR Absensi Peserta',
    shortLabel: 'Scan QR',
    keywords: ['qr', 'absensi', 'kehadiran', 'peserta', 'scan'],
  },
  {
    id: 2,
    title: 'Form Absensi Pelatihan Peserta',
    description: 'Formulir online untuk mengisi kehadiran peserta.',
    category: 'Absensi & Pelatihan',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdbzGVCP7_uk-byAboWHOphGX7IOwX6aY15IL4SvfhfQ-Wp-Q/viewform',
    icon: 'clipboard-list',
    featured: false,
    quickLabel: 'Form Absensi Peserta',
    shortLabel: 'Form Absensi',
    keywords: ['form', 'absensi', 'kehadiran', 'peserta', 'online'],
  },
  {
    id: 3,
    title: 'Input Absensi & Dokumentasi Pelatihan Trainer',
    description:
      'Trainer mencatat kehadiran dan mengunggah dokumentasi sesi.',
    category: 'Absensi & Pelatihan',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLScW57s0uyGb5SGSKGq_RGnhjzvrSfFKuLpJzHUCvPkTdj-hCA/viewform',
    icon: 'clipboard-check',
    featured: false,
    quickLabel: 'Input Absensi & Dokumentasi',
    shortLabel: 'Input Trainer',
    keywords: ['input', 'absensi', 'dokumentasi', 'trainer', 'pelatihan'],
  },

  // --- Kategori: Laporan & Monitoring ---
  {
    id: 4,
    title: 'Retraining Report',
    description: 'Laporan karyawan yang menjalani pelatihan ulang.',
    category: 'Laporan & Monitoring',
    url: 'https://docs.google.com/spreadsheets/d/1krcV-IUi1eKxZxf6F1SQV7KucI3wE79JRFtLQPUC-2A/edit?gid=1094260002#gid=1094260002',
    icon: 'activity',
    featured: false,
    keywords: ['retraining', 'report', 'laporan', 'pelatihan', 'ulang'],
  },
  {
    id: 5,
    title: 'Coaching Pinalty',
    description: 'Catatan coaching terkait penalti karyawan.',
    category: 'Laporan & Monitoring',
    url: 'https://docs.google.com/spreadsheets/d/1Yury603hNYEKpSunDeFTnP1l7vn2Pq5blrJh9S0Fcf4/edit?gid=222616023#gid=222616023',
    icon: 'shield-alert',
    featured: false,
    keywords: ['coaching', 'pinalty', 'penalti', 'catatan', 'karyawan'],
  },
  {
    id: 6,
    title: 'Employee Report',
    description: 'Rekap laporan karyawan untuk monitoring cabang.',
    category: 'Laporan & Monitoring',
    url: 'https://docs.google.com/spreadsheets/d/16c3XXNzAkWhNGhIONsRefgHnKQyDv2IVvNlzIHzzMto/edit?gid=0#gid=0',
    icon: 'users',
    featured: true,
    quickOrder: 3,
    quickLabel: 'Employee Report',
    shortLabel: 'Employee Report',
    keywords: ['employee', 'report', 'rekap', 'karyawan', 'monitoring', 'cabang'],
  },
  {
    id: 10,
    title: 'Upload Form Assessment',
    description: 'Unggah formulir penilaian hasil pelatihan peserta.',
    category: 'Laporan & Monitoring',
    url: 'https://forms.gle/B4CBs9vvyK5XttRW7',
    icon: 'upload',
    featured: false,
    keywords: ['upload', 'unggah', 'form', 'assessment', 'asesmen', 'penilaian'],
  },

  // --- Kategori: Data & Dokumen ---
  {
    id: 9,
    title: 'Materi Training',
    description:
      'Akses materi presentasi, modul, dan bahan pelatihan trainer.',
    category: 'Data & Dokumen',
    // Folder Google Drive materi training.
    url: 'https://drive.google.com/drive/folders/1ZO3cOkgfxpIwcxVFppp0CcgOVXXEKS0i?usp=sharing',
    icon: 'book-open',
    featured: false,
    keywords: ['materi', 'modul', 'presentasi', 'bahan', 'pelatihan', 'training', 'drive'],
  },
  {
    id: 8,
    title: 'Dokumentasi Training',
    description: 'Arsip foto dan dokumen kegiatan pelatihan.',
    category: 'Data & Dokumen',
    url: 'https://drive.google.com/drive/folders/1MeKlwsjZBdIrlAuOJaI2bPv0UMVM8TEq',
    icon: 'images',
    featured: false,
    keywords: ['dokumentasi', 'arsip', 'foto', 'dokumen', 'pelatihan', 'training'],
  },
  {
    id: 11,
    title: 'Seragam Karyawan Baru',
    description: 'Pendataan kebutuhan seragam untuk karyawan baru.',
    category: 'Data & Dokumen',
    url: 'https://docs.google.com/spreadsheets/d/15F5HroymohiSRpglNa_LMXkSjWOS47gAqCej_rGBUbE/edit?gid=1295114852#gid=1295114852',
    icon: 'clipboard-list',
    featured: false,
    keywords: ['seragam', 'karyawan', 'baru', 'uniform', 'pendataan'],
  },
];
