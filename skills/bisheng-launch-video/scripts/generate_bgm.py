#!/usr/bin/env python3
"""
BISHENG Launch Video — 5-Act Progressive Tech BGM + Frame-Synced SFX Generator
Usage:
  python3 generate_bgm.py --frames 2992 --out public/audio/bgm_out.wav \
      --whooshes "117,223,423,1045,1459,1614,2531,2671,2860" \
      --type-start 2874 --click-frame 2934
"""
import argparse
import os
import wave
import numpy as np

SR = 44100


def generate_track(total_frames, fps, out_wav, whoosh_frames, type_start_frame, click_frame, bpm=126.0):
    dur = total_frames / float(fps)
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    beat = 60.0 / bpm
    bar = beat * 4
    rng = np.random.default_rng(101)

    l = np.zeros(n, dtype=np.float64)
    r = np.zeros(n, dtype=np.float64)

    # 3 distinct harmonic palettes across the 5 narrative acts
    prog_a = [
        ([261.63, 329.63, 392.00, 493.88, 587.33], 65.41),
        ([220.00, 261.63, 329.63, 392.00, 493.88], 55.00),
        ([174.61, 220.00, 261.63, 329.63, 392.00], 43.65),
        ([196.00, 246.94, 293.66, 329.63, 392.00], 49.00),
    ]
    prog_b = [
        ([293.66, 369.99, 440.00, 554.37], 73.42),
        ([246.94, 293.66, 369.99, 440.00], 61.74),
        ([196.00, 246.94, 293.66, 369.99], 49.00),
        ([220.00, 277.18, 329.63, 493.88], 55.00),
    ]
    prog_c = [
        ([164.81, 196.00, 246.94, 293.66], 41.20),
        ([261.63, 329.63, 392.00, 493.88], 65.41),
        ([220.00, 261.63, 329.63, 392.00], 55.00),
        ([246.94, 293.66, 369.99, 440.00], 61.74),
    ]

    # Proportional act boundaries (automatically adapt to any 60-120s video)
    outro_t = max(dur - 4.8, dur * 0.94)
    def get_sec(t0):
        if t0 < dur * 0.11:
            return "intro", prog_a
        if t0 < dur * 0.39:
            return "act1", prog_a
        if t0 < dur * 0.66:
            return "act2", prog_b
        if t0 < dur * 0.84:
            return "gov", prog_c
        if t0 < outro_t:
            return "finale", prog_b
        return "outro", prog_b

    beat_phase = (t % beat) / beat
    sc = 0.62 + 0.38 * np.clip(beat_phase * 2.4, 0, 1)

    for bi in range(int(dur / bar) + 1):
        t0 = bi * bar
        s0, s1 = int(t0 * SR), min(n, int((bi + 1) * bar * SR))
        if s0 >= n:
            break
        sec, prog = get_sec(t0)
        notes, root = prog[bi % 4]
        st = t[s0:s1]
        pad_gain = 0.038 if sec == "intro" else (0.052 if sec in ("act2", "finale") else 0.044)
        pl, pr = np.zeros(s1 - s0), np.zeros(s1 - s0)
        for idx, f in enumerate(notes):
            pl += pad_gain * np.sin(2 * np.pi * f * st + idx * 0.5)
            pr += pad_gain * np.sin(2 * np.pi * (f * 1.003) * st + idx * 0.8)
        if sec != "outro":
            bass = (0.14 if sec != "gov" else 0.11) * np.sin(2 * np.pi * root * st)
            l[s0:s1] += (pl + bass) * sc[s0:s1]
            r[s0:s1] += (pr + bass) * sc[s0:s1]
        else:
            env = np.exp(-(st - t0) * 0.7)
            l[s0:s1] += pl * env * 1.1
            r[s0:s1] += pr * env * 1.1

    step = beat / 2.0
    pat_map = {
        "intro": [0, 2, -1, 1, 0, -1, 2, 3],
        "act1": [0, 2, 3, 1, 2, 3, 2, 1],
        "act2": [0, 3, 2, 3, 1, 2, 3, 2],
        "gov": [0, -1, 2, -1, 1, -1, 3, -1],
        "finale": [0, 1, 2, 3, 2, 3, 1, 3],
        "outro": [-1] * 8,
    }
    for i in range(int(dur / step)):
        t0 = i * step
        sec, prog = get_sec(t0)
        idx = pat_map[sec][i % 8]
        if idx < 0:
            continue
        s0 = int(t0 * SR)
        plen = min(int(0.22 * SR), n - s0)
        if plen <= 0:
            break
        pt = np.linspace(0, plen / SR, plen, endpoint=False)
        notes, _ = prog[int(t0 / bar) % 4]
        freq = notes[idx % len(notes)] * (2.0 if sec in ("act2", "finale") else 1.0)
        env = np.exp(-pt * 15.0) * (1 - np.exp(-pt * 250.0))
        sig = 0.075 * env * (np.sin(2 * np.pi * freq * pt) + 0.22 * np.sin(4 * np.pi * freq * pt))
        pan = 0.5 + 0.3 * np.sin(i * 0.8)
        l[s0:s0 + plen] += sig * (1 - pan * 0.45)
        r[s0:s0 + plen] += sig * (0.55 + pan * 0.45)

    for b in range(int(dur / beat)):
        t0 = b * beat
        sec, _ = get_sec(t0)
        if sec == "outro":
            break
        s0 = int(t0 * SR)
        if not (sec == "gov" and (b % 2 == 1)):
            klen = min(int(0.14 * SR), n - s0)
            kt = np.linspace(0, klen / SR, klen, endpoint=False)
            freq = 46.0 + 115.0 * np.exp(-kt * 44.0)
            kick = (0.16 if sec == "intro" else 0.24) * np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-kt * 25.0)
            l[s0:s0 + klen] += kick
            r[s0:s0 + klen] += kick
        if sec in ("act1", "act2", "finale") and (b % 2 == 1):
            clen = min(int(0.09 * SR), n - s0)
            ct = np.linspace(0, clen / SR, clen, endpoint=False)
            clap = 0.065 * rng.standard_normal(clen) * np.exp(-ct * 42.0)
            l[s0:s0 + clen] += clap
            r[s0:s0 + clen] += clap
        if sec in ("act1", "act2", "finale"):
            h0 = int((t0 + beat * 0.5) * SR)
            hlen = min(int(0.04 * SR), n - h0)
            if hlen > 0:
                ht = np.linspace(0, hlen / SR, hlen, endpoint=False)
                ns = rng.standard_normal(hlen)
                hat = 0.028 * (ns - np.roll(ns, 1)) * np.exp(-ht * 90.0)
                l[h0:h0 + hlen] += hat * 0.85
                r[h0:h0 + hlen] += hat * 1.15

    # Subtle stereo echo on musical bed before SFX
    d = int(beat * 0.75 * SR)
    ol, or_ = l.copy(), r.copy()
    if d < n:
        ol[d:] += r[:-d] * 0.22
        or_[d:] += l[:-d] * 0.22
    l, r = ol, or_

    # Frame-synced airy whooshes
    for wf in whoosh_frames:
        wt = wf / float(fps)
        s0 = max(0, int((wt - 0.12) * SR))
        w_len = min(int(0.24 * SR), n - s0)
        if w_len <= 0:
            continue
        env = np.sin(np.pi * np.linspace(0, 1, w_len)) ** 2
        wn = rng.standard_normal(w_len)
        sm = np.convolve(wn, np.ones(22) / 22.0, mode="same")
        w = 0.068 * env * sm
        l[s0:s0 + w_len] += w
        r[s0:s0 + w_len] += w

    # Optional typewriter ticks for closing URL
    if type_start_frame is not None and type_start_frame > 0:
        t_start = type_start_frame / float(fps)
        for k in range(10):
            tk = t_start + k * (22 / float(fps) / 10.0)
            s0 = int(tk * SR)
            tlen = min(int(0.025 * SR), n - s0)
            if tlen <= 0:
                continue
            tt = np.linspace(0, tlen / SR, tlen, endpoint=False)
            tick = 0.08 * np.sin(2 * np.pi * (2400 + k * 60) * tt) * np.exp(-tt * 220.0)
            l[s0:s0 + tlen] += tick * 0.95
            r[s0:s0 + tlen] += tick * 1.05

    # Emphasized click + crystalline harmonic tail (D6 -> A6)
    if click_frame is not None and click_frame > 0:
        cs0 = int((click_frame / float(fps)) * SR)
        tail_len = min(int(0.95 * SR), n - cs0)
        if tail_len > 0:
            ct = np.linspace(0, tail_len / SR, tail_len, endpoint=False)
            punch = (
                0.34 * np.sin(2 * np.pi * 1550 * ct) * np.exp(-ct * 120.0)
                + 0.20 * np.sin(2 * np.pi * 2900 * ct) * np.exp(-ct * 165.0)
                + 0.16 * np.sin(2 * np.pi * 560 * ct) * np.exp(-ct * 50.0)
            )
            f1, f2 = 1174.66, 1760.00
            n1_env = np.exp(-ct * 5.2) * (1.0 - np.exp(-ct * 220.0))
            n1 = 0.21 * n1_env * (np.sin(2 * np.pi * f1 * ct) + 0.18 * np.sin(4 * np.pi * f1 * ct) * np.exp(-ct * 12.0))
            dt = np.maximum(0.0, ct - 0.075)
            n2_env = (ct >= 0.075).astype(np.float64) * np.exp(-dt * 3.8) * (1.0 - np.exp(-dt * 180.0))
            n2_l = 0.23 * n2_env * (np.sin(2 * np.pi * f2 * dt) + 0.14 * np.sin(2 * np.pi * (f2 * 2.0) * dt) * np.exp(-dt * 9.0))
            n2_r = 0.23 * n2_env * (np.sin(2 * np.pi * (f2 * 1.0025) * dt) + 0.14 * np.sin(2 * np.pi * (f2 * 2.004) * dt) * np.exp(-dt * 9.0))
            l[cs0:cs0 + tail_len] += punch + n1 * 0.92 + n2_l * 1.05
            r[cs0:cs0 + tail_len] += punch + n1 * 1.05 + n2_r * 0.95

    fi, fo = int(0.35 * SR), int(1.6 * SR)
    l[:fi] *= np.linspace(0, 1, fi)
    r[:fi] *= np.linspace(0, 1, fi)
    l[-fo:] *= np.linspace(1, 0, fo)
    r[-fo:] *= np.linspace(1, 0, fo)

    peak = max(np.max(np.abs(l)), np.max(np.abs(r)), 1e-6)
    l = np.tanh(l / peak * 0.92)
    r = np.tanh(r / peak * 0.92)

    os.makedirs(os.path.dirname(os.path.abspath(out_wav)), exist_ok=True)
    pcm = np.int16(np.clip(np.column_stack((l, r)), -1.0, 1.0) * 32767)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"Generated {out_wav} ({dur:.2f}s @ {bpm} BPM)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--frames", type=int, required=True)
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--out", required=True)
    ap.add_argument("--whooshes", default="", help="Comma-separated transition midpoint frames")
    ap.add_argument("--type-start", type=int, default=0)
    ap.add_argument("--click-frame", type=int, default=0)
    ap.add_argument("--bpm", type=float, default=126.0)
    args = ap.parse_args()
    wf_list = [int(x.strip()) for x in args.whooshes.split(",") if x.strip()]
    generate_track(args.frames, args.fps, args.out, wf_list, args.type_start, args.click_frame, args.bpm)
