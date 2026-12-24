# The island's buildings: four family houses, Grandma's stone cottage, the
# barn and silo, the ice cream shop and the station shelter. Front faces +Y.
#   ./blender/blender.exe -b --factory-startup -P .../tools/blender/town.py
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

TRIM = Mat("#f4f1ea", rough=.5)
STONE = Mat("#ffffff", "stone", .85)
BRICK = Mat("#ffffff", "brick", .85)
PANE = Mat("#5d7f93", rough=.05)
DECK = Mat("#b59b7c", "wood", .7)
LEAFY = Mat("#4c7a30", rough=.8)


def siding(h):
    return Mat(h, "siding", .6)


def shingle(h):
    return Mat(h, "shingle", .85)


def window(b, x, y, z, w, h, face=(0, 1), shutters=None, box=False, panes=2):
    """A sash window on a wall; face is the outward direction in plan."""
    fx, fy = face
    s = Vector((-fy, fx, 0)) if fy == 0 else Vector((1, 0, 0))
    o = Vector((fx, fy, 0))
    rz = 0 if fx == 0 else math.radians(90)

    def bx(du, dz, ww, hh, out, th, m, bev=.01):
        b.box(Vector((x, y, z)) + s * du + o * out + Vector((0, 0, dz)), (ww, th, hh), m, (0, 0, rz), bev)
    bx(0, 0, w, h, .0, .06, PANE, 0)
    t = .09
    bx(0, h / 2 + t / 2, w + t * 2.6, t * 1.2, .05, .1, TRIM)
    bx(0, -h / 2 - t / 2, w + t * 2.8, t, .08, .16, TRIM)
    for q in (-1, 1):
        bx(q * (w / 2 + t / 2), 0, t, h, .045, .09, TRIM)
    bx(0, 0, w, .05, .04, .06, TRIM, .004)
    for k in range(1, panes):
        bx(-w / 2 + w * k / panes, 0, .035, h, .035, .05, TRIM, 0)
    if shutters:
        for q in (-1, 1):
            bx(q * (w / 2 + t + .19), 0, .3, h + .1, .05, .05, shutters, .012)
            for k in range(6):
                bx(q * (w / 2 + t + .19), -h / 2 + h * (k + .5) / 6, .22, .05, .08, .03, shutters, .008)
    if box:
        bx(0, -h / 2 - .22, w + .25, .2, .17, .22, DECK, .02)
        for k in range(7):
            u = -w / 2 + w * k / 6
            c = Vector((x, y, z)) + s * u + o * .18 + Vector((0, 0, -h / 2 - .08))
            b.ball(c, (.12, .12, .1), LEAFY, 6)
            b.ball(c + Vector((0, 0, .1)), (.06, .06, .05), Mat(random.choice(["#e2445c", "#f3b431", "#f7f2ef", "#c05bd0"]), rough=.6), 6)


def door(b, x, y, z, col, w=.95, h=2.05):
    b.box((x, y + .02, z + h / 2), (w, .08, h), col, bevel=.015)
    for dz in (.52, 1.42):
        for dx in (-.21, .21):
            b.box((x + dx * w / .95, y + .065, z + dz), (.3, .03, .62), col, bevel=.02)
    for q in (-1, 1):
        b.box((x + q * (w / 2 + .07), y + .04, z + h / 2), (.13, .12, h + .1), TRIM, bevel=.012)
    b.box((x, y + .05, z + h + .1), (w + .36, .16, .16), TRIM, bevel=.02)
    b.ball((x + w * .38, y + .1, z + 1.0), (.04, .04, .04), BRASS, 8)


def gable(b, cx, cy, w, d, z, rise, wall, roof, over=.42, axis="x"):
    """Gable roof with its ridge along axis; fills the end walls. w,d are the footprint."""
    def P(u, v, h):                     # u along ridge, v across
        return Vector((cx + (u if axis == "x" else v), cy + (v if axis == "x" else -u), z + h))
    L, S = (w, d) if axis == "x" else (d, w)
    k = rise / (S / 2)
    for e in (-1, 1):
        pts = [P(e * L / 2, -S / 2, 0), P(e * L / 2, S / 2, 0), P(e * L / 2, 0, rise)]
        b.poly(pts if e > 0 else pts[::-1], wall)
    for s in (-1, 1):
        v1 = s * (S / 2 + over)
        a = [P(-L / 2 - over, 0, rise + .03), P(L / 2 + over, 0, rise + .03), P(L / 2 + over, v1, -over * k + .03), P(-L / 2 - over, v1, -over * k + .03)]
        n = (a[1] - a[0]).cross(a[2] - a[0])
        b.poly(a if n.z > 0 else a[::-1], roof, .1)
        # white bargeboards and a gutter
        for e in (-1, 1):
            p0, p1 = P(e * (L / 2 + over), 0, rise + .06), P(e * (L / 2 + over), v1, -over * k + .06)
            m = (p0 + p1) / 2
            dv = p1 - p0
            ang = math.atan2(dv.z, math.hypot(dv.x, dv.y))
            if axis == "x":
                b.box(m, (.05, dv.length + .06, .2), TRIM, (ang if s > 0 else -ang, 0, 0), .008)
            else:
                b.box(m, (dv.length + .06, .05, .2), TRIM, (0, -ang if (dv.x > 0) else ang, 0), .008)
        q0, q1 = P(-L / 2 - over, v1, -over * k + .02), P(L / 2 + over, v1, -over * k + .02)
        b.cyl(q0, q1, .06, TRIM, seg=6)
    b.cyl(P(-L / 2 - over, 0, rise + .15), P(L / 2 + over, 0, rise + .15), .07, roof, seg=6)


def chimney(b, x, y, z0, z1):
    b.box((x, y, (z0 + z1) / 2), (.7, .7, z1 - z0), BRICK, bevel=0)
    b.box((x, y, z1), (.84, .84, .14), Mat("#a89f92", rough=.9), bevel=.02)
    b.lathe([(.16, 0), (.18, .1), (.14, .4), (.16, .44)], Mat("#a8583c", rough=.8), (x, y, z1 + .05), seg=10)


def corner_boards(b, w, d, z0, z1, cx=0, cy=0):
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box((cx + sx * w / 2, cy + sy * d / 2, (z0 + z1) / 2), (.16, .16, z1 - z0), TRIM, bevel=.01)


def porch(b, x0, x1, y, depth, z, col, roof, steps_x):
    b.box(((x0 + x1) / 2, y + depth / 2, z - .06), (x1 - x0, depth, .12), DECK, bevel=.01)
    n = max(2, int((x1 - x0) / 1.9) + 1)
    for i in range(n):
        x = x0 + .12 + (x1 - x0 - .24) * i / (n - 1)
        b.box((x, y + depth - .12, z + 1.2), (.13, .13, 2.4), TRIM, bevel=.02)
        b.box((x, y + depth - .12, z + .12), (.2, .2, .24), TRIM, bevel=.015)
        b.box((x, y + depth - .12, z + 2.33), (.2, .2, .12), TRIM, bevel=.015)
        if i < n - 1:
            xb = x + (x1 - x0 - .24) / (n - 1)
            if not (x - .2 < steps_x < xb + .2 and abs(steps_x - (x + xb) / 2) < 1.0):
                b.box(((x + xb) / 2, y + depth - .12, z + .85), (xb - x, .07, .07), TRIM, bevel=.01)
                b.box(((x + xb) / 2, y + depth - .12, z + .15), (xb - x, .05, .05), TRIM, bevel=0)
                m = int((xb - x) / .17)
                for k in range(1, m):
                    b.box((x + (xb - x) * k / m, y + depth - .12, z + .5), (.04, .04, .68), TRIM, bevel=0)
    b.box(((x0 + x1) / 2, y + depth - .12, z + 2.5), (x1 - x0 + .1, .16, .2), TRIM, bevel=.012)
    a = [(x0 - .3, y - .02, z + 3.15), (x0 - .3, y + depth + .28, z + 2.55), (x1 + .3, y + depth + .28, z + 2.55), (x1 + .3, y - .02, z + 3.15)]
    b.poly([Vector(p) for p in a], roof, .1)
    for k in range(3):
        b.box((steps_x, y + depth + .16 + k * .28, z - .16 - k * .19), (1.5, .3, .18), DECK, bevel=.012)


def house(name, wall, roof, shut, doorc, w=6.6, d=5.4, storeys=2, wing=0, seed=1):
    reset()
    random.seed(seed)
    b = Builder(name)
    W, R, S, D = siding(wall), shingle(roof), Mat(shut, rough=.55), Mat(doorc, rough=.35)
    base, fl = .5, 2.75
    top = base + fl * storeys
    b.box((0, 0, base / 2 - .3), (w + .1, d + .1, base + .6), STONE, bevel=0)
    b.box((0, 0, (base + top) / 2), (w, d, top - base), W, bevel=0)
    b.box((0, 0, base + .04), (w + .1, d + .1, .14), TRIM, bevel=.01)
    b.box((0, 0, top - .08), (w + .08, d + .08, .2), TRIM, bevel=.01)
    corner_boards(b, w, d, base, top)
    gable(b, 0, 0, w, d, top, d * .36, W, R)
    f = d / 2
    if storeys == 2:
        for x in (-w * .32, 0, w * .32):
            window(b, x, f, base + fl + 1.45, .95, 1.35, shutters=S if x else None, box=x == 0)
    for x in (-w * .33, w * .33):
        window(b, x, f, base + 1.5, 1.0, 1.4, shutters=S)
    door(b, 0, f, base, D)
    porch(b, -w / 2, w / 2, f, 1.7, base, None, R, 0)
    for z in ([base + 1.5] + ([base + fl + 1.45] if storeys == 2 else [])):
        for y in (-d * .22, d * .22):
            for s in (-1, 1):
                if wing and s == wing and z < 3:
                    continue
                window(b, s * w / 2, y, z, .9, 1.3, (s, 0))
        for x in (-w * .28, w * .28):
            window(b, x, -f, z, .95, 1.3, (0, -1))
    # a dormer in the roof
    dz = top + .55
    b.box((0, f - .95, dz + .3), (1.5, 1.6, 1.5), W, bevel=0)
    window(b, 0, f - .15, dz + .4, .75, .85)
    gable(b, 0, f - .95, 1.5, 1.6, dz + 1.05, .6, W, R, .18, "y")
    chimney(b, w * .33, -d * .16, top, top + d * .36 + .75)
    if wing:
        cx = wing * (w / 2 + 1.9)
        b.box((cx, -.5, base / 2 - .3), (3.9, d - 1.1, base + .6), STONE, bevel=0)
        b.box((cx, -.5, base + 1.3), (3.8, d - 1.2, 2.6), W, bevel=0)
        corner_boards(b, 3.8, d - 1.2, base, base + 2.6, cx, -.5)
        gable(b, cx, -.5, 3.8, d - 1.2, base + 2.6, 1.35, W, R, .35, "y")
        window(b, cx, -.5 + (d - 1.2) / 2, base + 1.45, 1.5, 1.3, shutters=S, box=True, panes=3)
        window(b, cx + wing * 1.9, -.5, base + 1.45, 1.1, 1.3, (wing, 0))
    # shrubs along the foundation
    for i in range(9):
        a = random.choice([-1, 1])
        x = a * (w / 2 - .1 + random.uniform(.3, .6))
        y = random.uniform(-d / 2, d / 2 - .3)
        if wing and a == wing:
            continue
        r = random.uniform(.3, .5)
        b.ball((x, y, r * .7), (r, r, r * .85), LEAFY, 8)
    b.finish(dist=1.6, floor=0, rays=20)
    export(name)


def cottage():
    reset()
    random.seed(4)
    b = Builder("cottage")
    w, d, top = 7.2, 5.6, 2.9
    R = shingle("#7d6a5c")
    PL = Mat("#efe3cc", "plaster", .85)
    S = Mat("#5c7a94", rough=.55)
    b.box((0, 0, .5), (w + .2, d + .2, 1.6), STONE, bevel=0)
    b.box((0, 0, 2.1), (w, d, 1.7), PL, bevel=0)
    BEAM = Mat("#5b4534", "wood", .75)
    for x in (-w / 2, -w / 6, w / 6, w / 2):
        for s in (-1, 1):
            b.box((x, s * d / 2, 2.1), (.18, .1, 1.7), BEAM, bevel=.015)
    for s in (-1, 1):
        b.box((0, s * d / 2, 1.33), (w, .12, .16), BEAM, bevel=.015)
        b.box((0, s * d / 2, 2.88), (w, .12, .16), BEAM, bevel=.015)
        b.box((s * w / 2, 0, 1.33), (.12, d, .16), BEAM, bevel=.015)
    gable(b, 0, 0, w, d, top, 2.7, PL, R, .55)
    f = d / 2
    door(b, 0, f + .06, .35, Mat("#7a3b2c", "wood", .5), 1.0, 2.0)
    for x in (-2.3, 2.3):
        window(b, x, f + .05, 1.95, 1.15, 1.05, shutters=S, box=True, panes=3)
        window(b, x, -f - .05, 1.95, 1.0, 1.0, (0, -1))
    for s in (-1, 1):
        window(b, s * (w / 2 + .05), 0, 1.95, 1.0, 1.0, (s, 0))
        window(b, s * (w / 2 + .02), 0, 3.9, .8, .9, (s, 0))
        b.box((s * 2.0, f - .55, 3.75), (1.35, 1.5, 1.2), PL, bevel=0)
        window(b, s * 2.0, f + .2, 3.85, .75, .75)
        gable(b, s * 2.0, f - .55, 1.35, 1.5, 4.35, .55, PL, R, .2, "y")
    b.box((-w / 2 - .25, -.6, 2.9), (.9, 1.3, 6.4), STONE, bevel=0)
    b.box((-w / 2 - .25, -.6, 6.15), (1.05, 1.45, .16), Mat("#a89f92", rough=.9), bevel=.02)
    # little gabled porch
    for s in (-1, 1):
        b.box((s * .95, f + 1.1, 1.35), (.14, .14, 2.3), BEAM, bevel=.02)
    gable(b, 0, f + .62, 2.1, 1.3, 2.5, .75, PL, R, .2, "y")
    b.box((0, f + .8, .1), (2.4, 1.7, .3), STONE, bevel=.03)
    # climbing roses round the door, lavender along the wall
    for i in range(46):
        t = random.random() * math.pi
        x, z = math.cos(t) * 1.25 + random.gauss(0, .1), .8 + math.sin(t) * 2.0 + random.gauss(0, .1)
        b.ball((x, f + .2 + random.uniform(0, .12), z), (.13, .09, .12), LEAFY, 6)
        if i % 2:
            b.ball((x, f + .32, z), (.07, .05, .07), Mat(random.choice(["#e85a7a", "#f6b7c6", "#d93a57"]), rough=.6), 6)
    b.finish(dist=1.6, floor=0, rays=20)
    export("cottage")


def barn():
    reset()
    random.seed(8)
    b = Builder("barn")
    RD = siding("#a5332a")
    R = shingle("#6d6a68")
    w, d = 9.6, 8.0                   # front gable faces +Y
    b.box((0, 0, .1), (w + .2, d + .2, .8), STONE, bevel=0)
    b.box((0, 0, 2.35), (w, d, 4.1), RD, bevel=0)
    corner_boards(b, w, d, .5, 4.4)
    # gambrel roof
    prof = [(-w / 2, 4.4), (-w * .34, 7.0), (0, 8.5), (w * .34, 7.0), (w / 2, 4.4)]
    for s in (-1, 1):
        pts = [Vector((x, s * d / 2, z)) for x, z in prof]
        b.poly(pts[::-1] if s > 0 else pts, RD)
        for (x0, z0), (x1, z1) in zip(prof, prof[1:]):
            m = Vector(((x0 + x1) / 2, s * (d / 2 + .5), (z0 + z1) / 2 + .06))
            b.box(m, (math.hypot(x1 - x0, z1 - z0) + .1, .07, .26), TRIM, (0, -math.atan2(z1 - z0, x1 - x0), 0), .01)
    ext = [(-w / 2 - .45, 3.65)] + prof[1:4] + [(w / 2 + .45, 3.65)]
    for (x0, z0), (x1, z1) in zip(ext, ext[1:]):
        b.poly([Vector((x0, -d / 2 - .5, z0)), Vector((x1, -d / 2 - .5, z1)), Vector((x1, d / 2 + .5, z1)), Vector((x0, d / 2 + .5, z0))], R, .12)
    f = d / 2 + .02
    for s in (-1, 1):                  # big cross-braced doors
        x = s * 1.05
        b.box((x, f, 2.0), (2.0, .1, 3.0), RD, bevel=.01)
        for (dx, dz, ww, hh) in ((0, 1.45, 2.0, .18), (0, -1.45, 2.0, .18), (-.92, 0, .18, 3.0), (.92, 0, .18, 3.0), (0, 0, 2.0, .16)):
            b.box((x + dx, f + .07, 2.0 + dz), (ww, .06, hh), TRIM, bevel=.01)
        for q in (-1, 1):
            b.box((x, f + .065, 2.0 + q * .72), (2.1, .05, .15), TRIM, (0, math.radians(38 * q * s), 0), .005)
    b.box((0, f + .05, 3.72), (4.9, .1, .12), IRON, bevel=.01)
    window(b, 0, f, 6.2, 1.3, 1.3, panes=2)
    for x in (-3.5, 3.5):
        window(b, x, f, 2.6, .9, 1.1)
    for s in (-1, 1):
        for y in (-2.4, 0, 2.4):
            window(b, s * w / 2, y, 2.6, .9, 1.0, (s, 0))
    b.box((0, d / 2 + .6, 8.05), (.16, 1.4, .16), DECK, bevel=.01)
    # cupola and weathervane
    b.box((0, 0, 8.9), (1.1, 1.1, 1.1), TRIM, bevel=.01)
    for a in range(4):
        q = math.radians(90 * a)
        for k in range(5):
            b.box((math.sin(q) * .56, math.cos(q) * .56, 8.6 + k * .16), (.8, .05, .06), DECK, (0, 0, -q), 0)
    b.lathe([(.95, 0), (.5, .5), (0, .95)], R, (0, 0, 9.45), seg=4)
    b.cyl((0, 0, 10.3), (0, 0, 11.3), .03, IRON)
    b.box((0, .1, 11.0), (.03, .9, .05), IRON, bevel=0)
    b.ball((0, .1, 11.2), (.04, .3, .16), IRON, 8)
    # silo
    b.lathe([(1.7, 0), (1.7, 9.2)], Mat("#d9d6cf", "plaster", .6), (7.0, -1.6, 0), seg=28)
    for k in range(9):
        b.lathe([(1.7, -.04), (1.75, 0), (1.7, .04)], STEEL, (7.0, -1.6, .8 + k), seg=28, cap=False)
    b.lathe([(1.78, 0), (1.65, .6), (1.2, 1.2), (.6, 1.55), (0, 1.68)], STEEL, (7.0, -1.6, 9.2), seg=28)
    for s in (-.2, .2):
        b.cyl((7.0 + s, .16, .5), (7.0 + s, .16, 9.4), .03, IRON, seg=5)
    for k in range(20):
        b.cyl((6.8, .16, .8 + k * .43), (7.2, .16, .8 + k * .43), .02, IRON, seg=4)
    # hay bales by the door
    HAY = Mat("#cfae5a", "wood", .95)
    for (x, y, z, r) in ((-3.7, 5.1, .4, .1), (-2.6, 5.4, .4, -.2), (-3.2, 5.2, 1.15, .05)):
        b.box((x, y, z), (1.1, .75, .72), HAY, (0, 0, r), .06)
        for dx in (-.28, .28):
            b.box((x + dx, y, z), (.03, .78, .75), Mat("#8a5a2a", rough=.9), (0, 0, r), 0)
    b.finish(dist=2.0, floor=0, rays=20)
    export("barn")


def shop():
    reset()
    random.seed(12)
    b = Builder("shop")
    W = siding("#f6e3df")
    PINK, MINT = Mat("#e887a4", rough=.45), Mat("#9fd6c4", rough=.45)
    w, d, h = 8.4, 5.6, 3.7
    b.box((0, 0, .1), (w + .2, d + .2, .6), BRICK, bevel=0)
    b.box((0, 0, .4 + h / 2), (w, d, h), W, bevel=0)
    corner_boards(b, w, d, .4, h + .4)
    b.box((0, 0, h + .55), (w + .5, d + .5, .3), TRIM, bevel=.05)
    b.box((0, 0, h + .85), (w + .25, d + .25, .35), PINK, bevel=.04)
    f = d / 2
    window(b, -2.4, f, 1.85, 2.5, 1.7, panes=3, box=True)
    window(b, 2.4, f, 1.85, 2.5, 1.7, panes=3, box=True)
    door(b, 0, f, .4, MINT, 1.1, 2.2)
    for s in (-1, 1):
        window(b, s * w / 2, 0, 2.0, 1.6, 1.4, (s, 0), panes=3)
    n = 14                             # striped canvas awning with a scalloped edge
    for i in range(n):
        x0, x1 = -w / 2 + w * i / n, -w / 2 + w * (i + 1) / n
        m = PINK if i % 2 else TRIM
        b.poly([Vector((x0, f + .05, 3.5)), Vector((x0, f + 1.55, 2.85)), Vector((x1, f + 1.55, 2.85)), Vector((x1, f + .05, 3.5))], m, .03)
        b.box(((x0 + x1) / 2, f + 1.56, 2.74), (w / n, .03, .2), m, bevel=0)
        b.ball(((x0 + x1) / 2, f + 1.56, 2.64), (w / n / 2, .018, .13), m, 10)
    for x in (-w / 2 + .1, w / 2 - .1):
        b.cyl((x, f + .05, 2.6), (x, f + 1.5, 2.85), .03, IRON, seg=6)
    # the giant cone: waffle, two scoops, drips, sprinkles, cherry
    c = Vector((0, .6, h + 1.0))
    WAF = Mat("#d79a4e", rough=.6)
    b.lathe([(.12, 0), (1.25, 3.0), (1.32, 3.1), (1.2, 3.15)], WAF, c, seg=28)
    for i in range(14):
        a = math.tau * i / 14
        for s in (-1, 1):
            pts = []
            for k in range(8):
                t = k / 7
                r = .13 + 1.13 * t
                q = a + s * t * 1.5
                pts.append(c + Vector((math.cos(q) * r, math.sin(q) * r, 3.0 * t)))
            for p, q in zip(pts, pts[1:]):
                b.cyl(p, q, .035, Mat("#b87a34", rough=.6), seg=4)
    st = Mat("#f29ab4", rough=.35)
    b.ball(c + Vector((0, 0, 3.75)), (1.42, 1.42, 1.15), st, 26)
    for i in range(13):
        a = math.tau * i / 13
        b.ball(c + Vector((math.cos(a) * 1.22, math.sin(a) * 1.22, 3.2 - .1 * (i % 3))), (.34, .34, .3 + .1 * (i % 3)), st, 10)
    va = Mat("#fbeecb", rough=.35)
    b.ball(c + Vector((.1, 0, 5.05)), (1.12, 1.12, .98), va, 24)
    for i in range(11):
        a = math.tau * i / 11
        b.ball(c + Vector((.1 + math.cos(a) * .95, math.sin(a) * .95, 4.65 - .07 * (i % 3))), (.28, .28, .26), va, 10)
    for i in range(60):
        d_ = rvec()
        p = c + Vector((.1, 0, 5.05)) + Vector((d_.x * 1.13, d_.y * 1.13, abs(d_.z) * .99))
        b.cyl(p, p + rvec() * .13, .025, Mat(random.choice(["#e23b4e", "#3d8fe0", "#f5c02c", "#57b857", "#ffffff"]), rough=.4), seg=5)
    b.ball(c + Vector((.1, 0, 6.15)), (.24, .24, .23), Mat("#c4122b", rough=.12), 14)
    b.pipe([c + Vector((.1, 0, 6.35)), c + Vector((.2, .05, 6.65)), c + Vector((.42, .1, 6.8))], .022, Mat("#5c7a34", rough=.6), 5)
    # tables under parasols
    for i, x in enumerate((-4.2, 0, 4.2)):
        y = f + 4.2
        b.lathe([(.35, 0), (.05, .05), (.05, .68), (.55, .7), (.55, .74)], TRIM, (x, y, 0), seg=16)
        b.cyl((x, y, .7), (x, y, 2.7), .03, TRIM, seg=6)
        col = [PINK, MINT, Mat("#f3cf63", rough=.5)][i]
        for k in range(8):
            a0, a1 = math.tau * k / 8, math.tau * (k + 1) / 8
            b.poly([Vector((x, y, 2.8)), Vector((x + math.cos(a0) * 1.5, y + math.sin(a0) * 1.5, 2.25)), Vector((x + math.cos(a1) * 1.5, y + math.sin(a1) * 1.5, 2.25))], col if k % 2 else TRIM, .02)
        for s in (-1, 1):
            b.lathe([(.24, 0), (.24, .05)], DECK, (x + s * .95, y, .45), seg=12)
            for q in range(4):
                a = math.radians(45 + 90 * q)
                b.cyl((x + s * .95 + math.cos(a) * .17, y + math.sin(a) * .17, .46), (x + s * .95 + math.cos(a) * .24, y + math.sin(a) * .24, 0), .018, IRON, seg=4)
    b.finish(dist=1.6, floor=0, rays=20)
    export("shop")


def rvec():
    return Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized()


def shelter():
    """Station shelter, 11 m long: open front (+Y, the train side), painted woodwork the game recolours."""
    reset()
    random.seed(2)
    b = Builder("shelter")
    R = shingle("#5f6a72")
    L, D = 11.0, 2.6
    for x in (-5, -2.5, 0, 2.5, 5):
        b.lathe([(.14, 0), (.14, .25), (.08, .32), (.075, 2.5), (.12, 2.6)], PAINT, (x, 1.0, 0), seg=12)
        for s in (-1, 1):             # curly iron brackets
            if abs(x + s * .7) > 5.4:
                continue
            for k in range(5):
                a0, a1 = math.radians(90 * k / 5), math.radians(90 * (k + 1) / 5)
                b.cyl((x + s * (.75 - .75 * math.cos(a0)) , 1.0, 1.95 + .75 * math.sin(a0) * .85), (x + s * (.75 - .75 * math.cos(a1)), 1.0, 1.95 + .75 * math.sin(a1) * .85), .022, IRON, seg=5)
    W = siding("#f1e6d2")
    b.box((0, -.95, 1.3), (L - .4, .12, 2.6), W, bevel=0)
    for x in (-3.6, 0, 3.6):
        window(b, x, -.88, 1.65, 1.4, 1.1, panes=3)
        window(b, x, -1.02, 1.65, 1.4, 1.1, (0, -1), panes=3)
    b.box((0, -.86, .55), (L - .4, .08, .12), PAINT, bevel=.015)
    b.box((0, 1.0, 2.68), (L, .16, .18), PAINT, bevel=.02)
    gable(b, 0, 0, L, D, 2.7, .95, W, R, .45)
    for i in range(37):               # the scalloped valance every old station has
        x = -L / 2 - .4 + (L + .8) * i / 36
        b.box((x, D / 2 + .42, 2.28), (.2, .035, .3), PAINT if i % 2 else TRIM, bevel=0)
        b.ball((x, D / 2 + .42, 2.13), (.1, .018, .09), PAINT if i % 2 else TRIM, 8)
    # benches, clock, flower tubs, luggage
    for x in (-3.0, 3.0):
        for k in range(4):
            b.box((x, -.62 + k * .13, .48), (2.2, .1, .05), DECK, bevel=.01)
        for k in range(3):
            b.box((x, -.75, .68 + k * .15), (2.2, .05, .1), DECK, (math.radians(-10), 0, 0), .01)
        for s in (-1, 1):
            b.box((x + s * .95, -.45, .24), (.07, .5, .48), IRON, bevel=.02)
    b.lathe([(.34, 0), (.36, .03), (.36, .1), (.32, .13)], IRON, (0, 1.2, 2.2), (math.radians(-90), 0, 0), 24)
    b.lathe([(.31, .125), (0, .13)], TRIM, (0, 1.2, 2.2), (math.radians(-90), 0, 0), 24)
    b.box((0, 1.34, 2.27), (.03, .01, .17), BLACK, bevel=0)
    b.box((.07, 1.34, 2.2), (.17, .01, .03), BLACK, bevel=0)
    for x in (-5.0, 5.0):
        b.lathe([(.3, 0), (.38, .5), (.42, .52), (.4, .56), (.34, .5)], DECK, (x, 1.35, 0), seg=14)
        for k in range(16):
            a, r = random.random() * 6.28, random.random() * .33
            p = Vector((x + math.cos(a) * r, 1.35 + math.sin(a) * r, .62 + random.uniform(0, .16)))
            b.ball(p, (.12, .12, .1), LEAFY, 6)
            if k % 2:
                b.ball(p + Vector((0, 0, .1)), (.07, .07, .05), Mat(random.choice(["#e2445c", "#f3b431", "#ffffff"]), rough=.6), 6)
    for (x, y, sx, sz, c) in ((-.9, -.4, .7, .45, "#7a4a2b"), (-.25, -.45, .5, .36, "#3f5f4a"), (-.75, -.42, .5, .3, "#9b3b34")):
        z = sz / 2 + (.45 if c == "#9b3b34" else 0)
        b.box((x, y, z), (sx, .28, sz), Mat(c, rough=.5), bevel=.04, seg=2)
        for s in (-1, 1):
            b.box((x + s * sx * .3, y, z), (.05, .3, sz + .02), Mat("#caa46a", rough=.5), bevel=.005)
    b.finish(dist=1.4, floor=0, rays=20)
    export("shelter")


only = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
jobs = {
    "house1": lambda: house("house1", "#dfe6e8", "#4d5863", "#2f4a66", "#a33b2e", seed=1),
    "house2": lambda: house("house2", "#efe0b8", "#6b5344", "#4f6b4a", "#4f6b4a", 6.2, 5.2, 2, 1, 2),
    "house3": lambda: house("house3", "#c9d8c4", "#5a5550", "#f4f1ea", "#d8a531", 7.2, 5.6, 1, -1, 3),
    "house4": lambda: house("house4", "#c4685a", "#474b52", "#f4f1ea", "#2f4a66", 6.0, 5.4, 2, 0, 4),
    "cottage": cottage, "barn": barn, "shop": shop, "shelter": shelter,
}
for k, j in jobs.items():
    if not only or k in only:
        j()
