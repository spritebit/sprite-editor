#!/usr/bin/env python3
# ════════════════════════════════════════════════════════════════════
# KULISSE — Bäume, Stadt, Wolken, Wiese, Vogel und Tiere der Startseite
# ════════════════════════════════════════════════════════════════════
# Alles im Stil der laufenden Figur (assets/landing/fig-*.png): dieselbe
# dunkle Kontur, zwei bis drei klare Farbstufen je Fläche, keine Körnung.
# Gezeigt wird alles mit derselben Pixelgröße wie die Figur (--px in
# landing.css) — darum sind die Bilder so klein.
#
#   python tools/make_scene.py
#
# Reine Standardbibliothek. Fester Zufall: jeder Lauf ergibt dieselben Bilder.
import os
import random
import struct
import sys
import zlib

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'landing')

K = '#1b1a2e'                                  # Kontur, wie bei der Figur
LAUB = ('#1f5f4e', '#2f8463', '#52ab7c')       # Schatten, Grund, Licht
TANNE = ('#1b4a52', '#256a66', '#3b9080')
BUSCH = ('#2c6e46', '#46975a', '#79c06c')
HOLZ = ('#5e3a2a', '#8a5a3c', '#b98258')
STEIN = ('#4b5a80', '#7084ad', '#9db1d4')


class Bild:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.px = [[None] * w for _ in range(h)]

    def set(self, x, y, c):
        """Waagerecht läuft das Bild um — so passt die Kachel an sich selbst."""
        if 0 <= y < self.h:
            self.px[y][x % self.w] = c

    def legen(self, teil, x, y):
        for (tx, ty), c in teil.items():
            self.set(x + tx, y + ty, c)

    def speichern(self, name):
        roh = b''
        for row in self.px:
            roh += b'\0' + b''.join(
                bytes.fromhex(c[1:]) + b'\xff' if c else b'\0\0\0\0' for c in row)

        def chunk(t, d):
            return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
        with open(os.path.join(OUT, name), 'wb') as f:
            f.write(b'\x89PNG\r\n\x1a\n'
                    + chunk(b'IHDR', struct.pack('>IIBBBBB', self.w, self.h, 8, 6, 0, 0, 0))
                    + chunk(b'IDAT', zlib.compress(roh, 9)) + chunk(b'IEND', b''))
        print('  %-20s %d × %d' % (name, self.w, self.h))


# ── Bausteine: ein Teil ist {(x, y): Farbe}, der Fußpunkt liegt bei (0, 0) ──
def kontur(teil, farbe=K):
    rand = {}
    for (x, y) in teil:
        for n in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if n not in teil:
                rand[n] = farbe
    return {**rand, **teil}


def ballen(kreise, farben):
    """Laub aus Kreisen: jeder Ballen hat unten links Schatten, oben rechts Licht."""
    schatten, grund, licht = farben
    t = {}
    for cx, cy, r in kreise:
        for y in range(int(cy - r) - 1, int(cy + r) + 2):
            for x in range(int(cx - r) - 1, int(cx + r) + 2):
                dx, dy = (x - cx) / r, (y - cy) / r
                if dx * dx + dy * dy > 1.0:
                    continue
                s = dx * 0.5 - dy * 0.87
                # Licht nur als Kappe innen, Schatten nur als Rand unten
                t[x, y] = licht if 0.3 < s < 0.78 and abs(dx) < 0.62 else (schatten if s < -0.6 else grund)
    # Die ganze Krone ist unten links dunkler — sonst zerfällt sie in Einzelteile.
    xs, ys = [x for x, _ in t], [y for _, y in t]
    w, h = max(xs) - min(xs) + 1, max(ys) - min(ys) + 1
    for (x, y), c in t.items():
        tief = (y - min(ys)) / h - 0.45 * (x - min(xs)) / w
        if tief > 0.68:
            t[x, y] = schatten
        elif tief > 0.5 and c == licht:
            t[x, y] = grund
    return t


def stamm(h, b, farben=HOLZ):
    dunkel, grund, _ = farben
    t = {(x, -y): (dunkel if x == 0 else grund) for y in range(h) for x in range(b)}
    t[-1, 0] = dunkel
    t[b, 0] = grund
    return t


def baum(kreise, h, b=3, farben=LAUB):
    s = {(x - b // 2, y): c for (x, y), c in kontur(stamm(h, b)).items()}
    # Schatten der Krone auf dem Stamm
    for x in range(-(b // 2), b - b // 2):
        for y in (-h + 1, -h + 2):
            s[x, y] = HOLZ[0]
    return {**s, **kontur(ballen(kreise, farben))}


def tanne(stufen, h, farben=TANNE):
    schatten, grund, licht = farben
    t = {}
    y = -h
    for breit, hoch in stufen:
        for i in range(hoch):
            halb = max(0, round(breit * (i + 1) / hoch))
            for x in range(-halb, halb + 1):
                c = schatten if x < -halb * 0.35 else grund
                if x > halb * 0.35 and i < hoch - 1 and halb > 1:
                    c = licht
                if i == hoch - 1:                       # Saum: gezackt und dunkel
                    if (x + halb) % 3 == 2:
                        continue
                    c = schatten
                t[x, y + i] = c
        y += hoch - 1
    s = {(x - 1, yy): c for (x, yy), c in kontur(stamm(h, 2)).items() if yy > y - 1}
    return {**s, **kontur(t)}


def zeichen(zeilen, farben, mit_kontur=True):
    """Aus Zeichen gemalt; '.' ist leer, 'k' immer die Kontur."""
    farben = {'k': K, **farben}
    h = len(zeilen)
    t = {(x, y - h + 1): farben[c] for y, r in enumerate(zeilen) for x, c in enumerate(r) if c != '.'}
    return kontur(t) if mit_kontur else t


# ── Bäume und Büsche: die Reihe hinter der Figur ─────────────────────
def baeume():
    b = Bild(200, 32)
    boden = 30
    gross = [(-6, -13, 5.2), (6, -13, 5.2), (-4, -19, 5.4), (5, -20, 5.2), (0, -23, 5.2), (0, -15, 5.6)]
    mittel = [(-4, -11, 4.2), (4, -12, 4.4), (0, -17, 4.8), (0, -12, 4.2)]
    hoch = [(0, -12, 4.6), (-1, -17, 4.4), (1, -22, 4.0)]
    b.legen(tanne([(3, 5), (5, 6), (6, 7)], 22), 66, boden)
    b.legen(tanne([(2, 4), (4, 6), (5, 6)], 17), 129, boden)
    b.legen(baum(gross, 11, 3), 20, boden)
    b.legen(baum(mittel, 9, 3, BUSCH), 98, boden)
    b.legen(tanne([(3, 5), (4, 6), (6, 7), (7, 7)], 27), 141, boden)
    b.legen(baum(hoch, 10, 2), 181, boden)
    for x, kreise in ((43, [(-5, -3, 3.6), (4, -3, 3.8), (0, -5, 4.2)]),
                      (80, [(-2, -2, 2.8), (3, -3, 3.2)]),
                      (161, [(-6, -3, 3.4), (5, -2, 3.2), (0, -5, 4.4)])):
        t = {p: c for p, c in ballen(kreise, BUSCH).items() if p[1] <= 0}
        b.legen(kontur(t), x, boden)
    # Beeren im Busch
    for x, y in ((40, 26), (45, 24), (48, 28), (157, 27), (162, 24), (165, 28)):
        b.set(x, y, '#e2574c')
    b.legen(zeichen(['..ll..', '.lggg.', 'sggggg', 'ssgggs'],
                    dict(zip('sgl', STEIN))), 112, boden)
    pilz = zeichen(['.rr.', 'rwrr', 'RRrw', '.cc.', '.cc.'],
                   {'r': '#e2574c', 'R': '#a83a44', 'w': '#ffffff', 'c': '#ffd9b0'})
    b.legen(pilz, 31, boden)
    for x, c in ((8, '#ffcf5c'), (55, '#6ea8fe'), (88, '#ffcf5c'), (119, '#e2574c'), (172, '#ffcf5c'), (192, '#6ea8fe')):
        for dx, dy, f in ((0, 0, LAUB[2]), (0, -1, LAUB[2]), (-1, -3, c), (1, -3, c), (0, -4, c), (0, -2, c), (0, -3, '#ffffff')):
            b.set(x + dx, boden + dy, f)
    b.speichern('scene-trees.png')


# ── Wiese: helle Kante, Grasbüschel, darunter ruhiger Boden ──────────
def wiese():
    rnd = random.Random(7)
    b = Bild(200, 14)
    for x in range(200):
        for y in range(14):
            b.set(x, y, '#1a4038')               # = --ground, daran schließt die Tropfkante an
        b.set(x, 0, '#6ed49a')
        b.set(x, 1, '#4fa684')
        b.set(x, 2, '#2f7d5f' if x % 7 in (0, 1, 2, 4) else '#4fa684')
        if x % 7 in (0, 1, 4) or x % 11 == 3:
            b.set(x, 3, '#2f7d5f')
        else:
            b.set(x, 3, '#1f4d44')
        if x % 5 != 2:
            b.set(x, 4, '#1f4d44')
    for _ in range(26):
        x, y = rnd.randrange(200), rnd.randrange(6, 13)
        for i in range(rnd.choice((2, 3, 4))):
            b.set(x + i, y, '#1f4d44' if y % 2 else '#235a4d')
    b.speichern('scene-ground.png')


# ── Stadt: zwei Reihen flacher Umrisse, ein paar Fenster brennen ─────
def stadt():
    rnd = random.Random(21)
    b = Bild(160, 34)
    for farbe, kante, fenster, lo, hi, dichte in (
            ('#2a4977', '#335688', None, 16, 30, 0), ('#1d355d', '#264270', '#ffcf5c', 8, 21, 0.09)):
        x = 0
        while x < 160:
            w = min(rnd.choice((7, 9, 11, 13)), 160 - x)
            if 160 - x - w < 5:
                w = 160 - x
            h = rnd.randrange(lo, hi)
            for i in range(w):
                for y in range(34 - h, 34):
                    b.set(x + i, y, kante if i == w - 1 or y == 34 - h else farbe)
            dach = rnd.randrange(4)
            if dach == 0 and h < 29:                    # Antenne
                for y in range(3):
                    b.set(x + w // 2, 33 - h - y, farbe)
            elif dach == 1 and w > 7:                   # Aufbau
                for i in range(2, w - 2):
                    b.set(x + i, 33 - h, farbe)
                    b.set(x + i, 32 - h, kante if i == w - 3 else farbe)
            if fenster:
                for fy in range(34 - h + 2, 32, 3):
                    for fx in range(2, w - 2, 2):
                        z = rnd.random()
                        b.set(x + fx, fy, fenster if z < dichte else ('#2d4c7d' if z < 0.6 else farbe))
            x += w
    b.speichern('scene-city.png')


def wolken():
    b = Bild(150, 20)
    f = ('#8fa9d3', '#c3d5f0', '#f2f8ff')
    for x, y, kreise in ((24, 16, [(-10, -2, 3.4), (10, -2, 3.6), (-4, -5, 5), (4, -6, 5.6), (0, -2, 4)]),
                         (76, 12, [(-6, -1, 2.6), (6, -1, 2.8), (0, -3, 4)]),
                         (121, 17, [(-12, -2, 3.2), (12, -2, 3), (-5, -4, 4.4), (5, -4, 4.8), (0, -7, 4.6), (0, -2, 4)])):
        t = {p: c for p, c in ballen(kreise, f).items() if p[1] <= 0}
        for (px, py) in list(t):                        # flacher Boden
            if py == 0:
                t[px, py] = f[0]
        b.legen(t, x, y)
    b.speichern('scene-clouds.png')


# ── Vogel und Tiere ──────────────────────────────────────────────────
def einzeln(name, zeilen, farben, w=None, h=None):
    t = zeichen(zeilen, farben)
    b = Bild((w or max(map(len, zeilen))) + 2, (h or len(zeilen)) + 2)
    b.legen(t, 1, b.h - 2)
    b.speichern(name)


def tiere():
    vogel = {'b': '#6ea8fe', 'B': '#3f6fc4', 'l': '#ffd9b0', 'y': '#ffcf5c', 'w': '#f2f8ff'}
    einzeln('scene-bird-a.png', ['.....ww....', '.....bww...', '.....bbb...', '..bbbBbb...', 'ybkbbBBbbBB',
                                 '.bllbbbbB..', '..lllb.....', '...........'], vogel, 11, 8)
    einzeln('scene-bird-b.png', ['...........', '...........', '...........', '..bbbb.....', 'ybkbbBBbbBB',
                                 '.bllbbBbB..', '..lllbbb...', '.....bw....'], vogel, 11, 8)
    einzeln('scene-dog-brown.png', [
        '....................o.',
        '...lloo............oo.',
        '..lloooo...........oo.',
        '..lokooDD..........oo.',
        '.oooooDDDD........ooo.',
        'kkooooDDDD.......ooo..',
        '.ooooooDDDoooooooooo..',
        '...pp.rrrrlllllooooo..',
        '...p..oyoolllloooooooo',
        '......ooooooooooooooDo',
        '......oooooooooooooDDo',
        '......DooooooooooooDDo',
        '.......oDDDDDDDDDooDDo',
        '.......oo.DD.....oo.DD',
        '.......oo.DD.....oo.DD',
        '.......oo.DD.....oo.DD',
        '......ooo.DD....ooo.DD'],
        {'o': HOLZ[1], 'l': HOLZ[2], 'D': HOLZ[0], 'p': '#f59a9a', 'r': '#e2574c', 'y': '#ffcf5c'})
    einzeln('scene-dog-cream.png', [
        '....llcc...........',
        '...llcccSS.........',
        '...ckcccSSS........',
        '.ccccccSSSS........',
        'kkcccccSSSS........',
        '.cccccccSS.........',
        '....bbbbb..........',
        '....clyccc.........',
        '....cllcccc........',
        '....cllccccc.......',
        '....ccccccSccc.....',
        '....cccccSccccc....',
        '....ccSccScccccc...',
        '....ccScSccccccc...',
        '....ccScSccccccc.cc',
        '....ccScSccccccSccc',
        '...cccSccccccSSccc.'],
        {'c': '#ecd6b4', 'l': '#fff3df', 'S': '#c79f74', 'b': '#6ea8fe', 'y': '#ffcf5c'})
    einzeln('scene-cat.png', [
        '.................ww.',
        '.g...g............wg',
        '.gg.gg............GG',
        '.gGgGg............gg',
        'ggGgGgg...GgG....gg.',
        'ggggggg.gGgGgGg..GG.',
        'gkggkgggGgGgGgGg.gg.',
        'ggggggggGgGgGgGggGG.',
        'wwpwwgggGgGgGgGggg..',
        '.wwwgggggGgGgGgggg..',
        '..wwwgggggggggGggg..',
        '..wwwwggggggggGggg..',
        '.wwwwwwgggwwwwgggg..'],
        {'g': '#aab4d4', 'G': '#5f6a96', 'w': '#f2f8ff', 'p': '#f59a9a'})


baeume()
wiese()
stadt()
wolken()
tiere()
