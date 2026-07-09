# uas_nama_nim — Perancangan Web (TI2303)

Project React sederhana untuk menampilkan data berita olahraga dari
Fake News API (`https://fakenews.squirro.com/news/sport`), lengkap dengan
fitur pencarian, styling Tailwind CSS responsive, navbar, dan footer.

## Sebelum dikumpulkan

1. Rename folder project ini dari `uas_nama_nim` menjadi nama asli, contoh:
   `uas_budi_2203010123`.
2. Buka `src/App.jsx` lalu ganti judul/copy kalau perlu.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka browser ke alamat yang muncul di terminal (biasanya `http://localhost:5173`).

## Struktur project

```
src/
  components/
    Navbar.jsx      -> navigasi atas
    Footer.jsx       -> footer halaman
    SearchBar.jsx    -> input pencarian berita
    NewsCard.jsx      -> kartu untuk 1 berita
  App.jsx            -> fetch data + logic search + layout utama
  main.jsx           -> entry point React
  index.css          -> import Tailwind
```

## Catatan tentang data API

Kode di `App.jsx` sudah dibuat "fleksibel": ia mencoba beberapa nama field yang
umum dipakai (`title`/`headline`, `abstract`/`summary`/`body`, dll) karena
bentuk JSON persis dari API ini sebaiknya kamu cek sendiri langsung di
browser (buka `https://fakenews.squirro.com/news/sport` lalu lihat responsnya,
atau cek tab Network di DevTools setelah menjalankan `npm run dev`).

Kalau ternyata nama field di response berbeda dari yang dipakai di
`NewsCard.jsx` / `App.jsx`, tinggal sesuaikan saja nama key-nya — strukturnya
sudah siap, tinggal mapping field.

## Fitur yang sudah memenuhi soal UAS

- [x] Project React (Vite) dengan nama folder `uas_nama_nim`
- [x] Menampilkan data dari API `fakenews.squirro.com/news/sport`
- [x] Fitur search untuk menyaring data berita
- [x] Styling dengan Tailwind CSS, responsive (mobile, tablet, desktop)
- [x] Navbar dan Footer di halaman
