# Bimbel Cerdas - Website Pendaftaran Bimbingan Belajar

## Identitas
- Nama: Fran Stevan Tampubolon
- NIM: 241091700545
- Nomor absensi: 8
- Tema: Website Pendaftaran Bimbingan Belajar

## Deskripsi dan Tujuan
Website untuk menampilkan program belajar, mata pelajaran, jadwal, mentor, dan biaya, serta menerima pendaftaran peserta secara online (simulasi). Tujuannya memudahkan siswa dan orang tua memilih program dan mendaftar.

## Fitur Utama
- Halaman informasi dengan navigasi responsif
- Data program dimuat dari JSON dengan AJAX
- Pencarian program dan detail buka/tutup
- Formulir pendaftaran dengan validasi dan cek pendaftaran ganda
- Tabel peserta: tambah dan hapus data, tersimpan di localStorage

## Teknologi
HTML, CSS, JavaScript, jQuery 3.7.1 (CDN), AJAX, JSON

## Struktur Folder
    bimbel-cerdas/
    ├── index.html
    ├── css/style.css
    ├── js/script.js
    ├── data/programs.json
    ├── images/belajar.svg
    ├── screenshots/
    └── README.md

## Cara Menjalankan
1. Clone atau unduh repository.
2. Buka folder di VS Code, pasang ekstensi Live Server.
3. Klik kanan `index.html` lalu pilih **Open with Live Server**.

AJAX tidak berjalan jika `index.html` dibuka dengan klik ganda (`file://`). Koneksi internet diperlukan untuk jQuery CDN.

## Tautan
- Website: https://franstevan30-ctrl.github.io/bimbel-cerdas/
- Video tutorial: https://youtu.be/3OEc2sPoofc?is=_3aEIsLLk-cWeJEX

## Screenshot
Simpan gambar dengan nama berikut di folder `screenshots/`.

![Tampilan komputer](screenshots/desktop.png)
![Formulir dan daftar peserta](screenshots/formulir.png)
![Tampilan smartphone](screenshots/mobile.png)
