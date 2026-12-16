import os, subprocess, colorsys
import numpy as np
from PIL import Image

SRC = "/home/abdo/Desktop/مونتاج Ai/الفيديو الذي سوف يتم استخراج النمط منه"
FR = "/tmp/opencode/frames"

def hexc(c):
    return "#%02X%02X%02X" % tuple(int(round(x)) for x in c)

def accents(folder):
    px = []
    for fn in sorted(os.listdir(folder)):
        if not fn.endswith(".png"):
            continue
        a = np.asarray(Image.open(os.path.join(folder, fn)).convert("RGB")).astype(np.float32) / 255.0
        mx = a.max(2); mn = a.min(2)
        sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
        m = (sat > 0.45) & (mx > 0.35)
        if m.sum():
            px.append(a[m][::3])
    if not px:
        return []
    px = np.concatenate(px)
    # simple kmeans k=3 on accent pixels
    k = min(3, len(px))
    idx = np.linspace(0, len(px) - 1, k).astype(int)
    C = px[idx].copy()
    for _ in range(15):
        d = ((px[:, None, :] - C[None, :, :]) ** 2).sum(2)
        lab = d.argmin(1)
        for j in range(k):
            m = lab == j
            if m.sum():
                C[j] = px[m].mean(0)
    d = ((px[:, None, :] - C[None, :, :]) ** 2).sum(2)
    lab = d.argmin(1)
    counts = np.bincount(lab, minlength=k)
    out = []
    for i in counts.argsort()[::-1]:
        c = C[i]
        h, l, s = colorsys.rgb_to_hls(*[float(x) for x in c])
        out.append((hexc(c * 255), round(counts[i] / len(px), 2), round(h * 360), round(s, 2), round(l, 2)))
    return out

names = {
    "v1": "neon-dark-ui",
    "v2": "light-blue-quotes",
    "v3": "paper-editorial",
    "v4": "playful-outro",
    "v5": "warm-arabic",
    "v6": "cinematic-teal",
}
for k, label in names.items():
    f = os.path.join(FR, k)
    if os.path.isdir(f):
        print(label, accents(f))
