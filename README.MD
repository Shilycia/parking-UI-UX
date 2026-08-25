================================================================================
                    PARKING MANAGEMENT SYSTEM — REDESIGN
       Tugas 1: Praktikum & Proyek Pemrograman Web Lanjut (Frontend Remake)
================================================================================

[ INFORMASI MAHASISWA / PENGEMBANG ]
--------------------------------------------------------------------------------
Nama Lengkap      : Bintang Putra Adryan
NIM               : 2507411069
Program Studi     : Teknik Informatika dan Komputer
Jurusan           : D4 - Teknik Informatika
Kelas             : TI - 3A
Mata Kuliah       : Pemrograman Web Lanjut
Dosen Pengampu    : Ikbal Maulana
Status Deployment : LIVE ON AIR (Vercel)
Repository        : Private Git Repository


================================================================================
1. TENTANG PROYEK
================================================================================
Proyek ini merupakan hasil perancangan ulang (Redesign & Frontend Remake) sistem 
antarmuka web "Parking Management Dashboard" yang diadaptasi dari referensi 
gambar / mockup desain yang diberikan. Proyek ini dikembangkan secara komprehensif 
guna memenuhi Tugas Pertama mata kuliah Pemrograman Web Lanjut.

Fokus utama dari proyek redesign ini adalah:
1. Mentransformasikan tampilan statis menjadi antarmuka modern yang fungsional, 
   responsif, dinamis, dan berstandar enterprise (Enterprise-Grade UI/UX).
2. Memisahkan data mock ke dalam arsitektur berkas JSON terstruktur sehingga 
   memudahkan integrasi API (RESTful endpoint ready).
3. Menerapkan sistem Single-Shell Application berbasis Iframe responsif dengan 
   komunikasi data lintas-jendela (cross-window message dispatching).
4. Menyediakan fitur interaktif lengkap seperti CRUD data, penugasan staf, 
   pagination dinamis, filter multi-lokasi, dan konfirmasi aksi berbasis SweetAlert2.


================================================================================
2. TECH STACK & ALASAN PEMILIHAN TEKNOLOGI
================================================================================
1. HTML5 (Semantic Standard)
   - Alasan: Memberikan struktur semantik yang kokoh, mudah diakses (accessible), 
     dan ramah bagi mesin pencari serta parser browser modern.

2. CSS3 & Bootstrap 5 (Custom Design System & Utilities)
   - Alasan: Mempercepat penyusunan grid sistem responsif, fleksibilitas flexbox, 
     dan pemanfaatan CSS Custom Properties (CSS Variables) untuk tema warna, 
     spacing token, dan elevasi bayangan yang konsisten di seluruh modul.

3. Alpine.js (Reactive Frontend Micro-Framework)
   - Alasan: Menyediakan kemampuan reaktif (Two-way Data Binding, Computed Getters, 
     Conditional Rendering, dan State Management) yang sangat ringan tanpa 
     memerlukan build-step atau konfigurasi bundler yang kompleks (Zero Build Overhead).

4. FontAwesome 6 (Enterprise Vector Icons)
   - Alasan: Menggantikan seluruh elemen emoji informal menjadi ikon vektor 
     profesional yang seragam, scalable, dan memiliki semantik visual yang jelas.

5. SweetAlert2 (Interactive Modal & Action Confirmation Card)
   - Alasan: Menggantikan fungsi dialog bawaan browser yang kaku (`confirm()` / `alert()`) 
     menjadi kartu konfirmasi modern dengan animasi halus, aksen warna kontekstual 
     (danger, brand warning, success), dan ramah pengguna.

6. Asynchronous Fetch API & Pure JSON Data Architecture
   - Alasan: Menstimulasi pengambilan data asinkronus layaknya terhubung dengan 
     backend server sungguhan, mempermudah pemeliharaan data tanpa menyentuh kode HTML.


================================================================================
3. FITUR-FITUR SISTEM
================================================================================
A. DASHBOARD & OVERVIEW
   - Stat Cards Real-time: Kedatangan, PJP Lama, PJP Baru, dan Kendaraan Keluar.
   - Grafik Batang Interaktif: Volume trafik kendaraan selama 7 hari terakhir.
   - Live Activity Timeline: Rekam jejak aktivitas pintu masuk/keluar secara live.

B. KELOMPOK PELAPORAN (REPORTING)
   - Laporan Member: Pemantauan member bulanan/tahunan, status aktif/expired, 
     fitur pencarian, pagination, dan ekspor data.
   - Laporan GasKir (Gate Scanner): Rekap log pemindaian masuk/keluar kendaraan.
   - Laporan Aplikasi: Log transaksi dan aktivitas pengguna mobile app.
   - Laporan Trafik & Laporan Pendapatan: Analisis volume kendaraan dan arus kas.
   - Pengaduan & Keluhan: Manajemen penanganan tiket keluhan fasilitas dan layanan.

C. KELOMPOK PENGATURAN LOKASI (LOCATION MANAGEMENT)
   - GasKir (Gate Management): Kontrol scanner gate, toggle online/offline, edit mode.
   - Manajemen Shift & Operator Lapangan: Penjadwalan jam kerja shift serta fitur 
     penugasan spesifik nama-nama Operator Lapangan yang bertugas dengan badge tag 
     dan modal kelola petugas.
   - Skema Tarif Parkir: Konfigurasi tarif jam pertama, jam berikutnya, dan tarif maksimal.
   - Produk & Paket Parkir: Katalog paket langganan dan parkir inap (Grid Card Layout).
   - Aktivasi Member: Alur verifikasi pendaftaran member baru (Setujui / Tolak).
   - Pemutihan Kendaraan: Pembebasan denda/tunggakan kendaraan overstay.
   - Info Lokir: Ringkasan kapasitas, slot terisi, dan okupansi parkir per cabang.

D. KELOMPOK SISTEM ADMIN (ADMINISTRATION & SECURITY)
   - Master Lokir: Manajemen master cabang lokasi parkir DKI Jakarta.
   - Pengguna Sistem: Pengaturan akun operator, kasir, admin lokir, dan super admin.
   - Resolution Center: Pusat penanganan eskalasi tiket masalah teknis & operasional.
   - Inventaris Hardware: Monitoring perangkat CCTV, barrier gate, printer, dan LED display.
   - Profil Pengguna & Keamanan: Pusat kontrol akun (Cover Banner, Tab Info Pribadi, 
     Ubah Password dengan validasi, Switch 2FA, Riwayat Sesi Aktif, dan Hak Akses).

E. FITUR GLOBAL & INTERAKSI
   - Filter Lokasi Header: Mengubah tampilan data seluruh halaman sesuai cabang lokir terpilih.
   - Pagination Dinamis: Pembagian data per 5 baris, tombol navigasi, dan auto-reset filter.
   - SweetAlert2 Confirmation Card: Verifikasi konfirmasi sebelum data disimpan atau dihapus.


================================================================================
4. ALUR & TAHAPAN DALAM PEMBUATAN
================================================================================
1. Tahap 1: Analisis Desain & Dekonstruksi Mockup
   - Mengamati struktur visual pada gambar acuan.
   - Mengidentifikasi skema warna Parking sistem (Dark Slate #1e293b, Orange #f97316).
   - Menentukan pembagian menu menjadi 4 grup utama: Dashboard, Pelaporan, 
     Pengaturan Lokasi, dan Sistem Admin.

2. Tahap 2: Pembangunan Arsitektur Shell & Layout Sistem
   - Membuat shell utama (`index.html`) dengan sidebar navigasi multi-level dan 
     header topbar dinamis.
   - Mengatur perataan CSS edge-to-edge agar tidak ada ruang/gap putih yang tidak diinginkan.

3. Tahap 3: Penyusunan Desain Sistem Bersama (`pages/shared.css`)
   - Mendefinisikan variabel warna, radius sudut, bayangan elevasi, dan spacing.
   - Mengatur padding dan typography berstandar enterprise agar konten memiliki 
     breathing room yang lapang (16px - 32px).

4. Tahap 4: Pembuatan Modul Halaman & Dataset JSON
   - Membangun 18+ subhalaman dalam folder `pages/`.
   - Membuat berkas data JSON pada folder `data/` dengan data realistis multi-lokasi.

5. Tahap 5: Implementasi Logika Interaktif & Komunikasi Antar-Frame
   - Memasang Alpine.js untuk reactive data rendering, search filter, dan dynamic pagination.
   - Menghubungkan dropdown lokasi di shell utama dengan iframe melalui `window.postMessage`.
   - Menambahkan integrasi dialog SweetAlert2 (`swal-helper.js`) pada aksi simpan dan hapus.

6. Tahap 6: Pengujian, Validasi Sintaks, dan Deployment
   - Memastikan seluruh berkas HTML, CSS, JS, dan JSON bebas dari galat sintaks.
   - Men-deploy aplikasi ke platform Vercel agar dapat diakses publik secara live.


================================================================================
5. STRUKTUR FOLDER PROYEK
================================================================================
auth/
├── README.txt                     <- Dokumentasi lengkap proyek
├── index.html                     <- Shell utama aplikasi (Sidebar, Header, Iframe container)
├── login.html                     <- Halaman login autentikasi pengguna
├── data/                          <- Direktori berkas data JSON dinamis
│   ├── admin-lokir.json           <- Data master cabang lokir
│   ├── admin-pengguna.json        <- Data master pengguna sistem
│   ├── aktivasi-member.json       <- Data pengajuan aktivasi member
│   ├── dashboard.json             <- Data statistik overview & grafik
│   ├── gaskir.json                <- Data gate barrier scanner
│   ├── hardware.json              <- Data inventaris perangkat keras
│   ├── info-lokir.json            <- Data okupansi & kapasitas cabang
│   ├── laporan-aplikasi.json      <- Data log transaksi aplikasi mobile
│   ├── laporan-gaskir.json        <- Data log pemindaian gate
│   ├── laporan-member.json        <- Data rekapitulasi member
│   ├── laporan-pendapatan.json    <- Data laporan keuangan harian
│   ├── laporan-trafik.json        <- Data rekap keluar-masuk kendaraan
│   ├── pemutihan-kendaraan.json   <- Data pemutihan denda overstay
│   ├── pengaduan.json             <- Data tiket pengaduan pelanggan
│   ├── pengaturan-pengguna.json   <- Data staf per cabang lokir
│   ├── produk.json                <- Data katalog paket parkir
│   ├── resolution-center.json     <- Data tiket eskalasi masalah
│   ├── shift.json                 <- Data jadwal shift & operator lapangan
│   └── tarif.json                 <- Data skema tarif kendaraan
└── pages/                         <- Direktori modul antarmuka halaman
    ├── shared.css                 <- Master stylesheet & design tokens
    ├── swal-helper.js             <- Helper modul SweetAlert2 confirmation
    ├── dashboard.html             <- Modul Dashboard
    ├── laporan-member.html        <- Modul Laporan Member
    ├── laporan-gaskir.html        <- Modul Laporan GasKir
    ├── laporan-aplikasi.html      <- Modul Laporan Aplikasi
    ├── laporan-trafik.html        <- Modul Laporan Trafik
    ├── laporan-pendapatan.html    <- Modul Laporan Pendapatan
    ├── pengaduan.html             <- Modul Pengaduan
    ├── gaskir.html                <- Modul GasKir Scanner
    ├── shift.html                 <- Modul Shift & Petugas
    ├── tarif.html                 <- Modul Skema Tarif
    ├── produk.html                <- Modul Produk Parkir
    ├── pemutihan-kendaraan.html   <- Modul Pemutihan Kendaraan
    ├── aktivasi-member.html       <- Modul Aktivasi Member
    ├── info-lokir.html            <- Modul Info Lokir
    ├── admin-lokir.html           <- Modul Master Lokir
    ├── admin-pengguna.html        <- Modul Pengguna Admin
    ├── pengaturan-pengguna.html   <- Modul Pengguna Lokir
    ├── resolution-center.html     <- Modul Resolution Center
    ├── hardware.html              <- Modul Hardware
    ├── profil.html                <- Modul Profil Pengguna
    └── placeholder.html           <- Modul Halaman Transisi


================================================================================
6. PANDUAN PENGGUNAAN APLIKASI
================================================================================
1. Membuka Aplikasi:
   - Buka berkas `index.html` langsung melalui browser atau akses URL live di Vercel.
2. Navigasi Antarmuka:
   - Gunakan sidebar di sebelah kiri untuk berpindah menu antarmuka. Menu grup dapat 
     di-expand atau di-collapse dengan mengklik judul grup.
3. Filter Lokasi Cabang:
   - Pilih nama lokasi (contoh: "Lokir Kemang", "Lokir Senopati", dll.) pada dropdown 
     di header atas untuk menyaring data seluruh tabel secara langsung.
4. Menambah / Mengubah Data:
   - Klik tombol aksi utama (misal: "Tambah Lokir", "Tambah Shift", "Tambah Pengguna").
   - Isi formulir yang muncul pada modal dialog.
   - Pada saat menyimpan perubahan, sistem SweetAlert2 akan memunculkan kartu 
     konfirmasi verifikasi sebelum data disimpan.
5. Menghapus Data:
   - Klik ikon tempat sampah pada baris tabel yang ingin dihapus.
   - SweetAlert2 akan memunculkan dialog konfirmasi bahaya (merah) untuk mencegah 
     penghapusan yang tidak disengaja.
6. Penugasan Operator pada Menu Shift:
   - Buka menu "Shift", lihat tag operator yang bertugas pada setiap shift.
   - Klik tombol "+ Tambah Orang" untuk membuka modal khusus penugasan operator.
7. Mengelola Profil Akun:
   - Klik avatar profil di sudut kanan atas atau navigasi ke "Profil Saya" untuk 
     mengatur informasi akun, ganti password, atau memeriksa riwayat sesi aktif.


================================================================================
7. BATASAN DALAM PENGGUNAAN ARTIFICIAL INTELLIGENCE (AI STATEMENT)
================================================================================
Dalam pengerjaan proyek ini, penggunaan Artificial Intelligence (AI) dibatasi 
secara etis dan bertanggung jawab dengan ketentuan sebagai berikut:

- FUNGSI UTAMA AI:
  AI digunakan semata-mata sebagai sarana pembantu brainstorming ide/konsep, 
  referensi struktur boilerplate, dan akselerasi proses pengetikan kode (coding 
  acceleration) guna memotong waktu pengerjaan berulang yang memakan banyak waktu 
  (rapid prototyping).

- KONTROL & VALIDASI PENUH OLEH PENGEMBANG:
  Seluruh arsitektur sistem, pemilihan dependensi teknologi, perancangan antarmuka, 
  alur logika bisnis, integrasi antarmodul, serta pengujian fungsionalitas tetap 
  dipandu, ditinjau, divalidasi, dan disempurnakan secara manual oleh mahasiswa/
  pengembang proyek ini.


================================================================================
8. INFORMASI DEPLOYMENT & REPOSITORY
================================================================================
- Platform Hosting : Vercel (Production Live Deployment)
- URL Deployment   : [URL Vercel Anda, contoh: https://soul-parking-redesign.vercel.app]
- Repository Git   : Private Repository (GitHub)
- Status Akses     : On Air & Siap Ditinjau

================================================================================
                                 TERIMA KASIH
================================================================================
