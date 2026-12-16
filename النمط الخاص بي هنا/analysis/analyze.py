import json, os, subprocess, sys, wave
import numpy as np
from PIL import Image

SRC = "/home/abdo/Desktop/مونتاج Ai/الفيديو الذي سوف يتم استخراج النمط منه"
OUT = "/tmp/opencode/frames"
os.makedirs(OUT, exist_ok=True)


def sh(cmd):
    return subprocess.run(cmd, shell=True, capture_output=True, text=True)


def duration(f):
    r = sh(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"')
    return float(r.stdout.strip())


def kmeans(px, k=6, iters=12):
    # px: N x 3 float
    idx = np.linspace(0, len(px) - 1, k).astype(int)
    C = px[idx].copy()
    for _ in range(iters):
        d = ((px[:, None, :] - C[None, :, :]) ** 2).sum(2)
        lab = d.argmin(1)
        for j in range(k):
            m = lab == j
            if m.sum() > 0:
                C[j] = px[m].mean(0)
    d = ((px[:, None, :] - C[None, :, :]) ** 2).sum(2)
    lab = d.argmin(1)
    counts = np.bincount(lab, minlength=k)
    order = counts.argsort()[::-1]
    return [(C[i], counts[i] / len(px)) for i in order]


def hexc(c):
    return "#%02X%02X%02X" % tuple(int(round(x)) for x in c)


def analyze_video(path, tag):
    dur = duration(path)
    fd = os.path.join(OUT, tag)
    os.makedirs(fd, exist_ok=True)
    fps = max(0.25, 20.0 / dur)  # ~20 samples
    sh(f'ffmpeg -v error -y -i "{path}" -vf "fps={fps},scale=180:-2" "{fd}/f%03d.png"')
    files = sorted(os.listdir(fd))
    arrs = []
    for fn in files:
        im = Image.open(os.path.join(fd, fn)).convert("RGB")
        arrs.append(np.asarray(im).astype(np.float32))
    if not arrs:
        return None
    H, W = arrs[0].shape[:2]
    # global palette across all frames (subsample)
    allpx = np.concatenate([a.reshape(-1, 3)[::7] for a in arrs])
    pal = kmeans(allpx, 6)
    # per-frame stats
    stats = []
    for a in arrs:
        g = a.mean(2)
        stats.append({
            "mean": float(g.mean()),
            "contrast": float(g.std()),
            "sat": float((a.max(2) - a.min(2)).mean()),
        })
    # motion energy: mean abs diff between consecutive sampled frames
    diffs = [float(np.abs(arrs[i] - arrs[i - 1]).mean()) for i in range(1, len(arrs))]
    # border color (letterbox / background) = median of 4 corners over frames
    corners = np.concatenate([
        np.concatenate([a[:6, :6].reshape(-1, 3), a[:6, -6:].reshape(-1, 3),
                        a[-6:, :6].reshape(-1, 3), a[-6:, -6:].reshape(-1, 3)])
        for a in arrs])
    border = np.median(corners, 0)
    # audio
    wav = os.path.join(fd, "a.wav")
    sh(f'ffmpeg -v error -y -i "{path}" -ac 1 -ar 22050 "{wav}"')
    bpm = None
    if os.path.exists(wav) and os.path.getsize(wav) > 1000:
        with wave.open(wav) as w:
            sr = w.getframerate()
            data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if len(data) > sr:
            hop = 512
            n = len(data) // hop
            env = np.array([np.sqrt((data[i * hop:(i + 1) * hop] ** 2).mean()) for i in range(n)])
            env = env - env.mean()
            ac = np.correlate(env, env, "full")[len(env) - 1:]
            lo, hi = int(sr / hop * 60 / 180), int(sr / hop * 60 / 60)  # 60-180 bpm
            if hi < len(ac):
                lag = lo + int(np.argmax(ac[lo:hi]))
                bpm = round(60 * sr / hop / lag, 1)
    return {
        "file": os.path.basename(path),
        "duration_s": round(dur, 2),
        "resolution": f"{W}x{H}",
        "samples": len(arrs),
        "palette": [{"hex": hexc(c), "share": round(float(s), 3)} for c, s in pal],
        "border_hex": hexc(border),
        "brightness_mean": round(float(np.mean([s["mean"] for s in stats])), 1),
        "contrast_mean": round(float(np.mean([s["contrast"] for s in stats])), 1),
        "saturation_mean": round(float(np.mean([s["sat"] for s in stats])), 1),
        "motion_energy": round(float(np.mean(diffs)), 2) if diffs else 0,
        "motion_peak": round(float(np.max(diffs)), 2) if diffs else 0,
        "bpm_estimate": bpm,
    }


res = []
for i, fn in enumerate(sorted(os.listdir(SRC))):
    if not fn.lower().endswith(".mp4"):
        continue
    r = analyze_video(os.path.join(SRC, fn), f"v{i+1}")
    res.append(r)
    print(json.dumps(r, ensure_ascii=False, indent=1))

with open("/tmp/opencode/analysis.json", "w") as f:
    json.dump(res, f, ensure_ascii=False, indent=1)
