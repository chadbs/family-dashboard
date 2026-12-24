# The Bunny Express, as a real little steam railway: a side-tank locomotive with
# working rods, a tender full of carrots, two open-top coaches (so you can see
# the families riding) and a plank wagon for cargo.
#   ./blender/blender.exe -b --factory-startup -P .../tools/blender/train.py -- [loco|tender|coach|wagon]
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

which = sys.argv[sys.argv.index("--") + 1:] or ["loco", "tender", "coach", "wagon"]
random.seed(3)
RED = Mat("#b3231c", rough=.4)
LINE = Mat("#e8c069", rough=.35)
CARROT = Mat("#e8751a", rough=.5)
LEAF = Mat("#4f8a2f", rough=.7)
OAK = Mat("#c99a66", "wood", .6)
DARKOAK = Mat("#8a6242", "wood", .6)
LEATHER = Mat("#7c2f22", rough=.45)


def wheel(name, r, spokes, at, width=.13, weight=False, side=1):
    """A spoked wheel lying on X, pivoting at its own centre."""
    b = Builder(name)
    rot = (0, math.radians(90), 0)
    b.lathe([(r * .84, -width / 2), (r * .97, -width / 2), (r * 1.0, -width / 2 + .02), (r * .985, width / 2 - .03), (r * 1.07, width / 2 - .025), (r * 1.07, width / 2 + .012), (r * .84, width / 2 + .012), (r * .84, -width / 2)], STEEL, rot=(0, math.radians(90 if side < 0 else -90), 0), seg=30, cap=False)
    b.torus((0, 0, 0), r * .82, width * .26, RED, rot, 30, 6)
    b.lathe([(r * .2, -width * .55), (r * .24, -width * .3), (r * .24, width * .3), (r * .2, width * .55)], RED, rot=rot, seg=16)
    b.lathe([(r * .1, -width * .75), (r * .1, width * .75)], STEEL, rot=rot, seg=12)
    for i in range(spokes):
        a = math.tau * i / spokes
        d = Vector((0, math.cos(a), math.sin(a)))
        b.cyl(d * r * .2, d * r * .82, r * .065, RED, r * .05, 6)
    if weight:
        pts = [(0, math.cos(a) * r * .8, math.sin(a) * r * .8) for a in [math.radians(q) for q in range(215, 326, 11)]]
        b.poly([(width * .3 * side, p[1], p[2]) for p in (pts if side > 0 else pts[::-1])], RED, .03)
        b.lathe([(r * .11, 0), (r * .11, .12)], STEEL, (width * .4 * side, 0, r * .42), (0, math.radians(90 * side), 0), 12)
    return b.finish(origin=None, dist=.4), at


def put(pair):
    o, at = pair
    o.location = at
    return o


def rivets(b, a, c, n, r=.014, mat=IRON):
    a, c = Vector(a), Vector(c)
    for i in range(n):
        b.ball(a.lerp(c, i / max(1, n - 1)), (r, r, r), mat, 6)


def bogie(b, y, half=.72):
    for sx in (-1, 1):
        b.box((sx * half * 1.22, y, .42), (.07, 1.35, .2), IRON, bevel=.02)
        for dy in (-.45, .45):
            b.box((sx * half * 1.28, y + dy, .4), (.1, .26, .26), IRON, bevel=.03)
            b.ball((sx * half * 1.36, y + dy, .4), (.05, .08, .08), BRASS, 8)
        for k in range(3):
            b.torus((sx * half * 1.27, y, .28 + k * .05), .07, .018, STEEL, seg=10, ring=5)
    b.box((0, y, .5), (1.5, .3, .12), IRON)


def ends(b, y, z=.78, front=1):
    """Buffers and a hook at one end."""
    for sx in (-.62, .62):
        b.cyl((sx, y, z), (sx, y + .16 * front, z), .07, IRON, seg=10)
        b.lathe([(.15, 0), (.17, .02), (.13, .06), (0, .075)], STEEL, (sx, y + .16 * front, z), (math.radians(-90 * front), 0, 0), 16)
    b.box((0, y + .06 * front, z - .04), (.1, .16, .14), IRON)


# ------------------------------------------------------------------ locomotive
if "loco" in which:
    reset()
    b = Builder("body")
    along = (math.radians(-90), 0, 0)      # lathe along +Y
    # frames, running board, buffer beam
    b.box((0, .05, .72), (1.5, 5.5, .28), BLACK, bevel=.03)
    for sx in (-1, 1):
        b.box((sx * 1.02, .25, 1.02), (.52, 5.1, .06), BLACK, bevel=.015)
        b.box((sx * 1.285, .25, .99), (.03, 5.1, .14), PAINT, bevel=.01)
        b.box((sx * 1.303, .25, .99), (.012, 5.0, .025), LINE, bevel=0)
    b.box((0, 2.83, .8), (2.3, .12, .42), RED, bevel=.02)
    b.box((0, 2.895, .8), (2.16, .012, .3), LINE, bevel=0)
    b.box((0, 2.9, .8), (2.1, .014, .24), RED, bevel=0)
    rivets(b, (-1.08, 2.9, .97), (1.08, 2.9, .97), 13, .016, STEEL)
    ends(b, 2.89, .8)
    # boiler with bands
    b.lathe([(.80, 0), (.80, 2.75)], PAINT, (0, -.75, 1.92), along, 36, cap=False)
    for y in (-.7, -.05, .6, 1.25, 1.88):
        b.lathe([(.80, -.03), (.822, -.025), (.822, .025), (.80, .03)], BRASS, (0, y, 1.92), along, 36, cap=False)
    # smokebox and its door
    b.lathe([(.80, 0), (.845, .02), (.845, .78), (.82, .82), (.70, .84)], BLACK, (0, 1.98, 1.92), along, 36, cap=False)
    b.lathe([(.80, .82), (.80, .84), (.70, .86), (.66, .86), (.63, .9), (.45, .99), (.2, 1.04), (0, 1.05)], BLACK, (0, 1.98, 1.92), along, 36, cap=False)
    for i in range(22):
        a = math.tau * i / 22
        b.ball((math.cos(a) * .755, 2.83, 1.92 + math.sin(a) * .755), (.022, .022, .022), IRON, 6)
    b.lathe([(.1, 0), (.1, .03), (.04, .05), (.04, .12), (0, .13)], BRASS, (0, 3.02, 1.92), along, 14)
    for a in (.6, 2.2):
        b.cyl((0, 3.12, 1.92), (math.cos(a) * .24, 3.12, 1.92 + math.sin(a) * .24), .018, STEEL, seg=6)
    for z in (1.7, 2.14):
        b.box((-.42, 2.93, z), (.62, .035, .07), IRON, bevel=.012)
    # chimney, domes, whistle, bell
    b.lathe([(.36, 0), (.27, .1), (.215, .22), (.205, .72), (.235, .9), (.30, .96), (.31, 1.03), (.27, 1.05), (.22, 1.03), (.2, .7)], BLACK, (0, 2.42, 2.66), seg=26, cap=False)
    b.lathe([(.235, .88), (.305, .95), (.318, 1.0), (.312, 1.045), (.27, 1.06)], BRASS, (0, 2.42, 2.665), seg=26, cap=False)
    b.lathe([(.42, 0), (.33, .06), (.30, .14), (.30, .42), (.26, .56), (.16, .65), (0, .68)], BRASS, (0, .92, 2.66), seg=26, cap=False)
    b.lathe([(.36, 0), (.27, .06), (.25, .12), (.25, .34), (.2, .44), (0, .47)], PAINT, (0, 1.72, 2.67), seg=22, cap=False)
    for sx in (-.09, .09):
        b.lathe([(.05, 0), (.05, .2), (.065, .22), (.065, .26), (.02, .3)], BRASS, (sx, -.35, 2.68), seg=10)
    b.lathe([(.03, 0), (.03, .16), (.055, .17), (.055, .36), (.03, .4)], BRASS, (.3, -.45, 2.62), seg=10)
    b.pipe([(-.16, .28, 2.68), (-.16, .28, 2.92), (.16, .28, 2.92), (.16, .28, 2.68)], .025, BRASS)
    b.lathe([(.025, 0), (.07, -.03), (.09, -.12), (.13, -.19), (.12, -.2)], BRASS, (0, .28, 2.9), seg=14)
    # side tanks with gold lining
    for sx in (-1, 1):
        b.box((sx * 1.0, .1, 1.58), (.46, 2.0, 1.02), PAINT, bevel=.05, seg=2)
        x = sx * 1.236
        for (yy, zz, w, h) in ((.1, 2.0, 1.72, .022), (.1, 1.17, 1.72, .022), (-.76, 1.585, .022, .83), (.96, 1.585, .022, .83)):
            b.box((x, yy, zz), (.012, w, h), LINE, bevel=0)
        b.lathe([(.12, 0), (.12, .06), (.04, .08), (0, .085)], BRASS, (sx * .98, .6, 2.09), seg=14)
        b.pipe([(sx * 1.24, .95, 1.3), (sx * 1.33, .95, 1.3), (sx * 1.33, .95, 1.95), (sx * 1.24, .95, 1.95)], .016, STEEL)
        # handrail along the smokebox, feed pipe, sand pipe
        b.pipe([(sx * .82, 1.15, 2.28), (sx * .82, 2.72, 2.28)], .018, BRASS)
        for y in (1.2, 1.95, 2.68):
            b.ball((sx * .8, y, 2.28), (.035, .03, .035), BRASS, 8)
        b.pipe([(sx * .62, 1.45, 2.42), (sx * .9, 1.45, 2.2), (sx * .93, 1.45, 1.08)], .035, COPPER)
        # cylinders and slide bars
        b.lathe([(.27, 0), (.285, .03), (.285, .76), (.27, .79)], PAINT, (sx * 1.06, 1.72, .68), along, 24)
        b.lathe([(.29, 0), (.29, .05)], BRASS, (sx * 1.06, 2.49, .68), along, 24)
        b.lathe([(.2, 0), (.17, .05), (0, .07)], STEEL, (sx * 1.06, 2.54, .68), along, 18)
        b.box((sx * 1.06, 1.35, .82), (.07, .75, .04), STEEL, bevel=.008)
        b.box((sx * 1.06, 1.35, .54), (.07, .75, .04), STEEL, bevel=.008)
        # steps
        b.box((sx * 1.12, -2.1, .42), (.3, .34, .03), IRON, bevel=.008)
        b.box((sx * 1.0, -2.1, .72), (.03, .3, .6), IRON, bevel=.008)
        # sanding / lamp irons on the running board
        b.box((sx * 1.05, 2.2, 1.13), (.3, .34, .18), BLACK, bevel=.03)
    # cab: four corner posts and panels, so the windows are really open
    W, Y0, Y1, Z0, Z1 = 1.12, -2.45, -.85, 1.05, 3.02
    for sx in (-1, 1):
        x = sx * W
        b.box((x, (Y0 + Y1) / 2, 1.52), (.06, Y1 - Y0, .98), PAINT, bevel=.012)
        for y in (Y0 + .13, Y1 - .13):
            b.box((x, y, 2.5), (.06, .26, 1.02), PAINT, bevel=.012)
        b.box((x, (Y0 + Y1) / 2, 2.93), (.06, Y1 - Y0, .2), PAINT, bevel=.012)
        b.box((x * 1.03, (Y0 + Y1) / 2, 2.02), (.05, Y1 - Y0 - .5, .05), DARKOAK, bevel=.012)
        for (yy, zz, w, h) in ((-1.65, 1.92, 1.36, .02), (-1.65, 1.12, 1.36, .02), (-2.33, 1.52, .02, .8), (-.97, 1.52, .02, .8)):
            b.box((x + sx * .034, yy, zz), (.012, w, h), LINE, bevel=0)
        b.pipe([(x * 1.06, Y0 - .02, 1.2), (x * 1.06, Y0 - .02, 2.3)], .02, BRASS)
    b.box((0, Y1, 1.75), (2.2, .06, 1.4), PAINT, bevel=.012)
    b.box((0, Y1, 2.9), (2.2, .06, .26), PAINT, bevel=.012)
    b.box((0, Y1, 2.6), (.5, .06, .4), PAINT, bevel=.012)
    for sx in (-1, 1):
        b.box((sx * 1.05, Y1, 2.6), (.14, .06, .4), PAINT, bevel=.012)
        b.torus((sx * .62, Y1 + .035, 2.6), .235, .022, BRASS, along, 22, 6)
        b.lathe([(.23, 0), (.23, .01)], GLASS, (sx * .62, Y1 + .02, 2.6), along, 22)
    b.box((0, (Y0 + Y1) / 2, 1.03), (2.2, 1.6, .06), DARKOAK, bevel=.01)
    b.box((0, Y0 + .02, 1.35), (2.2, .06, .66), PAINT, bevel=.012)
    # firebox back with gauges and a warm glow
    b.box((0, Y1 - .12, 1.75), (1.1, .16, 1.3), BLACK, bevel=.04)
    b.box((0, Y1 - .205, 1.42), (.42, .02, .3), Mat("#ff8a2a", "glow", .5), bevel=.01)
    for (x, z) in ((-.28, 2.15), (.28, 2.15), (0, 2.25)):
        b.lathe([(.1, 0), (.1, .03), (.085, .04)], BRASS, (x, Y1 - .2, z), (math.radians(90), 0, 0), 14)
    # curved cab roof
    pts = []
    for i in range(13):
        a = math.radians(-38 + 76 * i / 12)
        pts.append((math.sin(a) * 2.02, 3.02 - 1.6 + math.cos(a) * 2.02 - .3))
    for (x0, z0), (x1, z1) in zip(pts, pts[1:]):
        b.poly([(x0, Y0 - .22, z0), (x1, Y0 - .22, z1), (x1, Y1 + .24, z1), (x0, Y1 + .24, z0)], BLACK, .06)
    for y in (Y0 - .22, Y1 + .24):
        for (x0, z0), (x1, z1) in zip(pts, pts[1:]):
            b.cyl((x0, y, z0 + .03), (x1, y, z1 + .03), .035, PAINT, seg=6)
    # brass headlamp
    b.lathe([(.17, 0), (.2, .04), (.2, .24), (.225, .27), (.225, .3)], BRASS, (0, 2.62, 1.22), along, 22)
    b.lathe([(.19, .29), (.1, .33), (0, .345)], Mat("#fff2c8", "glow", .1), (0, 2.62, 1.22), along, 22)
    b.lathe([(.05, 0), (.07, .08), (.03, .12)], BRASS, (0, 2.74, 1.42), seg=10)
    # cow-catcher
    for i in range(9):
        x = -.88 + i * .22
        b.cyl((x, 2.86, .58), (x * .45, 3.42 - abs(x) * .42, .16), .028, RED, seg=6)
    b.pipe([(-.9, 2.93, .16), (0, 3.44, .15), (.9, 2.93, .16)], .034, RED)
    # number plate: a heart
    b.lathe([(.17, 0), (.17, .02)], BRASS, (1.24, .1, 1.6), (0, math.radians(90), 0), 20)
    b.lathe([(.17, 0), (.17, .02)], BRASS, (-1.24, .1, 1.6), (0, math.radians(-90), 0), 20)
    b.finish(dist=.9, floor=0)
    for i, y in enumerate((1.02, -.2, -1.42)):
        for sx in (-1, 1):
            put(wheel("wheel_drive_%d%s" % (i, "r" if sx > 0 else "l"), .56, 14, (sx * .74, y, .56), weight=True, side=sx))
    for sx in (-1, 1):
        put(wheel("wheel_small_%s" % ("r" if sx > 0 else "l"), .33, 9, (sx * .72, 2.2, .33), side=sx))
        # the rods, as one piece that the game swings round in a circle
        r = Builder("rod_%s" % ("r" if sx > 0 else "l"))
        r.box((0, 0, 0), (.05, 2.62, .12), STEEL, bevel=.015)
        for y in (-1.22, 0, 1.22):
            r.lathe([(.12, 0), (.12, .08)], STEEL, (-.04, y, 0), (0, math.radians(90), 0), 16)
            r.lathe([(.05, 0), (.05, .03)], BRASS, (.04 * sx, y, 0), (0, math.radians(90 * sx), 0), 10)
        o = r.finish(dist=.3)
        o.location = (sx * .94, -.2, .56)
    export("loco")

# ------------------------------------------------------------------ tender of carrots
if "tender" in which:
    reset()
    b = Builder("body")
    b.box((0, 0, .72), (1.9, 3.5, .2), BLACK)
    b.box((0, 0, .85), (2.2, 3.5, .06), DARKOAK, bevel=.01)
    for sx in (-1, 1):
        b.box((sx * 1.06, 0, 1.42), (.07, 3.36, 1.1), PAINT, bevel=.02)
        for (yy, zz, w, h) in ((0, 1.84, 3.0, .022), (0, 1.02, 3.0, .022), (-1.5, 1.43, .022, .84), (1.5, 1.43, .022, .84)):
            b.box((sx * 1.1, yy, zz), (.012, w, h), LINE, bevel=0)
        b.cyl((sx * 1.06, -1.7, 1.99), (sx * 1.06, 1.7, 1.99), .05, BRASS, seg=10)
    for sy in (-1, 1):
        b.box((0, sy * 1.66, 1.42), (2.1, .07, 1.1), PAINT, bevel=.02)
        b.cyl((-1.06, sy * 1.68, 1.99), (1.06, sy * 1.68, 1.99), .05, BRASS, seg=10)
        ends(b, sy * 1.75, .8, sy)
    bogie(b, 1.0)
    bogie(b, -1.0)
    b.box((0, 0, 1.55), (1.98, 3.2, .3), Mat("#5b3a22", rough=1), bevel=.05)
    # a heap of real carrots: fat, ringed, with feathery tops
    for i in range(46):
        x, y = random.uniform(-.8, .8), random.uniform(-1.42, 1.42)
        z = 1.78 + .34 * (1 - (x / 1.05) ** 2) * (1 - (y / 1.75) ** 2) + random.uniform(-.05, .06)
        rot = (random.uniform(1.2, 1.9), random.uniform(-.3, .3), random.random() * math.tau)
        s = random.uniform(.8, 1.15)
        m = Mat(random.choice(["#e8751a", "#ef8424", "#dc6a14"]), rough=.5)
        b.lathe([(0, -.36 * s), (.022 * s, -.33 * s), (.05 * s, -.18 * s), (.085 * s, .04 * s), (.1 * s, .16 * s), (.085 * s, .22 * s), (.02, .235 * s)], m, (x, y, z), rot, 9, cap=False)
        q = Euler(rot).to_matrix()
        for k in range(4):
            d = q @ Vector((random.uniform(-.09, .09), random.uniform(-.09, .09), .24 * s))
            e = q @ Vector((random.uniform(-.2, .2), random.uniform(-.2, .2), .52 * s))
            b.cyl(Vector((x, y, z)) + d * .9, Vector((x, y, z)) + e, .014, LEAF, .03, 5)
    b.finish(dist=.8, floor=0)
    for y in (1.45, .55, -.55, -1.45):
        for sx in (-1, 1):
            put(wheel("wheel_%d%s" % (int(y * 100), "r" if sx > 0 else "l"), .36, 9, (sx * .72, y, .36), side=sx))
    export("tender")

# ------------------------------------------------------------------ open-top coach
if "coach" in which:
    reset()
    b = Builder("body")
    b.box((0, 0, .72), (1.8, 5.0, .2), BLACK)
    b.box((0, 0, .86), (2.3, 5.1, .08), OAK, bevel=.015)
    for i in range(9):                                   # floor boards
        b.box((-1.0 + i * .25, 0, .91), (.235, 4.9, .03), OAK, bevel=.006, vary=.1)
    for sx in (-1, 1):
        b.box((sx * 1.13, 0, 1.17), (.08, 5.1, .52), PAINT, bevel=.025)
        b.box((sx * 1.13, 0, 1.46), (.17, 5.2, .07), DARKOAK, bevel=.025, seg=2)
        for k in range(6):                               # raised panels with gold edges
            y = -2.1 + k * .84
            b.box((sx * 1.175, y, 1.17), (.03, .7, .36), PAINT, bevel=.012)
            for (yy, zz, w, h) in ((y, 1.33, .66, .014), (y, 1.01, .66, .014), (y - .33, 1.17, .014, .33), (y + .33, 1.17, .014, .33)):
                b.box((sx * 1.193, yy, zz), (.01, w, h), LINE, bevel=0)
        b.pipe([(sx * 1.13, -2.5, 1.48), (sx * 1.13, -2.5, 1.78), (sx * 1.13, 2.5, 1.78), (sx * 1.13, 2.5, 1.48)], .026, BRASS, 8)
        for k in range(5):
            b.cyl((sx * 1.13, -1.67 + k * .835, 1.48), (sx * 1.13, -1.67 + k * .835, 1.78), .02, BRASS, seg=8)
        b.box((sx * 1.24, 0, .5), (.2, 1.6, .04), DARKOAK, bevel=.01)
        for y in (-.7, .7):
            b.box((sx * 1.2, y, .68), (.03, .05, .36), IRON, bevel=.005)
    for sy in (-1, 1):
        b.box((0, sy * 2.52, 1.17), (2.2, .08, .52), PAINT, bevel=.025)
        b.box((0, sy * 2.52, 1.46), (2.34, .17, .07), DARKOAK, bevel=.025, seg=2)
        ends(b, sy * 2.56, .8, sy)
    bogie(b, 1.6)
    bogie(b, -1.6)
    for y in (1.5, -.1, -1.7):                           # buttoned leather benches
        b.box((0, y, 1.08), (1.9, .56, .3), DARKOAK, bevel=.02)
        b.box((0, y, 1.27), (1.86, .6, .12), LEATHER, bevel=.05, seg=2)
        b.box((0, y - .33, 1.5), (1.86, .11, .5), LEATHER, (math.radians(-9), 0, 0), .045, 2)
        b.cyl((-.95, y - .38, 1.77), (.95, y - .38, 1.77), .04, DARKOAK, seg=8)
        for k in range(6):
            b.ball((-.78 + k * .312, y - .275, 1.54), (.02, .012, .02), BRASS, 6)
    # little lanterns at the corners
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.cyl((sx * 1.13, sy * 2.5, 1.48), (sx * 1.13, sy * 2.5, 2.2), .03, BRASS, seg=8)
            b.lathe([(.05, 0), (.075, .03), (.075, .17), (.09, .19), (.03, .26)], BRASS, (sx * 1.13, sy * 2.5, 2.2), seg=10)
            b.lathe([(.078, .04), (.078, .16)], Mat("#ffe2a0", "glow", .2), (sx * 1.13, sy * 2.5, 2.2), seg=10, cap=False)
    b.finish(dist=.9, floor=0)
    for y in (2.05, 1.15, -1.15, -2.05):
        for sx in (-1, 1):
            put(wheel("wheel_%d%s" % (int(y * 100), "r" if sx > 0 else "l"), .36, 9, (sx * .72, y, .36), side=sx))
    export("coach")

# ------------------------------------------------------------------ plank wagon
if "wagon" in which:
    reset()
    b = Builder("body")
    b.box((0, 0, .72), (1.8, 4.3, .2), BLACK)
    for i in range(9):
        b.box((-.98 + i * .245, 0, .86), (.235, 4.3, .06), OAK, bevel=.008, vary=.12)
    for k in range(4):
        z = 1.02 + k * .235
        for sx in (-1, 1):
            b.box((sx * 1.1, 0, z), (.06, 4.3, .22), OAK, bevel=.012, vary=.12)
        for sy in (-1, 1):
            b.box((0, sy * 2.14, z), (2.2, .06, .22), OAK, bevel=.012, vary=.12)
    for sx in (-1, 1):
        for y in (-2.05, -.7, .7, 2.05):
            b.box((sx * 1.145, y, 1.35), (.03, .1, .98), IRON, bevel=.008)
            for z in (.98, 1.22, 1.45, 1.69):
                b.ball((sx * 1.165, y, z), (.02, .025, .025), IRON, 6)
    for sy in (-1, 1):
        for x in (-.75, .75):
            b.box((x, sy * 2.18, 1.35), (.1, .03, .98), IRON, bevel=.008)
        ends(b, sy * 2.16, .8, sy)
    bogie(b, 1.35)
    bogie(b, -1.35)
    b.finish(dist=.8, floor=0)
    for y in (1.8, .9, -.9, -1.8):
        for sx in (-1, 1):
            put(wheel("wheel_%d%s" % (int(y * 100), "r" if sx > 0 else "l"), .36, 9, (sx * .72, y, .36), side=sx))
    export("wagon")
