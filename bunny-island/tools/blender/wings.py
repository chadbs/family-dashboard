# The flying things and the places they go: the biplane, the rocket and its
# launch tower, and Colorado (snowy Rockies, a log cabin, a snowman, a
# Christmas tree). Models face +Y.
#   ./blender/blender.exe -b --factory-startup -P .../tools/blender/wings.py -- [names]
import sys, os, math, random, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import numpy as np

RED = Mat("#e2382b", rough=.28)
CREAM = Mat("#f3e8d2", rough=.35)
NAVY = Mat("#24405e", rough=.3)
LEATHER = Mat("#7a4a2c", rough=.55)
OAK = Mat("#c99a66", "wood", .4)
CONC = Mat("#b4b0a8", "plaster", .9)
SNOW = Mat("#f4f8ff", rough=.75)
LOG = Mat("#f0bd85", "wood", .75)
STONE = Mat("#ffffff", "stone", .85)
YEL = Mat("#e8b52c", rough=.5)
ALONG = (math.radians(-90), 0, 0)            # lathe axis pointing forward


def wing(b, z, span, chord, y, mat, tip, dihedral=0.0):
    """A wing with rounded tips and ribs showing through the fabric."""
    for s in (-1, 1):
        out = []
        for i in range(9):
            a = math.pi / 2 * i / 8
            out.append((s * (span - chord * .42 * (1 - math.sin(a))), y + chord / 2 * math.cos(a) * (1 if True else 1)))
        pts = [(0, y + chord / 2)] + [(s * (span - chord * .45 + chord * .45 * math.sin(math.pi * i / 10)), y + chord / 2 * math.cos(math.pi * i / 10)) for i in range(11)] + [(0, y - chord / 2)]
        P = [Vector((x, yy, z + abs(x) * dihedral)) for x, yy in pts]
        n = (P[1] - P[0]).cross(P[-1] - P[0])
        b.poly(P if n.z > 0 else P[::-1], mat, .16)
        for k in range(1, 9):
            x = s * span * k / 9.5
            b.box((x, y - .05, z + abs(x) * dihedral + .165), (.05, chord * .86, .025), mat, bevel=0)
        b.box((s * (span - chord * .75), y, z + abs(span) * dihedral + .15), (.5, chord * .97, .04), tip, bevel=0)


def plane():
    reset()
    b = Builder("plane")
    b.lathe([(.05, -4.1), (.28, -3.9), (.52, -3.0), (.78, -1.8), (.98, -.4), (1.06, .8), (1.06, 2.2), (1.02, 2.7)], RED, (0, 0, 1.6), ALONG, 28)
    b.lathe([(1.03, 2.68), (1.10, 2.78), (1.12, 3.3), (.98, 3.62), (.72, 3.70), (.70, 3.45)], CREAM, (0, 0, 1.6), ALONG, 28, False)
    b.lathe([(.86, 3.0), (.86, 3.3)], BLACK, (0, 0, 1.6), ALONG, 20)
    for i in range(9):                               # the round engine
        a = math.tau * i / 9
        d = Vector((math.cos(a), 0, math.sin(a)))
        c = Vector((0, 3.42, 1.6))
        b.cyl(c + d * .2, c + d * .78, .12, STEEL, .1, 8)
        b.torus(c + d * .55, .13, .02, IRON, (math.radians(90), math.radians(90) - a, 0), 10, 4)
    b.lathe([(.26, 3.3), (.26, 3.75), (.12, 3.95)], STEEL, (0, 0, 1.6), ALONG, 14)
    for s in (-1, 1):
        b.pipe([(s * .7, 3.0, .95), (s * .85, 2.4, .72), (s * .85, 1.7, .70)], .08, COPPER, 8)
        b.box((s * 1.03, .3, 1.72), (.05, 5.2, .16), CREAM, (0, 0, s * .055), .01)
    wing(b, 1.15, 5.0, 1.75, .6, CREAM, RED, .035)
    wing(b, 3.62, 5.4, 1.8, .85, RED, CREAM, .02)
    for s in (-1, 1):
        for y in (0, 1.25):
            b.cyl((s * 3.75, y, 1.40), (s * 3.75, y + .22, 3.72), .055, OAK, seg=8)
            b.cyl((s * .55, y + .1, 2.45), (s * .62, y + .25, 3.66), .05, OAK, seg=8)
        for y in (.05, 1.3):
            b.cyl((s * .8, y, 1.45), (s * 3.75, y + .2, 3.65), .012, STEEL, seg=4)
            b.cyl((s * 3.75, y, 1.45), (s * .65, y + .2, 3.62), .012, STEEL, seg=4)
        # wheels in spats
        b.cyl((s * .55, 1.3, .85), (s * 1.05, 1.45, .45), .07, CREAM, seg=8)
        b.ball((s * 1.1, 1.38, .50), (.2, .62, .30), RED, 16)
        b.torus((s * 1.1, 1.42, .40), .30, .11, RUBBER, (0, math.radians(90), 0), 20, 8)
    b.cyl((-1.1, 1.42, .42), (1.1, 1.42, .42), .05, STEEL, seg=8)
    # tail
    for s in (-1, 1):
        P = [(0, -2.95, 1.95), (s * 1.3, -3.2, 1.95), (s * 1.85, -3.6, 1.95), (s * 1.8, -4.1, 1.95), (0, -4.2, 1.95)]
        b.poly(P if s < 0 else P[::-1], CREAM, .1)
    P = [(0.05, -2.7, 2.0), (.05, -3.3, 3.05), (.05, -3.75, 3.35), (.05, -4.25, 3.2), (.05, -4.35, 2.4), (.05, -4.2, 1.7)]
    b.poly(P, NAVY, .1)
    b.ball((0, -3.7, .95), (.10, .14, .14), RUBBER, 10)
    # three open cockpits
    for y in (1.8, 0.0, -1.6):
        r = 1.0 if y > -1 else .86
        z = 2.56 if y > -1 else 2.28
        b.lathe([(.62 * r, 0), (.60 * r, .05), (.0, .05)], BLACK, (0, y, z - .02), seg=20, cap=False)
        t = b.torus((0, y, z + .06), .64 * r, .09, LEATHER, seg=24, ring=8)
        b.poly([(-.5 * r, y + .72 * r, z + .02), (.5 * r, y + .72 * r, z + .02), (.40 * r, y + .60 * r, z + .46), (-.40 * r, y + .60 * r, z + .46)], GLASS, .03)
    b.finish(dist=1.2, floor=0)
    export("plane")
    reset()
    b = Builder("plane_prop")
    for s in (-1, 1):
        pts = [(0, .10), (.35, .09), (.9, .19), (1.45, .17), (1.72, .07), (1.75, -.03), (1.45, -.13), (.9, -.15), (.35, -.09), (0, -.10)]
        P = [Vector((s * x, (0.05 if q > 0 else -.05), s * q)) for x, q in pts]
        b.poly(P if s > 0 else P, OAK, .06)
        b.box((s * 1.62, 0, 0), (.22, .1, .20), YEL, bevel=.02)
    b.lathe([(.26, -.1), (.27, .08), (.20, .28), (.08, .42), (.0, .45)], RED, (0, 0, 0), ALONG, 20)
    b.finish(ao=False)
    export("plane_prop")


def rocket():
    reset()
    b = Builder("rocket")
    W = Mat("#f1efe9", rough=.25)
    prof = [(.78, .9), (1.02, 1.6), (1.28, 3.0), (1.38, 4.6), (1.33, 6.2), (1.16, 7.6)]
    b.lathe(prof, W, seg=36, cap=False)
    b.lathe([(1.165, 7.55), (1.19, 7.62), (1.0, 8.5), (.70, 9.4), (.32, 10.2), (.10, 10.6), (.04, 11.5), (0, 11.55)], RED, seg=36, cap=False)
    b.torus((0, 0, 7.6), 1.16, .06, STEEL, seg=36)
    b.torus((0, 0, 3.0), 1.28, .05, STEEL, seg=36)
    for i in range(8):                               # chequered band
        a = math.tau * (i + .5) / 8
        c = Vector((math.cos(a) * 1.10, math.sin(a) * 1.10, 1.95 + (i % 2) * .5))
        b.box(c, (.05, .80, .48), Mat("#22252b", rough=.4), (0, math.radians(13), a), .01)
    b.lathe([(.80, 1.0), (.55, .75), (.62, .45), (.84, .05), (.78, .05), (.5, .5)], IRON, seg=28, cap=False)
    for k in range(4):
        a = math.tau * k / 4 + math.pi / 4
        d = Vector((math.cos(a), math.sin(a), 0))
        n = Vector((-d.y, d.x, 0)) * .07
        pts = [(1.18, 3.3), (1.75, 2.5), (2.35, 1.2), (2.45, 0.0), (2.15, 0.0), (1.75, .75), (.85, 1.2)]
        b.poly([d * r + Vector((0, 0, z)) - n for r, z in pts], RED, .14)
        b.poly([d * r + Vector((0, 0, z)) + n for r, z in pts[::-1]], RED, .02)
        b.ball(d * 2.3 + Vector((0, 0, .08)), (.2, .2, .1), IRON, 10)
    for z, r in ((6.4, .40), (4.9, .30)):            # portholes facing the platform
        for s in (1, -1):
            y = 1.33 if z > 6 else 1.375
            b.torus((0, s * y, z), r, .07, BRASS, (math.radians(90), 0, 0), 24, 8)
            b.lathe([(r, 0), (r * .7, .05), (0, .07)], Mat("#3f7da3", rough=.05), (0, s * (y - .02), z), (math.radians(-90 * s), 0, 0), 20, False)
    b.box((0, 1.27, 3.75), (.78, .12, 1.3), CREAM, (math.radians(-2), 0, 0), .05, 2)
    b.torus((0, 1.36, 3.75), .14, .03, STEEL, (math.radians(90), 0, 0), 12)
    b.finish(dist=1.4, floor=0)
    export("rocket")
    reset()
    b = Builder("launchpad")
    G = Mat("#d9573c", rough=.5)
    b.lathe([(7.6, -4.5), (7.0, .85), (6.85, 1.0)], CONC, seg=8)
    b.lathe([(4.2, 0), (4.1, .04), (3.5, .04), (3.4, 0)], YEL, (0, 0, 1.0), seg=40, cap=False)
    b.lathe([(2.4, 0), (2.3, .03)], Mat("#4a4a4c", rough=.9), (0, 0, 1.0), seg=32)
    for i in range(16):
        a = math.tau * i / 16
        b.box((math.cos(a) * 6.5, math.sin(a) * 6.5, 1.35), (.08, .08, .8), YEL, bevel=0)
        q = math.tau * (i + 1) / 16
        if i not in (3, 4, 11, 12):
            b.cyl((math.cos(a) * 6.5, math.sin(a) * 6.5, 1.72), (math.cos(q) * 6.5, math.sin(q) * 6.5, 1.72), .035, YEL, seg=5)
    ty, h = -5.2, 16.0
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box((sx, ty + sy, 1 + h / 2), (.2, .2, h), G, bevel=.02)
    for k in range(8):
        z = 1 + h * (k + 1) / 8
        z0 = z - h / 8
        for s in (-1, 1):
            b.box((s, ty, z), (.12, 2, .14), G, bevel=0)
            b.box((0, ty + s, z), (2, .12, .14), G, bevel=0)
            f = 1 if k % 2 else -1
            b.cyl((s, ty - f, z0), (s, ty + f, z), .05, G, seg=5)
            b.cyl((-f, ty + s, z0), (f, ty + s, z), .05, G, seg=5)
        b.box((0, ty, z + .05), (1.9, 1.9, .05), Mat("#6b6e72", rough=.7, metal=True), bevel=0)
        b.cyl((-.55, ty - .7 * f, z0 + .1), (.55, ty + .7 * f, z), .06, STEEL, seg=5)
    for z in (7.4, 12.2):
        b.box((0, ty + 2.4, z), (1.1, 3.0, .12), G, bevel=.01)
        for s in (-1, 1):
            b.cyl((s * .52, ty + 1, z + .9), (s * .52, ty + 3.8, z + .9), .035, YEL, seg=5)
            for y in (1.2, 2.4, 3.7):
                b.cyl((s * .52, ty + y, z), (s * .52, ty + y, z + .9), .03, YEL, seg=5)
    b.cyl((0, ty, 1 + h), (0, ty, 4.5 + h), .06, STEEL, .03, 6)
    b.ball((0, ty, 4.6 + h), (.2, .2, .2), Mat("#ff5a3c", "glow"), 10)
    for s in (-1, 1):
        b.cyl((s * 5.4, 3.2, 1), (s * 5.4, 3.2, 5.0), .09, IRON, seg=8)
        b.box((s * 5.3, 3.1, 5.1), (.9, .5, .6), IRON, (0, 0, s * .8), .04)
        b.box((s * 5.12, 2.92, 5.1), (.7, .06, .45), Mat("#fff3cf", "glow"), (0, 0, s * .8), 0)
    b.finish(dist=1.6, floor=None, rays=18)
    export("launchpad")
    reset()
    b = Builder("control")
    WL = Mat("#e9e6de", "plaster", .8)
    b.box((0, 0, 1.2), (6, 4.4, 4.8), WL, bevel=0)
    b.box((0, 0, 3.68), (6.5, 4.9, .22), CONC, bevel=.03)
    b.box((0, 2.2, 2.35), (4.6, .1, 1.1), Mat("#3f6a80", rough=.05), bevel=0)
    for k in range(6):
        b.box((-2.3 + k * .92, 2.26, 2.35), (.08, .08, 1.2), IRON, bevel=0)
    b.box((2.3, 2.24, 1.15), (.95, .1, 1.1), RED, bevel=.02)
    b.cyl((-1.4, -.4, 3.7), (-1.4, -.4, 4.7), .1, STEEL, seg=8)
    b.lathe([(.05, .0), (.7, .15), (1.2, .5), (1.24, .5), (.7, .1), (.05, -.06)], WHITE, (-1.4, -.3, 4.8), (math.radians(-50), 0, 0), 24, False)
    b.cyl((-1.4, -.3, 4.8), (-1.4, .6, 5.55), .03, STEEL, seg=5)
    b.cyl((1.8, -.8, 3.7), (1.8, -.8, 7.0), .05, STEEL, seg=6)
    b.finish(dist=1.5, floor=0)
    export("control")


def cabin():
    reset()
    random.seed(8)
    b = Builder("cabin")
    w, d, h, r = 9.0, 6.6, 2.9, .17
    WARM = Mat("#ffd28a", "glow")
    b.box((0, 0, .05), (w + .5, d + .5, .7), STONE, bevel=0)
    n = int(h / (r * 1.85))
    for i in range(n):
        z = .45 + r + i * r * 1.85
        for s in (-1, 1):
            b.cyl((-w / 2 - .4, s * d / 2, z), (w / 2 + .4, s * d / 2, z), r, LOG, seg=10)
            b.cyl((s * w / 2, -d / 2 - .4, z + r * .9), (s * w / 2, d / 2 + .4, z + r * .9), r, LOG, seg=10)
    b.box((0, 0, h / 2 + .4), (w - .1, d - .1, h), Mat("#6b4a30", "wood", .8), bevel=0)
    top, rise = .45 + h, 2.7
    for s in (-1, 1):
        k = 0
        while k * r * 1.85 < rise - .2:             # log gable ends
            half = d / 2 * (1 - k * r * 1.85 / rise)
            b.cyl((s * w / 2, -half, top + k * r * 1.85), (s * w / 2, half, top + k * r * 1.85), r, LOG, seg=8)
            k += 1
    ov, sl = 1.0, rise / (d / 2)
    for s in (-1, 1):
        def P(x, v, up):
            return Vector((x, s * v, top + rise - v * sl + up))
        L, V = w / 2 + ov, d / 2 + ov
        a = [P(-L, 0, .1), P(L, 0, .1), P(L, V, .1), P(-L, V, .1)]
        nn = (a[1] - a[0]).cross(a[2] - a[0])
        b.poly(a if nn.z > 0 else a[::-1], Mat("#4a3a30", "shingle", .85), .12)
        # a thick, soft quilt of snow
        rows = []
        for i in range(9):
            v = (V + .12) * i / 8
            rows.append([P(-L - .1 + (2 * L + .2) * j / 14, v, .24 + .34 * (1 - (abs(j - 7) / 7) ** 6) * (1 - (i / 8) ** 8) + random.uniform(0, .05)) for j in range(15)])
        t = bmesh.new()
        vs = [[t.verts.new(p) for p in q] for q in rows]
        for i in range(8):
            for j in range(14):
                f = (vs[i][j], vs[i][j + 1], vs[i + 1][j + 1], vs[i + 1][j])
                t.faces.new(f if s < 0 else f[::-1])
        bmesh.ops.recalc_face_normals(t, faces=t.faces[:])
        if sum(f.normal.z for f in t.faces) < 0:
            bmesh.ops.reverse_faces(t, faces=t.faces[:])
        b._take(t, Matrix.Identity(4), SNOW, True)
        for j in range(26):                          # icicles
            x = -L + 2 * L * (j + random.random()) / 26
            e = P(x, V, .1)
            b.cyl(e, e - Vector((0, 0, random.uniform(.15, .5))), .035, Mat("#cfe4f2", rough=.08), .004, 5)
    b.box((-2.6, -1.2, 4.6), (1.2, 1.2, 5.6), STONE, bevel=0)
    b.box((-2.6, -1.2, 7.45), (1.4, 1.4, .18), CONC, bevel=.02)
    b.ball((-2.6, -1.2, 7.55), (.68, .68, .16), SNOW, 12)
    f = d / 2 + r
    TR = Mat("#3f6b4a", rough=.5)
    for x in (-2.7, 2.7):
        b.box((x, f, 2.05), (1.5, .08, 1.25), WARM, bevel=0)
        for q in (-1, 1):
            b.box((x + q * .82, f + .04, 2.05), (.16, .14, 1.5), TR, bevel=.01)
            b.box((x, f + .04, 2.05 + q * .69), (1.8, .14, .16), TR, bevel=.01)
        b.box((x, f + .05, 2.05), (.06, .08, 1.25), TR, bevel=0)
        b.box((x, f + .05, 2.05), (1.5, .08, .06), TR, bevel=0)
        b.ball((x, f + .14, 1.36), (.95, .16, .11), SNOW, 12)
    for s in (-1, 1):
        b.box((s * (w / 2 + r), 0, 2.05), (.08, 1.3, 1.15), WARM, bevel=0)
        for q in (-1, 1):
            b.box((s * (w / 2 + r + .04), q * .72, 2.05), (.14, .16, 1.4), TR, bevel=.01)
            b.box((s * (w / 2 + r + .04), 0, 2.05 + q * .64), (.14, 1.6, .16), TR, bevel=.01)
    b.box((0, f, 1.65), (1.15, .12, 2.2), Mat("#8c2f25", "wood", .5), bevel=.02)
    for q in (-1, 1):
        b.box((q * .66, f + .03, 1.7), (.16, .16, 2.4), TR, bevel=.01)
    b.box((0, f + .03, 2.85), (1.5, .16, .16), TR, bevel=.01)
    b.torus((0, f + .13, 2.1), .30, .10, Mat("#2f6b35", rough=.8), (math.radians(90), 0, 0), 18, 7)
    b.ball((0, f + .24, 1.80), (.12, .06, .10), RED, 8)
    b.box((0, f + 1.1, .32), (4.2, 2.1, .16), Mat("#8a6a4c", "wood", .75), bevel=.01)
    b.box((0, f + 2.4, .12), (1.8, .5, .2), Mat("#8a6a4c", "wood", .75), bevel=.01)
    for s in (-1, 1):
        b.cyl((s * 1.95, f + 2.0, .4), (s * 1.95, f + 2.0, 1.45), .09, LOG, seg=8)
        b.cyl((s * 1.95, f + .1, 1.4), (s * 1.95, f + 2.0, 1.4), .07, LOG, seg=8)
    LIGHTS = [Mat(c, "glow") for c in ("#ff5a48", "#ffd257", "#5fd07a", "#5aa8ff", "#ff8ad0")]
    for i in range(40):                              # fairy lights along the eaves
        x = -L + 2 * L * i / 39
        e = Vector((x, d / 2 + ov + .06, top + rise - (d / 2 + ov) * sl + .02 - .09 * abs(math.sin(i * 1.05))))
        b.ball(e, (.07, .07, .09), LIGHTS[i % 5], 6)
    for i in range(5):                               # firewood
        for j in range(5 - i):
            b.cyl((w / 2 - 3.1 + j * .34 + i * .17, f + .1, .60 + i * .3), (w / 2 - 3.1 + j * .34 + i * .17, f + .75, .60 + i * .3), .16, LOG, seg=8)
    for i in range(26):                              # drifts against the walls
        a = math.tau * i / 26
        x, y = math.cos(a) * (w / 2 + .6), math.sin(a) * (d / 2 + .6)
        if y > 0 and abs(x) < 3:
            continue
        b.ball((x, y, -.05), (1.2, 1.0, random.uniform(.3, .6)), SNOW, 10)
    b.finish(dist=1.5, floor=0, rays=18)
    export("cabin")


def snowman():
    reset()
    random.seed(2)
    b = Builder("snowman")
    b.ball((0, 0, .85), (1.08, 1.05, .95), SNOW, 24)
    b.ball((0, 0, 2.25), (.80, .78, .72), SNOW, 24)
    b.ball((0, 0, 3.32), (.55, .55, .53), SNOW, 24)
    b.lathe([(.05, 0), (.03, .28), (0, .62)], Mat("#e8761e", rough=.6), (0, .5, 3.3), ALONG, 10, False)
    for s in (-1, 1):
        b.ball((s * .19, .49, 3.46), (.065, .05, .07), BLACK, 8)
        a, e = Vector((s * .7, 0, 2.45)), Vector((s * 1.6, .2, 2.95))
        b.cyl(a, e, .05, LOG, .03, 6)
        for q in (-.18, .02, .22):
            b.cyl(e, e + Vector((s * .22, .05, q + .1)), .025, LOG, .012, 5)
    for k in range(6):
        a = -.75 + 1.5 * k / 5
        b.ball((math.sin(a) * .34, .50, 3.18 - .10 * math.cos(a * 1.6)), (.038, .03, .038), BLACK, 6)
    for z in (1.95, 2.3, 2.62):
        b.ball((0, .77 - abs(z - 2.25) * .35, z), (.07, .05, .07), BLACK, 8)
    b.torus((0, 0, 2.90), .53, .13, RED, (.08, 0, 0), 24, 8)
    b.box((.35, .58, 2.55), (.24, .1, .75), RED, (0, .15, 0), .04)
    b.lathe([(.68, 0), (.68, .06), (.42, .08), (.40, .72), (.36, .75)], BLACK, (0, 0, 3.72), (.06, .08, 0), 24)
    b.lathe([(.435, .1), (.43, .24)], RED, (0, 0, 3.72), (.06, .08, 0), 24, False)
    # the Christmas tree beside it (decorations; the tree itself is a pine)
    b.finish(dist=1.2, floor=0)
    export("snowman")
    reset()
    b = Builder("baubles")
    C = [Mat("#d6332a", rough=.12), Mat("#e8b93c", rough=.15, metal=True), Mat("#3a72c4", rough=.12)]
    LIGHTS = [Mat(c, "glow") for c in ("#ffd257", "#ff6a58", "#6fd88a", "#6ab0ff")]
    for i in range(110):
        t = (i + .5) / 110
        a = i * 2.399963
        r = 1.92 * (1 - t) + .12
        z = .9 + 5.1 * t
        (b.ball((math.cos(a) * r, math.sin(a) * r, z), (.13, .13, .13), C[i // 3 % 3], 8) if i % 3 == 0 else b.ball((math.cos(a) * r, math.sin(a) * r, z), (.06, .06, .08), LIGHTS[i % 4], 5))
    star = []
    for i in range(10):
        a = math.pi / 2 + math.tau * i / 10
        q = .5 if i % 2 == 0 else .21
        star.append((math.cos(a) * q, .05, 6.5 + math.sin(a) * q))
    b.poly(star, Mat("#ffd84a", "glow"), .1)
    b.finish(ao=False)
    export("baubles")


# ------------------------------------------------------------------ the Rockies

SIZE = 1000.0           # the map covers -SIZE..SIZE both ways


def vnoise(n, freq, seed):
    """Smooth random hills on an n x n grid."""
    g = np.random.default_rng(seed).random((freq + 3, freq + 3))
    t = np.linspace(0, freq, n, endpoint=False)
    i = t.astype(int)
    f = t - i
    f = f * f * f * (f * (f * 6 - 15) + 10)
    a = g[np.ix_(i, i)] * (1 - f)[None, :] + g[np.ix_(i, i + 1)] * f[None, :]
    c = g[np.ix_(i + 1, i)] * (1 - f)[None, :] + g[np.ix_(i + 1, i + 1)] * f[None, :]
    return a * (1 - f)[:, None] + c * f[:, None]


def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def save_png(path, rgba):
    h, w = rgba.shape[:2]
    im = bpy.data.images.new("x", w, h, alpha=True)
    im.colorspace_settings.name = "Non-Color"
    im.pixels.foreach_set(np.ascontiguousarray(rgba[::-1]).astype(np.float32).ravel())
    im.filepath_raw = path
    im.file_format = "PNG"
    im.save()


def srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x < .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)


def colorado():
    reset()
    N = 1024
    ax = (np.arange(N) + .5) / N * 2 * SIZE - SIZE
    X, Z = np.meshgrid(ax, ax)                      # rows run along Godot's z
    R = np.hypot(X, Z)
    A = np.arctan2(Z, X)
    ridge = np.zeros((N, N))
    amp, tot, w = 1.0, 0.0, 1.0
    for k, f in enumerate((5, 10, 21, 43, 87, 175)):
        n = 1 - np.abs(vnoise(N, f, 40 + k) * 2 - 1)
        n = n * n
        ridge += n * amp * w
        w = np.clip(n * 1.6, 0, 1)
        tot += amp
        amp *= .5
    ridge /= tot
    peaks = .62 + .38 * np.sin(A * 3 + 1.0) * np.sin(A * 5 + .4)
    ring = sstep(230, 640, R) * (1 - .55 * sstep(700, 1000, R))
    H = ring * (60 + 470 * ridge * peaks) + sstep(60, 260, R) * 9 * vnoise(N, 14, 7) + sstep(200, 420, R) * 14
    flat = sstep(12, 45, np.abs(X)) + sstep(100, 180, np.abs(Z))
    H *= np.clip(flat, 0, 1)
    H *= 1 - (1 - sstep(16, 34, np.hypot(X + 24, Z - 34)))
    lake = 1 - sstep(38, 46, np.hypot((X - 105) * .8, Z - 70) + 8 * vnoise(N, 60, 3))
    H = H * (1 - lake) - .2 * lake
    px = 2 * SIZE / N
    gz, gx = np.gradient(H, px)
    ny = 1 / np.sqrt(1 + gx ** 2 + gz ** 2)
    sun = np.array((-.412, .743, .527))
    nl = np.clip((-gx * sun[0] + sun[1] - gz * sun[2]) * ny, 0, 1)
    # shadows cast by the peaks: walk towards the sun
    sh = np.ones((N, N))
    step = 9.0
    for i in range(1, 60):
        dx, dz = sun[0] * step * i / px, sun[2] * step * i / px
        ii = np.clip((np.arange(N) + dz).astype(int), 0, N - 1)
        jj = np.clip((np.arange(N) + dx).astype(int), 0, N - 1)
        sh = np.minimum(sh, 1 - np.clip((H[np.ix_(ii, jj)] - H - sun[1] * step * i) / (2 + i * .5), 0, 1))
    blur = H.copy()
    for s in (4, 9, 20):
        blur = (np.roll(blur, s, 0) + np.roll(blur, -s, 0) + np.roll(blur, s, 1) + np.roll(blur, -s, 1)) / 4
    ao = np.clip(1 + (H - blur) / 60, .55, 1.12)
    fine = vnoise(N, 340, 11) * .6 + vnoise(N, 170, 12) * .4
    strata = .5 + .5 * np.sin(H * .22 + 6 * vnoise(N, 24, 5))
    snow = sstep(.60, .74, ny + (fine - .5) * .22 + (vnoise(N, 40, 9) - .5) * .12)
    rock = np.stack([.27 + .10 * strata, .245 + .085 * strata, .235 + .07 * strata], -1) * (.6 + .8 * fine)[..., None]
    white = np.array((.86, .90, .96))
    col = rock * (1 - snow)[..., None] + white * snow[..., None] * (.92 + .1 * fine)[..., None]
    ice = np.array((.50, .68, .80)) * (.85 + .3 * vnoise(N, 120, 17))[..., None]
    col = col * (1 - lake)[..., None] + ice * lake[..., None]
    light = np.array((1.0, .94, .82)) * (nl * sh * .92)[..., None] + np.array((.30, .37, .50)) * ao[..., None]
    # trees
    rnd = random.Random(5)
    trees = []
    for _ in range(9000):
        x, z = rnd.uniform(-640, 640), rnd.uniform(-640, 640)
        r = math.hypot(x, z)
        i, j = int((z + SIZE) / px), int((x + SIZE) / px)
        if r < 26 or (abs(x) < 17 and abs(z) < 230) or lake[i, j] > .01 or ny[i, j] < .80 or H[i, j] > 135:
            continue
        if math.hypot(x + 20, z - 28) < 19 or (-6 < x < 40 and -30 < z < 24):
            continue
        dens = vnoise_at(x, z)
        if rnd.random() > (.75 if dens > .5 else .12) * (1 if r > 60 else .5):
            continue
        s = rnd.uniform(.8, 1.35)
        trees.append([round(x, 1), round(float(H[i, j]) - .15, 2), round(z, 1), round(s, 2), rnd.randint(0, 1)])
        for k in range(1, 6):                        # its shadow on the snow
            for wd in (-1, 0, 1):
                q = k * 1.9
                a, c = int((z - sun[2] * q * 1.2 + wd * (6 - k) * .35 + SIZE) / px), int((x - sun[0] * q * 1.2 + wd * (6 - k) * .3 + SIZE) / px)
                if 0 <= a < N and 0 <= c < N:
                    light[a, c] = np.minimum(light[a, c], np.array((.42, .48, .60)))
    trees = trees[:1500]
    out = np.concatenate([srgb(col * light), np.ones((N, N, 1))], -1)
    save_png(os.path.join(ROOT, "baked", "colorado_map.png"), out)
    json.dump({"trees": trees}, open(os.path.join(ROOT, "baked", "colorado.json"), "w"))
    # the mesh: fine near the runway, coarser towards the peaks
    rs = [0, 12, 24, 40, 60, 85, 115, 150, 190] + [230 + 770 * (i / 46) ** 1.08 for i in range(47)]
    T = 190
    me = bpy.data.meshes.new("colorado")
    V, F = [(0, 0, 0)], []
    def hat(x, z):
        u, v = (x + SIZE) / px - .5, (z + SIZE) / px - .5
        i, j = int(np.clip(v, 0, N - 2)), int(np.clip(u, 0, N - 2))
        fu, fv = min(1, max(0, u - j)), min(1, max(0, v - i))
        return float((H[i, j] * (1 - fu) + H[i, j + 1] * fu) * (1 - fv) + (H[i + 1, j] * (1 - fu) + H[i + 1, j + 1] * fu) * fv)
    for r in rs[1:]:
        for t in range(T):
            a = math.tau * t / T
            x, z = math.cos(a) * r, math.sin(a) * r
            V.append((x, -z, hat(x, z)))
    for t in range(T):
        F.append((0, 1 + (t + 1) % T, 1 + t))
    for k in range(len(rs) - 2):
        for t in range(T):
            a, c = 1 + k * T + t, 1 + k * T + (t + 1) % T
            F.append((a, c, c + T, a + T))
    me.from_pydata(V, [], F)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if sum(f.normal.z for f in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    for p in me.polygons:
        p.use_smooth = True
    o = bpy.data.objects.new("colorado", me)
    bpy.context.scene.collection.objects.link(o)
    export("colorado")
    print("colorado: %d faces, %d trees, highest %.0f m" % (len(F), len(trees), H.max()))
    puff()


_tn = None


def vnoise_at(x, z):
    global _tn
    if _tn is None:
        _tn = vnoise(256, 22, 77)
    return _tn[int((z + SIZE) / 2000 * 255), int((x + SIZE) / 2000 * 255)]


def puff():
    """One soft cumulus cloud for the plane to swoop past."""
    n = 256
    u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(1, -1, n))
    rnd = random.Random(3)
    h = np.full((n, n), -1.0)
    for i in range(34):
        x = rnd.gauss(0, .36)
        x = max(-.66, min(.66, x))
        y = rnd.uniform(-.28, .42 * (1 - abs(x) * 1.2))
        r = rnd.uniform(.13, .30) * (1 - abs(x) * .5)
        h = np.maximum(h, np.sqrt(np.maximum(0, r * r - (u - x) ** 2 - ((v - y) * 1.1) ** 2)) - 1e-4 + (r * .4) * (((u - x) ** 2 + (v - y) ** 2) < r * r))
    h = np.maximum(h, 0)
    nz = vnoise(n, 14, 1) * .5 + vnoise(n, 30, 2) * .3 + vnoise(n, 62, 3) * .2
    for s in (2, 3, 5):
        h = (np.roll(h, s, 0) + np.roll(h, -s, 0) + np.roll(h, s, 1) + np.roll(h, -s, 1) + h) / 5
    h2 = h + (nz - .5) * .10 * (h > .001)
    gy, gx = np.gradient(h2)
    light = np.clip(.95 + (gx * -.5 + gy * -1.0) * -5, .82, 1.04)
    light = light * (.84 + .16 * sstep(-.35, .15, v))
    a = sstep(.03, .30, h2) * sstep(1.0, .8, np.abs(u)) * sstep(1.0, .8, np.abs(v))
    rgb3 = np.stack([light * .99, light * .995, np.clip(light * 1.01 + .03, 0, 1)], -1)
    save_png(os.path.join(ROOT, "baked", "puff.png"), np.concatenate([np.clip(rgb3, 0, 1), a[..., None]], -1))


ALL = {"plane": plane, "rocket": rocket, "cabin": cabin, "snowman": snowman, "colorado": colorado}
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
for n in (args or ALL):
    ALL[n]()
