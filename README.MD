<div align="center">

# 🚗 PARKING MANAGEMENT SYSTEM — REDESIGN
### Tugas 1: Praktikum & Proyek Pemrograman Web Lanjut (Frontend Remake)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Alpine.js](https://img.shields.io/badge/Alpine.js-8BC0D0?style=for-the-badge&logo=alpinedotjs&logoColor=black)](https://alpinejs.dev/)
[![FontAwesome](https://img.shields.io/badge/FontAwesome_6-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)](https://fontawesome.com/)
[![SweetAlert2](https://img.shields.io/badge/SweetAlert2-8549BA?style=for-the-badge&logo=sweetalert2&logoColor=white)](https://sweetalert2.github.io/)
[![Vercel](https://img.shields.io/badge/Vercel_Deployment-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br>

**Enterprise-Grade UI/UX • Reactive Micro-Framework • Pure JSON Architecture • Cross-Window Shell Dispatch**

</div>

---

## 👨‍💻 Informasi Mahasiswa / Pengembang

| Atribut | Keterangan |
| :--- | :--- |
| **Nama Lengkap** | **Bintang Putra Adryan** |
| **NIM** | `2507411069` |
| **Jurusan** | D4 - Teknik Informatika |
| **Program Studi** | Teknik Informatika dan Komputer |
| **Kelas** | TI - 3A |
| **Mata Kuliah** | Pemrograman Web Lanjut |
| **Dosen Pengampu** | Ikbal Maulana |
| **Status Deployment** | 🚀 **Live on Vercel** |

---

## 📖 1. Tentang Proyek

Proyek ini merupakan hasil perancangan ulang (**Redesign & Frontend Remake**) sistem antarmuka web **Parking Management Dashboard** yang diadaptasi dari referensi gambar / *mockup* desain yang diberikan. Proyek ini dikembangkan secara komprehensif guna memenuhi Tugas Pertama mata kuliah **Pemrograman Web Lanjut**.

### 🎯 Fokus Utama Perancangan:
1. **Enterprise-Grade UI/UX**: Mentransformasikan tampilan statis menjadi antarmuka modern yang fungsional, responsif, dinamis, dan berstandar korporasi.
2. **RESTful-Ready JSON Architecture**: Memisahkan data mock ke dalam arsitektur berkas JSON modular di direktori `data/` sehingga memudahkan integrasi API backend di masa mendatang.
3. **Single-Shell Reactive Container**: Mengadopsi arsitektur *Single-Shell Application* berbasis Iframe dengan komunikasi data lintas-jendela (*cross-window message dispatching via `postMessage`*).
4. **Interaktivitas Penuh**: Menyediakan alur kerja lengkap (CRUD, penugasan staf lapangan, filter multi-cabang, pencarian real-time, paginasi dinamis, dan modal konfirmasi SweetAlert2).

---

## 🛠️ 2. Tech Stack & Alasan Pemilihan

| Teknologi | Peran | Alasan & Keunggulan |
| :--- | :--- | :--- |
| **HTML5** | *Structure* | Struktur semantik yang kokoh, aksesibel (*a11y*), dan ramah terhadap *browser rendering engine*. |
| **CSS3 & Bootstrap 5** | *Styling & Grid* | Flexbox & Grid responsif, dikombinasikan dengan **CSS Custom Properties** (CSS Variables) untuk token warna brand, elevasi shadow, dan spacing yang seragam. |
| **Alpine.js** | *Reactive Engine* | Micro-framework reaktif (*Two-way data binding, computed properties, dynamic loops*) dengan **Zero Build Overhead** (tanpa Webpack/Vite). |
| **FontAwesome 6** | *Vector Icons* | Menggantikan emoji informal dengan ikon vektor enterprise yang tajam, seragam, dan scalable. |
| **SweetAlert2** | *Interactive Dialog* | Menggantikan dialog native browser (`alert()` / `confirm()`) dengan kartu konfirmasi interaktif bertema modern sesuai status aksi. |
| **Vanilla Fetch API** | *Data Fetching* | Simulasi pemanggilan endpoint asynchronous dari berkas JSON terstruktur secara non-blocking. |

---

## ✨ 3. Fitur-Fitur Sistem

```
📦 Modul Aplikasi
 ├── 📊 Dashboard Overview
 ├── 📑 Kelompok Pelaporan (6 Modul)
 ├── 📍 Kelompok Pengaturan Lokasi (8 Modul)
 └── 🛡️ Kelompok Sistem Admin (4 Modul)
```

### A. Dashboard Overview
* **Stat Cards Real-time**: Monitoring metrik Kedatangan, PJP Lama, PJP Baru, dan Kendaraan Keluar.
* **Grafik Trafik 7 Hari**: Visualisasi volume pergerakan harian kendaraan masuk dan keluar.
* **Live Feed Activity Timeline**: Log aktivitas kendaraan pada gerbang masuk/keluar secara *real-time*.

### B. Kelompok Pelaporan (*Reporting*)
* **Laporan Member**: Rekapitulasi member aktif, expired, dan pengajuan baru dengan filter pencarian & ekspor data.
* **Laporan GasKir (*Gate Scanner*)**: Rekap log pemindaian barcode/QR pada gerbang masuk dan keluar.
* **Laporan Aplikasi**: Log transaksi digital mobile app, performa versi rilis, dan status crash rate.
* **Laporan Trafik & Pendapatan**: Rekapitulasi durasi parkir kendaraan serta ringkasan pendapatan harian & bulanan.
* **Pengaduan Pelanggan**: Sistem tiket keluhan fasilitas, pelayanan, dan keamanan per cabang lokasi.

### C. Kelompok Pengaturan Lokasi (*Location Management*)
* **GasKir Scanner**: Monitoring status gate barrier (Online, Offline, Maintenance) dan pemilihan mode scanner.
* **Manajemen Shift & Petugas**: Penjadwalan jam kerja shift dan fitur penugasan langsung nama-nama Operator Lapangan.
* **Skema Tarif**: Konfigurasi tarif progresif (jam pertama, jam berikutnya, batas maksimal) per jenis kendaraan.
* **Produk & Paket Parkir**: Katalog kartu langganan bulanan/tahunan dan paket parkir inap (Overnight).
* **Aktivasi Member**: Alur verifikasi pendaftaran member baru dengan aksi *Setujui* atau *Tolak*.
* **Pemutihan Kendaraan**: Manajemen pembebasan denda dan tunggakan kendaraan overstay > 24 jam.
* **Info Lokir**: Indikator persentase okupansi slot parkir yang terisi vs total kapasitas per lokasi.

### D. Kelompok Sistem Admin (*Administration & Security*)
* **Master Lokir**: Pengelolaan data master cabang lokasi parkir se-DKI Jakarta.
* **Pengguna Sistem**: Manajemen akun role Super Admin, Admin Lokir, Operator Lapangan, dan Kasir.
* **Resolution Center**: Pusat eskalasi tiket masalah teknis, operasional, dan komplain berprioritas tinggi.
* **Inventaris Hardware**: Monitoring status perangkat keras (Kamera CCTV, Barrier Gate, Printer, Scanner, LED Display).
* **Profil Pengguna**: Pengaturan akun, cover banner, ganti password, 2FA toggle, dan riwayat sesi login.

---

## 🏗️ 4. Struktur Folder & Direktori

```tree
d:/eksplor/TUGAS_PEMOGRAMANWEBLANJUT_1/
├── index.html                     # Shell Utama (Sidebar, Header, Dynamic Frame)
├── login.html                     # Halaman Autentikasi Pengguna
├── README.MD                      # Dokumentasi Proyek
│
├── data/                          # Arsitektur Dataset JSON Terstruktur
│   ├── admin-lokir.json           # Data master cabang lokir
│   ├── admin-pengguna.json        # Data master pengguna & hak akses
│   ├── aktivasi-member.json       # Data pengajuan verifikasi member
│   ├── dashboard.json             # Data statistik ringkasan & linimasa
│   ├── gaskir.json                # Data inventaris gate scanner
│   ├── hardware.json              # Data perangkat keras & IoT
│   ├── info-lokir.json            # Data kapasitas & okupansi slot
│   ├── laporan-aplikasi.json      # Data log transaksi mobile app
│   ├── laporan-gaskir.json        # Data log pemindaian barcode gate
│   ├── laporan-member.json        # Data rekapitulasi keanggotaan
│   ├── laporan-pendapatan.json    # Data laporan finansial & metode bayar
│   ├── laporan-trafik.json        # Data log keluar-masuk kendaraan
│   ├── pemutihan-kendaraan.json   # Data pengajuan pemutihan overstay
│   ├── pengaduan.json             # Data tiket aduan fasilitas & layanan
│   ├── pengaturan-pengguna.json   # Data staf operator per cabang
│   ├── produk.json                # Data katalog paket & tarif parkir
│   ├── resolution-center.json     # Data tiket eskalasi kendala teknis
│   ├── shift.json                 # Data jadwal shift & penugasan staf
│   └── tarif.json                 # Data skema nominal tarif per jam
│
└── pages/                         # Modul Tampilan Antarmuka
    ├── shared.css                 # Master Design System & CSS Variables
    ├── swal-helper.js             # Utility konfirmasi SweetAlert2
    ├── dashboard.html             # Halaman Dashboard Overview
    ├── laporan-trafik.html        # Halaman Laporan Trafik
    ├── laporan-pendapatan.html    # Halaman Laporan Pendapatan
    ├── laporan-member.html        # Halaman Laporan Member
    ├── laporan-gaskir.html        # Halaman Laporan GasKir
    ├── laporan-aplikasi.html      # Halaman Laporan Aplikasi
    ├── pengaduan.html             # Halaman Pengaduan
    ├── info-lokir.html            # Halaman Info & Okupansi Lokir
    ├── tarif.html                 # Halaman Skema Tarif
    ├── gaskir.html                # Halaman Kontrol Scanner Gate
    ├── shift.html                 # Halaman Shift & Operator Lapangan
    ├── produk.html                # Halaman Katalog Produk Parkir
    ├── pemutihan-kendaraan.html   # Halaman Pemutihan Kendaraan
    ├── aktivasi-member.html       # Halaman Aktivasi Member
    ├── pengaturan-pengguna.html   # Halaman Staf Pengguna
    ├── admin-lokir.html           # Halaman Master Lokir
    ├── admin-pengguna.html        # Halaman Master Admin Pengguna
    ├── resolution-center.html     # Halaman Resolution Center
    ├── hardware.html              # Halaman Inventaris Hardware
    ├── profil.html                # Halaman Profil & Keamanan Akun
    └── placeholder.html           # Halaman Fallback / Transition
```

---

## 🚀 5. Panduan Menjalankan Aplikasi

### Opsi 1: Menjalankan Secara Lokal (Local Development)
1. **Clone / Unduh Repository**:
   ```bash
   git clone <url-repository-anda>
   cd TUGAS_PEMOGRAMANWEBLANJUT_1
   ```
2. **Buka Menggunakan Local Server (Direkomendasikan)**:
   Karena aplikasi memuat berkas JSON melalui `fetch()`, gunakan local server seperti **Live Server** (VS Code extension) atau Python built-in server untuk menghindari pembatasan CORS lokal (`file://` protocol):
   ```bash
   # Menggunakan Python 3:
   python -m http.server 3000
   ```
3. Akses aplikasi melalui browser di `http://localhost:3000/login.html` atau `http://localhost:3000/index.html?auth=1`.

### Opsi 2: Live Deployment
Aplikasi telah di-deploy secara publik dan dapat langsung diuji coba pada tautan Vercel yang tersedia.

---

## 🧭 6. Alur & Petunjuk Penggunaan

1. **Autentikasi & Login**:
   * Buka `login.html`, masukkan kredensial yang sesuai untuk masuk ke dalam *dashboard shell*.
2. **Navigasi Sidebar**:
   * Pilih modul melalui sidebar di sisi kiri. Menu dikelompokkan secara rapi dan dapat di-*expand*/*collapse*.
3. **Filter Lokasi Global**:
   * Gunakan dropdown **Pilih Lokasi** pada header atas untuk menyaring data operasional per cabang (*Kemang, Senopati, Blok M, Menteng, Sudirman*, dll.).
4. **Operasi CRUD & SweetAlert2**:
   * Menambah/mengedit data memicu modal responsif.
   * Menyimpan atau menghapus data akan mengaktifkan konfirmasi dialog SweetAlert2 berstandar tema Soul Parking.
5. **Penugasan Operator pada Shift**:
   * Masuk ke menu **Shift**, klik tombol **+ Tambah Orang** untuk membuka modal penugasan operator lapangan pada shift yang bersangkutan.

---

## 🤖 7. Pernyataan Penggunaan Artificial Intelligence (AI Statement)

> [!NOTE]
> Dalam pengerjaan tugas proyek ini, pemanfaatan teknologi Artificial Intelligence (AI) dilakukan secara **etis, bertanggung jawab, dan terukur**:
>
> * **Eksplorasi & Akselerasi**: AI dimanfaatkan sebagai asisten brainstorming konsep, referensi boilerplate markup, dan percepatan pengetikan kode (*rapid prototyping*).
> * **Kontrol Penuh Pengembang**: Seluruh arsitektur sistem, rancangan visual UI/UX, hierarki basis data JSON, integrasi antar-komponen, dan pengujian fungsionalitas dirancang, ditinjau, dan divalidasi secara langsung oleh pengembang.

---

<div align="center">

**Soul Parking Management System — Redesign**  
Dibuat dengan ❤️ oleh **Bintang Putra Adryan** • 2026

</div>
