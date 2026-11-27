#!/usr/bin/env bash
# Membangun ulang public/audio/mix.wav (3:00,00) dari VO + musik sintetis.
# Jalankan dari root proyek: bash tools/build_audio.sh
set -euo pipefail

FF="${FF:-ffmpeg}"
VO="assets/voice/vo-reyy-v4.mp3"
OUT="public/audio"
mkdir -p "$OUT"

# 1. VO dinormalkan
"$FF" -y -v error -i "$VO" \
  -af "highpass=f=70,acompressor=threshold=-18dB:ratio=2:attack=8:release=180,loudnorm=I=-16:TP=-1.5:LRA=11" \
  -ar 44100 -ac 2 "$OUT/vo_full.wav"

# 2. Potong di jeda alami. PENTING: -ss/-t sebagai opsi INPUT.
cut() { # nama mulai durasi
  local d; d=$(python3 -c "print(round($3,3))")
  "$FF" -y -v error -ss "$2" -t "$d" -i "$OUT/vo_full.wav" \
    -af "afade=t=in:st=0:d=0.02,afade=t=out:st=$(python3 -c "print(round(max(0,$d-0.03),3))"):d=0.03" \
    "$OUT/$1.wav"
}
cut vo_b1   0      6.94
cut vo_b2   6.94   15.82
cut vo_b3   22.76  19.63
cut vo_demo 42.39  89.75
cut vo_b10  132.14 5.99
cut vo_b11  138.13 13.80
cut vo_b12  151.93 5.46

# 3. Musik latar (sintesis sendiri, bebas royalti)
python3 tools/make_music.py

# 4. Campur: VO ditempatkan di timecode, musik di-ducking sidechain
"$FF" -y -v error \
 -i "$OUT/vo_b1.wav" -i "$OUT/vo_b2.wav" -i "$OUT/vo_b3.wav" -i "$OUT/vo_demo.wav" \
 -i "$OUT/vo_b10.wav" -i "$OUT/vo_b11.wav" -i "$OUT/vo_b12.wav" -i "$OUT/music.wav" \
 -filter_complex "\
[0:a]adelay=1000|1000[a0];\
[1:a]adelay=10000|10000[a1];\
[2:a]adelay=30000|30000[a2];\
[3:a]adelay=50000|50000[a3];\
[4:a]adelay=145000|145000[a4];\
[5:a]adelay=160000|160000[a5];\
[6:a]adelay=174300|174300[a6];\
[a0][a1][a2][a3][a4][a5][a6]amix=inputs=7:normalize=0,apad=whole_dur=180,atrim=0:180,asplit=2[vo][key];\
[7:a]volume=0.34[mus];\
[mus][key]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=500:makeup=1[ducked];\
[vo][ducked]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95,loudnorm=I=-16:TP=-1.5:LRA=11" \
 -ar 44100 -ac 2 "$OUT/mix.wav"

echo "selesai: $OUT/mix.wav"
