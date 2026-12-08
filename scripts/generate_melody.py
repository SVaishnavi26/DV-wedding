import math
import os
import random
import struct
import wave

SAMPLE_RATE = 22050
DURATION = 36.0
OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "wedding-melody.wav")


def bansuri_voice(t, freq, note_t, dur, prev_freq=None):
    """Warm, soulful Indian bamboo flute (Bansuri) with legato glide & soft breath."""
    if note_t < 0 or note_t > dur:
        return 0.0

    glide_dur = min(0.09, dur * 0.25)
    if prev_freq and note_t < glide_dur:
        alpha = 0.5 - 0.5 * math.cos(math.pi * (note_t / glide_dur))
        base_f = prev_freq + (freq - prev_freq) * alpha
    else:
        base_f = freq

    vib_amt = min(1.0, max(0.0, (note_t - 0.16) / 0.28))
    inst_f = base_f * (1.0 + vib_amt * 0.0065 * math.sin(2 * math.pi * 5.1 * t))

    attack = min(1.0, note_t / 0.12)
    release = min(1.0, (dur - note_t) / 0.22)
    env = math.sin(attack * math.pi / 2) * math.sin(release * math.pi / 2)

    p = 2 * math.pi * inst_f * note_t
    tone = (
        0.74 * math.sin(p)
        + 0.19 * math.sin(2 * p + 0.2)
        + 0.05 * math.sin(3 * p)
        + 0.02 * math.sin(4 * p)
    )
    breath = (random.random() * 2 - 1) * 0.015 * math.exp(-note_t * 3.5)
    return env * (tone + breath)


def santoor_pluck(freq, note_t, dur=2.2):
    """Delicate Indian Santoor / Veena plucked string shimmer."""
    if note_t < 0 or note_t > dur:
        return 0.0
    attack = min(1.0, note_t / 0.008)
    decay = math.exp(-note_t * 2.4)
    p = 2 * math.pi * freq * note_t
    val = (
        0.60 * math.sin(p)
        + 0.28 * math.sin(2 * p) * math.exp(-note_t * 1.4)
        + 0.12 * math.sin(3 * p) * math.exp(-note_t * 2.8)
    )
    return attack * decay * val


def warm_pad(t, base_sa):
    """Soft, lush Tanpura + Strings harmonic drone bed."""
    pa = base_sa * 1.5
    sa_low = base_sa * 0.5
    ga = base_sa * 5 / 4
    lfo1 = 0.80 + 0.20 * math.sin(2 * math.pi * 0.14 * t)
    lfo2 = 0.80 + 0.20 * math.sin(2 * math.pi * 0.09 * t + 1.1)

    return 0.16 * (
        0.38 * lfo1 * math.sin(2 * math.pi * sa_low * t)
        + 0.30 * lfo1 * math.sin(2 * math.pi * base_sa * t)
        + 0.20 * lfo2 * math.sin(2 * math.pi * pa * t)
        + 0.12 * lfo2 * math.sin(2 * math.pi * ga * t)
    )


def main():
    random.seed(42)
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)

    sa = 293.66
    n = {
        "P0": sa * 3 / 4,
        "D0": sa * 5 / 6,
        "N0": sa * 15 / 16,
        "S": sa,
        "R": sa * 9 / 8,
        "G": sa * 5 / 4,
        "P": sa * 3 / 2,
        "D": sa * 5 / 3,
        "N": sa * 15 / 8,
        "S2": sa * 2,
        "R2": sa * 9 / 4,
        "G2": sa * 5 / 2,
    }

    melody = [
        ("S", 0.3, 0.9), ("R", 1.2, 0.6), ("G", 1.8, 1.4), ("P", 3.2, 0.9),
        ("G", 4.1, 0.7), ("R", 4.8, 0.8), ("G", 5.6, 1.2), ("S", 6.8, 1.6),

        ("G", 8.7, 0.8), ("P", 9.5, 0.8), ("D", 10.3, 1.0), ("S2", 11.3, 1.6),
        ("N", 12.9, 0.7), ("D", 13.6, 0.8), ("P", 14.4, 1.2), ("G", 15.6, 1.6),

        ("P", 17.6, 0.7), ("D", 18.3, 0.7), ("S2", 19.0, 1.0), ("R2", 20.0, 1.0),
        ("G2", 21.0, 1.3), ("R2", 22.3, 0.8), ("S2", 23.1, 1.1), ("D", 24.2, 0.9), ("P", 25.1, 1.5),

        ("G", 27.0, 0.9), ("P", 27.9, 0.9), ("D", 28.8, 0.8), ("P", 29.6, 0.9),
        ("G", 30.5, 0.9), ("R", 31.4, 1.0), ("S", 32.4, 1.7), ("D0", 34.1, 0.7), ("S", 34.8, 1.0),
    ]

    chords = [
        ["S", "G", "P"],
        ["S", "P", "S2"],
        ["G", "P", "D"],
        ["R", "P", "S2"],
    ]
    plucks = []
    t_cur = 0.3
    chord_idx = 0
    while t_cur < DURATION - 1.5:
        chord = chords[chord_idx % len(chords)]
        for step, k in enumerate(chord):
            plucks.append((n[k] * 0.5, t_cur + step * 0.45))
        t_cur += 1.5
        chord_idx += 1

    total = int(SAMPLE_RATE * DURATION)
    buf = [0.0] * total

    for i in range(total):
        t = i / SAMPLE_RATE
        buf[i] = warm_pad(t, sa)

    for key_idx, (key, start, dur) in enumerate(melody):
        prev_f = n[melody[key_idx - 1][0]] if key_idx > 0 else None
        s_idx = max(0, int(start * SAMPLE_RATE))
        e_idx = min(total, int((start + dur) * SAMPLE_RATE))
        f = n[key]
        for i in range(s_idx, e_idx):
            t = i / SAMPLE_RATE
            buf[i] += 0.46 * bansuri_voice(t, f, t - start, dur, prev_f)

    for freq, start in plucks:
        s_idx = max(0, int(start * SAMPLE_RATE))
        e_idx = min(total, int((start + 2.0) * SAMPLE_RATE))
        for i in range(s_idx, e_idx):
            t = i / SAMPLE_RATE
            buf[i] += 0.16 * santoor_pluck(freq, t - start, 2.0)

    d1 = int(0.19 * SAMPLE_RATE)
    d2 = int(0.37 * SAMPLE_RATE)
    for i in range(d2, total):
        buf[i] += 0.20 * buf[i - d1] + 0.12 * buf[i - d2]

    fade = int(0.35 * SAMPLE_RATE)
    for i in range(fade):
        w = i / fade
        buf[i] *= w
        buf[total - 1 - i] *= w

    peak = max(abs(x) for x in buf) or 1.0
    scale = 0.78 / peak

    with wave.open(OUT_PATH, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for x in buf:
            v = max(-32767, min(32767, int(x * scale * 32767)))
            frames.extend(struct.pack("<h", v))
        wf.writeframes(frames)

    print(f"Generated melodious track: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes)")


if __name__ == "__main__":
    main()
