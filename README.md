# Ngolab Get — video AISINDO 2026

Video kompetisi AISINDO 2026 untuk **Ngolab Get: Transformasi Smart Order F&B berbasis Smart Tag**.
Dibangun dengan Remotion 4 (React → MP4), narasi voice-over ElevenLabs v4, musik sintesis sendiri.

- Durasi 3:00,00 · 1920×1080 · 30 fps · H.264 + AAC
- Struktur mengikuti storyboard panitia: 0:00 pembuka · 0:10 masalah · 0:30 produk · 0:50 demo · 2:40 hasil · 2:55 penutup

## Hasil

`deliverables/ngolab-get-aisindo-2026.mp4` — 1920×1080, 30 fps, 3:00,00, H.264 + AAC, 29 MB.

## Struktur

```
src/                 komposisi Remotion (VideoV3 = versi final)
  VideoV3.tsx        seluruh adegan: intro logo, masalah, produk, demo, hasil, penutup
  shots.json         daftar tangkapan layar yang tersedia
  footage.json       daftar rekaman yang tersedia
public/
  footage/           rekaman pengguna (ponsel, tablet, laptop)
  shots/             tangkapan layar kedua modul
  food/              foto menu dari katalog (latar berlapis)
  illus/             aset foto produk (ponsel di tangan)
  logos/             logo Ngolab, AISINDO, Telkom University
  grain/             tile grain untuk tekstur
  audio/             (dibuat ulang, tidak di-commit)
assets/voice/        VO sumber ElevenLabs
tools/
  make_music.py      sintesis musik latar 180 detik
  build_audio.sh     membangun ulang public/audio/mix.wav
  capture_admin.py   penangkap 8 layar modul pengelola
deliverables/        MP4 final siap unggah
STYLE.md             acuan gaya motion graphics + pemetaan prinsip
SHOTLIST.md          daftar rekaman yang dibutuhkan
```

## Menjalankan

```bash
npm install
bash tools/build_audio.sh          # membuat public/audio/mix.wav
npx remotion studio                # pratinjau
npx remotion render NgolabGetV3 out/ngolab-get-v3.mp4 --codec=h264 --crf=20
ffmpeg -i out/ngolab-get-v3.mp4 -t 179.96 -c:v copy -c:a aac -b:a 192k out/final.mp4
```

Renderer wajib `angle` (GPU). `swangle` membuat render 1080p 5400 frame butuh 83 menit, bukan 18.

## Catatan

- Rekaman asli dari WhatsApp beresolusi 464×832 / 832×464 dan lebih pendek dari slotnya, sehingga diulang (loop). Ganti dengan file asli di `public/footage/` lalu render ulang.
- Adegan tanpa rekaman memakai tangkapan layar (checkout, loyalitas, stok) atau kartu kinetik bertipe (POS, menu & resep, smart tag & peta, laporan).
- Narasi dan musik disusun agar VO jatuh tepat di batas segmen storyboard.
