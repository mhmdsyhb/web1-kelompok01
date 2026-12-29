# Proposal: HIMA Lentera Kode
Tema 1, himpunan mahasiswa.
## Pengguna sasaran
Mahasiswa: melihat profil dan kegiatan, lalu mendaftar. Pengurus: memantau dan mengelola data anggota.
## Peta situs
Website: index, tentang, galeri, kontak. Footer menuju admin. Admin: index, data, laporan, pengaturan, dengan tautan kembali ke website.
## Wireframe
Beranda, lebar lalu ponsel:
```
[Merek]      [Beranda Tentang Galeri Kontak]    [Merek] [Menu]
[Judul, ajakan, gambar]                         [Judul, ajakan]
[Program kerja: 3 kartu]                        [Gambar]
[Testimoni] [Footer + Admin]                    [Kartu 1 kolom] [Footer]
```
Data, lebar lalu ponsel:
```
[Navbar]                                        [Menu] [Merek]
[Sidebar] [Cari] [Status] [Tambah]              [Cari] [Status] [Tambah]
          [Tabel anggota + Hapus]               [Tabel geser menyamping]
```
## Palet dan font
#14532d, #f59e0b, #f7faf5, #17211b. Font system-ui.
## Peran
| Peran | Nama | NPM | Website | Dashboard | JavaScript |
|---|---|---|---|---|---|
| A | Muhammad Syihabuddin | 2510010125 | Beranda | Ringkasan | Menu ponsel |
| B | Suci Salwa Amalia | 2510010429 | Tentang | Laporan | Rekap dan urutan |
| C | Aura Azahra | 2510010148 | Kontak | Data anggota | Validasi, cari, modal |
| D | Muhammad Haris Noval | 2510010367 | Galeri | Pengaturan | Filter galeri, nama admin |
A: Ketua dan Integrator. B: Website Statis. C: Dashboard Data. D: Penguji dan Dokumentasi.
## Struktur data
nama, divisi, status (Aktif, Menunggu, Alumni).
