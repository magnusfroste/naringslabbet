#!/usr/bin/env python3
"""Ikoner för Näringslabbet: en tallrik med tre näringsämnen som färgade prickar."""
import os
from PIL import Image, ImageDraw

GRON = (78, 125, 58)
PAPER = (251, 247, 239)
KOLHYDRAT = (224, 176, 114)
PROTEIN = (217, 139, 126)
FETT = (240, 196, 90)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), GRON)
    d = ImageDraw.Draw(im)
    cx = S // 2
    cy = S // 2
    r = int(S * (0.30 if maskable else 0.33))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    pr = int(r * 0.30)
    plats = [(cx - int(r * 0.42), cy + int(r * 0.20)),
             (cx + int(r * 0.42), cy + int(r * 0.20)),
             (cx, cy - int(r * 0.38))]
    for (x, y), farg in zip(plats, (KOLHYDRAT, PROTEIN, FETT)):
        d.ellipse([x - pr, y - pr, x + pr, y + pr], fill=farg)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


main()
