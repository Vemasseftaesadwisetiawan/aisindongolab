# Gaya motion graphics — acuan & penerapan

## Referensi
1. **High-energy explainer** (pola showreel, repo `motion-graphics` / Barty-Bart)
   - Transisi adalah objek, bukan cut: bentuk menyapu dan membawa mata ke adegan berikutnya.
   - HUD ala viewfinder: sudut bidik di empat penjuru, `SCENE 04 / 13`, label kategori mono di kiri bawah, timecode + titik merah di kanan bawah (12–14 px @1080p, ±50% opasitas).
   - Tekstur: vignette radial + grain halus di seluruh frame.
   - Tipografi: grotesk berat untuk judul, mono untuk HUD; kata muncul lewat mask (bukan fade biasa); overshoot kecil saat mendarat.
   - Kinetic triplet: tiga kata/frasa pendek, ganti keras di beat-nya, masing-masing dengan latar sendiri.
   - Larangan: tampilan template stok, glow di semua elemen, lebih dari 3 warna per adegan, teks kecil tak terbaca.
2. **ADVIDS Research — "We Analyzed 100 UI Animation Videos" (12 Sep 2026)**
   - Real Screen: 63% video memakai layar produk sendiri (naik dari 37%) — rekaman asli menang atas mockup gambar.
   - Flat Build: 3D turun ke 13%; flat 2D jadi norma.
   - Line Beats: teks bergerak dipakai sebagai satu baris di antara layar produk, bukan seluruh video.
   - One Ground: hanya 18% mencampur terang-gelap; mayoritas memilih satu ground.
   - Split Runtime: pilih ujung yang jelas (pendek untuk feed, panjang untuk walkthrough).

## Penerapan di video ini (komposisi NgolabGetV3)
| Prinsip | Wujud konkret |
|---|---|
| One Ground | Seluruh video krem `#F3EADA`; tidak ada adegan gelap penuh |
| Flat Build | Bingkai ponsel/tablet/laptop datar, tanpa tilt 3D |
| Real Screen | `public/footage/*.mp4` diputar di dalam bingkai; tangkapan layar hanya cadangan |
| Line Beats | Judul masuk per kata dengan mask reveal (`MaskWords`) |
| HUD | `HUD` — sudut bidik, SCENE n/13, label mono, timecode global + titik merah |
| Transisi objek | `Wipe` — panel terakota menyapu 13 frame di awal tiap adegan |
| Tekstur | `Grain` — vignette radial + tile grain bergeser per frame (opasitas 0,045) |
| Kinetic triplet | Segmen masalah: Antre / Tertukar / Tanpa data, 6,6 detik tiap frasa |
| Warna | Ink `#171310`, terakota `#BF4E23`, safron `#DFA43A`, hijau `#20594A` |

## Catatan teknis render
- Grain dengan `mixBlendMode` dan pergantian berkas tiap 2 frame membuat render 4x lebih lambat (ETA 22 menit vs 13 menit). Versi final memakai satu tile dengan `backgroundPosition` bergeser.
- Renderer `angle` (GPU), sumber gambar 1920×1080, `--crf=18`.
