# A Little Something for Anggunly

Website personal sederhana, dibuat dengan HTML5 + CSS3 + Vanilla JS murni
(tanpa framework, tanpa backend, tanpa database).

## Struktur folder

```
anggunly-special/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── photos-will-be-added-later.txt
│   ├── music/
│   └── icons/
└── README.md
```

## Cara menjalankan di lokal

Buka `index.html` langsung di browser, atau jalankan local server
(disarankan, supaya path relatif pasti bekerja):

```bash
cd anggunly-special
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Cara verifikasi

- [ ] Buka halaman, klik tombol "Open Your Little Surprise" → halaman utama muncul dengan transisi halus.
- [ ] Scroll ke tiap section (About You, Moments, Special, Little Moments, A Note, Surprise) → konten muncul fade-in satu per satu.
- [ ] Klik salah satu polaroid di galeri → lightbox terbuka, bisa ditutup dengan tombol X, klik di luar foto, atau tombol Esc.
- [ ] Klik salah satu kartu di "What Makes You Special" → teksnya berganti jadi pesan apresiasi.
- [ ] Klik amplop di "A Little Note for You" → surat muncul dengan animasi flap amplop terbuka.
- [ ] Klik tombol "Press for a surprise" → confetti hati jatuh + pesan manis muncul (acak tiap klik).
- [ ] Klik tombol musik di bagian bawah → sebelum ada file musik di `assets/music/`, tombol memberi tahu bahwa musik belum tersedia (tidak error).
- [ ] Buka di layar HP (atau resize browser ke lebar sempit) → tidak ada scroll horizontal, menu berubah jadi hamburger, semua tombol mudah ditekan.
- [ ] Buka console browser (F12) → pastikan tidak ada error merah.

## Menambahkan foto asli

1. Simpan foto ke `assets/images/`, misal `photo-01.jpg`, `photo-02.jpg`, dst.
2. Buka `js/script.js`, cari array `galleryPhotos` di bagian paling atas.
3. Ganti `src: null` dengan `src: "assets/images/photo-01.jpg"` sesuai urutan foto yang diinginkan, dan sesuaikan `caption`.

## Menambahkan musik latar

1. Simpan file musik (format mp3) ke `assets/music/`, misal `song.mp3`.
2. Buka `index.html`, cari tag `<audio id="bgMusic" ...>`.
3. Tambahkan baris:
   ```html
   <source src="assets/music/song.mp3" type="audio/mpeg">
   ```
   Musik tidak akan autoplay — pengunjung harus menekan tombol "Play a little music" sendiri.

## Mengedit timeline "Little Moments"

Buka `js/script.js`, cari array `timelineEvents`, lalu edit `date` dan `text`
sesuai kenangan yang sebenarnya.

## Deploy ke Vercel

1. Push folder ini ke sebuah repo GitHub (atau upload langsung lewat Vercel CLI).
2. Di dashboard Vercel, pilih "Add New Project" → import repo tersebut.
3. Framework preset: pilih **Other** (karena ini static HTML biasa, tidak perlu build step).
4. Deploy — selesai, website langsung live.

Atau lewat CLI:
```bash
npm i -g vercel
cd anggunly-special
vercel
```

## Catatan perbaikan (sudah diverifikasi dengan render langsung)

Dua bug sempat ditemukan saat pengecekan visual dan sudah diperbaiki:
- Lightbox (preview foto besar) sempat ikut muncul menutupi seluruh halaman padahal belum diklik, karena ada aturan CSS yang mengabaikan atribut `hidden`. Sudah diperbaiki.
- Galeri foto sempat tidak muncul sama sekali karena animasi fade-in-saat-scroll diterapkan ke seluruh kontainer galeri yang sangat panjang (71 foto), sehingga observer-nya tidak pernah terpicu. Sudah diperbaiki dengan memindahkan animasi itu ke tiap foto/section-nya saja, bukan ke kontainer besarnya.

Setelah perbaikan ini, sudah dicek langsung (render headless + screenshot) bahwa: galeri menampilkan foto dengan benar, lightbox hanya muncul saat foto diklik, surat/amplop berfungsi, dan tombol musik jujur memberi tahu kalau belum ada file lagu.

## Status pengerjaan

- [x] Tahap 1: Struktur project & desain keseluruhan
- [x] Tahap 2: Seluruh section diimplementasikan (placeholder konten/foto)
- [x] Tahap 3: Animasi & interaksi (floating hearts, fade-in scroll, lightbox, flip card, amplop, confetti, toggle musik)
- [x] Tahap 4: Responsive mobile-first (perlu diverifikasi langsung di perangkat/browser kamu — lihat checklist verifikasi di atas)
- [ ] Tahap 5: Deploy ke Vercel (dilakukan oleh kamu, lihat panduan di atas)
- [x] Tahap 6: Semua foto yang dikirim sudah dipasang di galeri (71 foto unik, duplikat otomatis dihapus, disimpan sebagai `assets/images/photo-01.jpg` sampai `photo-71.jpg`). Caption masih generik (misal "a little moment worth keeping") karena tidak ada cerita spesifik per foto yang diberikan — edit langsung di `js/script.js` pada array `galleryPhotos` kalau mau diganti jadi caption yang lebih personal.
