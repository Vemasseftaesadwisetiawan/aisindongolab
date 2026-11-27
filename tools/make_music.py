"""Musik latar orisinal (royalty-free, dibuat sendiri) untuk video Ngolab Get.
Pad ambient 4 akor + sub bass + pluck lembut, 180 detik, 44.1 kHz stereo.
Sintesis wavetable supaya cepat; tanpa sampel pihak ketiga.
"""
import array, math, wave

SR = 44100
DUR = 180.0
N = int(SR * DUR)

# --- wavetable ---
TB = 4096
SINE = array.array('d', [math.sin(2 * math.pi * i / TB) for i in range(TB)])
TRI = array.array('d', [2 / math.pi * math.asin(math.sin(2 * math.pi * i / TB)) for i in range(TB)])

def freq_step(f):
    return f * TB / SR

CHORDS = [
    (220.00, 261.63, 329.63),  # Am
    (174.61, 220.00, 261.63),  # F
    (261.63, 329.63, 392.00),  # C
    (196.00, 246.94, 293.66),  # G
]
CHORD_LEN = 8.0
BAR = 4.0

L = array.array('d', bytes(8 * N))
R = array.array('d', bytes(8 * N))

pad_amp = 0.42
sub_amp = 0.30
pluck_amp = 0.075

# fase per nada pad (3 nada x 2 kanal detune)
phases = [[0.0, 0.0] for _ in range(3)]
steps = [[0.0, 0.0] for _ in range(3)]

for i in range(N):
    t = i / SR
    ci = int(t // CHORD_LEN) % 4
    tl = t % CHORD_LEN
    chord = CHORDS[ci]

    # envelope akor: attack 1.6s, release 1.6s
    if tl < 1.6:
        env = 0.5 - 0.5 * math.cos(math.pi * tl / 1.6)
    elif tl > CHORD_LEN - 1.6:
        env = 0.5 - 0.5 * math.cos(math.pi * (CHORD_LEN - tl) / 1.6)
    else:
        env = 1.0

    l = 0.0
    r = 0.0
    for k, f in enumerate(chord):
        if i % 64 == 0 or phases[k][0] == 0.0:
            steps[k][0] = freq_step(f * 0.9985)
            steps[k][1] = freq_step(f * 1.0015)
        phases[k][0] = (phases[k][0] + steps[k][0]) % TB
        phases[k][1] = (phases[k][1] + steps[k][1]) % TB
        p0 = phases[k][0]
        p1 = phases[k][1]
        s0 = SINE[int(p0)] + 0.22 * SINE[int((p0 * 2) % TB)]
        s1 = SINE[int(p1)] + 0.22 * SINE[int((p1 * 2) % TB)]
        l += s0
        r += s1
    l *= pad_amp * env / 3.0
    r *= pad_amp * env / 3.0

    # sub bass: root satu oktaf di bawah, gelombang segitiga lembut
    fb = freq_step(chord[0] * 0.5)
    ph = (i * fb) % TB
    sub = TRI[int(ph)] * sub_amp * (0.75 + 0.25 * math.sin(2 * math.pi * t / 8.0))
    l += sub
    r += sub

    # pluck tiap 0.5 detik, nada bergantian dari akor
    step_i = int(t / 0.5)
    tstep = t - step_i * 0.5
    note = chord[step_i % 3] * (2.0 if step_i % 4 in (1, 3) else 1.0)
    penv = math.exp(-tstep * 7.0)
    pph = (i * freq_step(note)) % TB
    pk = SINE[int(pph)] * pluck_amp * penv
    pan = 0.5 + 0.35 * math.sin(2 * math.pi * step_i / 7.0)
    l += pk * (1.0 - pan)
    r += pk * pan

    L[i] = l
    R[i] = r

# normalisasi + fade global
peak = max(max(abs(v) for v in L[::997]), max(abs(v) for v in R[::997])) or 1.0
gain = 0.72 / peak
fade_in, fade_out = int(SR * 2.0), int(SR * 3.0)
for i in range(N):
    g = gain
    if i < fade_in:
        g *= i / fade_in
    if i > N - fade_out:
        g *= (N - i) / fade_out
    L[i] *= g
    R[i] *= g

out = wave.open('/Users/mac/Documents/AISINDO/video/public/audio/music.wav', 'wb')
out.setnchannels(2)
out.setsampwidth(2)
out.setframerate(SR)
buf = array.array('h', bytes(4 * N))
for i in range(N):
    buf[2 * i] = max(-32767, min(32767, int(L[i] * 32767)))
    buf[2 * i + 1] = max(-32767, min(32767, int(R[i] * 32767)))
out.writeframes(buf.tobytes())
out.close()
print("music.wav selesai:", N / SR, "detik")
