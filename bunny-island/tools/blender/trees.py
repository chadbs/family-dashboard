# Trees and plants: real branch skeletons carrying the leafy twigs rendered by
# textures.py. Each comes as NAME.glb (near) and NAME_far.glb (a handful of
# bigger cards for the distance). Everything uses the one plants.png sheet.
#   ./blender/blender.exe -b --factory-startup -P .../tools/blender/trees.py
# Vertex colour = baked shade (dark inside and underneath); alpha = how much
# the wind moves it. Leaf normals point out from the crown, so light rolls
# softly over the whole tree instead of flickering card by card.
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

AW, AH = 2048, 1536
REG = {"leaf": (0, 0, 1024, 1024), "needle": (1024, 0, 512, 512), "blossom": (1536, 0, 512, 512), "frond": (1024, 512, 1024, 512),
       "bark": (0, 1024, 512, 512), "tuft": (512, 1024, 512, 512), "poppies": (1024, 1024, 512, 512), "daisies": (1536, 1024, 512, 512)}


def uv(reg, u, v):
    x, y, w, h = REG[reg]
    p = 3
    return ((x + p + u * (w - 2 * p)) / AW, 1 - (y + p + (1 - v) * (h - 2 * p)) / AH)


class Plant:
    def __init__(self):
        self.v, self.f, self.uv, self.n, self.c = [], [], [], [], []

    def quad(self, pts, uvs, ns, cols):
        b = len(self.v)
        self.v += [tuple(p) for p in pts]
        self.n += [tuple(n) for n in ns]
        self.f.append(tuple(range(b, b + len(pts))))
        self.uv += uvs
        self.c += cols

    def tube(self, pts, rs, sides, col=1.0, wind=0.0, tile=1.6):
        rings = []
        up = Vector((0, 1, 0))
        l = 0.0
        for i, p in enumerate(pts):
            d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            a = d.cross(up)
            a = a.normalized() if a.length > .01 else Vector((1, 0, 0))
            b = d.cross(a)
            if i:
                l += (p - pts[i - 1]).length
            rings.append([(p + (a * math.cos(q) + b * math.sin(q)) * rs[i], a * math.cos(q) + b * math.sin(q), l) for q in (math.tau * k / sides for k in range(sides + 1))])
        for i in range(len(rings) - 1):
            r0, r1 = rings[i], rings[i + 1]
            flip = i % 2
            for k in range(sides):
                u0, u1 = k / sides, (k + 1) / sides
                v0, v1 = (0, 1) if not flip else (1, 0)
                sh = col if isinstance(col, float) else col(i / (len(rings) - 1))
                self.quad([r0[k][0], r0[k + 1][0], r1[k + 1][0], r1[k][0]], [uv("bark", u0, v0), uv("bark", u1, v0), uv("bark", u1, v1), uv("bark", u0, v1)],
                          [r0[k][1], r0[k + 1][1], r1[k + 1][1], r1[k][1]], [(sh, sh, sh, wind)] * 4)

    def card(self, base, d, side, L, W, reg, centre, shade, wind=1.0, bend=0.0, tint=(1, 1, 1), out=.75):
        """A twig: starts at base, grows along d; `side` is across it."""
        d, side = d.normalized(), side.normalized()
        face = d.cross(side).normalized()
        seg = 2 if bend else 1
        P = []
        for i in range(seg + 1):
            t = i / seg
            c = base + d * L * t + face * bend * L * t * t
            P.append((c - side * W / 2, c + side * W / 2, t))
        for (a0, b0, t0), (a1, b1, t1) in zip(P, P[1:]):
            pts = [a0, b0, b1, a1]
            ns = []
            for p in pts:
                o = (p - centre)
                o = o.normalized() if o.length > .01 else Vector((0, 0, 1))
                ns.append((o * out + Vector((0, 0, .35)) + face * (1 - out) * (1 if face.dot(o) > 0 else -1)).normalized())
            if reg in ("needle", "frond"):
                uvs = [uv(reg, t0, 0), uv(reg, t0, 1), uv(reg, t1, 1), uv(reg, t1, 0)]
            else:
                uvs = [uv(reg, 0, t0), uv(reg, 1, t0), uv(reg, 1, t1), uv(reg, 0, t1)]
            cs = []
            for p in pts:
                s = shade(p)
                cs.append((min(1, s * tint[0]), min(1, s * tint[1]), min(1, s * tint[2]), wind))
            self.quad(pts, uvs, ns, cs)

    def make(self, name):
        me = bpy.data.meshes.new(name)
        me.from_pydata(self.v, [], self.f)
        u = me.uv_layers.new(name="UVMap")
        u.data.foreach_set("uv", [x for t in self.uv for x in t])
        c = me.color_attributes.new("Color", "BYTE_COLOR", "CORNER")
        c.data.foreach_set("color_srgb", [x for t in self.c for x in t])
        for p in me.polygons:
            p.use_smooth = True
        me.normals_split_custom_set([Vector(n) for n in self.n])
        me.materials.append(bpy.data.materials.get("plant") or bpy.data.materials.new("plant"))
        o = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(o)
        print("  %s: %d triangles" % (name, sum(len(f) - 2 for f in self.f)))
        export(name)


def rv(r, z=1.0):
    return Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1) * z)).normalized()


def broadleaf(name, seed, H, spread, reg="leaf", cards=150, csize=1.75, lobes=7, trunk=.26):
    for far in (False, True):
        reset()
        r = random.Random(seed)
        p = Plant()
        # trunk: a gentle S with flared roots
        lean = Vector((r.uniform(-.35, .35), r.uniform(-.35, .35), 0))
        fork = H * r.uniform(.3, .38)
        n = 3 if far else 6
        tr = [Vector((0, 0, -.25)) + lean * (t * t) + Vector((math.sin(t * 4) * .09, math.cos(t * 3) * .07 - .07, (fork + .25) * t)) for t in (i / n for i in range(n + 1))]
        rs = [trunk * (1.55 if i == 0 else 1.0 - .38 * i / n) for i in range(n + 1)]
        p.tube(tr, rs, 5 if far else 9, lambda t: .95 - .35 * t)
        top = tr[-1]
        centre = Vector((lean.x * 1.5, lean.y * 1.5, H * .64))
        # limbs, each ending in a cloud of twigs: that gives a tree its lobes
        blobs = []
        for i in range(lobes):
            a = i * 2.399 + r.uniform(-.3, .3)
            t = (i + .6) / lobes
            el = .15 + 1.25 * t
            R = spread * (.62 if el < 1 else .45)
            c = centre + Vector((math.cos(a) * math.cos(el) * R, math.sin(a) * math.cos(el) * R, (math.sin(el) - .45) * H * .3))
            blobs.append((c, spread * r.uniform(.42, .55)))
            mid = top.lerp(c, .5) + Vector((0, 0, -.25)) + rv(r) * .15
            if far:
                p.tube([top, c], [trunk * .45, .03], 3, .6)
            else:
                p.tube([top - Vector((0, 0, .1)), mid, c], [trunk * .6, trunk * .34, .035], 5, .62)
                for k in range(2):
                    q = mid.lerp(c, r.uniform(.1, .5))
                    p.tube([q, q + (c - top).normalized() * .7 + rv(r) * .8], [trunk * .2, .015], 4, .6)
        blobs.append((centre + Vector((0, 0, H * .12)), spread * .55))
        lo, hi = H * .34, H

        def shade(q):
            # darker inside and underneath: this is what makes a crown look deep
            d = min((q - c).length / s for c, s in blobs)
            inn = min(1, max(0, (q - centre).length / (spread * .95)))
            h = min(1, max(0, (q.z - lo) / (hi - lo)))
            return min(1, .30 + .38 * inn ** 1.4 + .30 * h + .1 * min(1, d))
        N = int(cards * .28) if far else cards
        for i in range(N):
            c, s = blobs[i % len(blobs)]
            d = rv(r, .8)
            if d.z < -.35:
                d.z *= -.4
            base = c + Vector((d.x * s, d.y * s, d.z * s * .8)) * r.uniform(.45, .95)
            grow = (d * .9 + Vector((0, 0, .35)) + rv(r) * .5).normalized()
            side = grow.cross(rv(r))
            L = csize * r.uniform(.8, 1.2) * (1.9 if far else 1)
            tone = r.uniform(.86, 1.0)
            p.card(base - grow * L * .5, grow, side, L, L, reg, centre, shade, .6 + .4 * r.random(), 0 if far else r.uniform(-.12, .12), (tone, tone, tone * r.uniform(.85, 1)))
        p.make(name + ("_far" if far else ""))


def conifer(name, seed, H, R, whorls=15):
    for far in (False, True):
        reset()
        r = random.Random(seed)
        p = Plant()
        n = 2 if far else 5
        p.tube([Vector((math.sin(t * 5) * .05, 0, -.3 + (H * .97 + .3) * t)) for t in (i / n for i in range(n + 1))], [.24 * (1 - .93 * i / n) for i in range(n + 1)], 4 if far else 8, .7)
        W = whorls // 2 if far else whorls
        for w in range(W):
            t = w / (W - 1)
            z = H * (.13 + .83 * t)
            L = R * (1 - t) ** .82 + .22
            k = max(4, int((5 if far else 8) - 3 * t))
            for i in range(k):
                a = math.tau * i / k + w * 1.1 + r.uniform(-.2, .2)
                o = Vector((math.cos(a), math.sin(a), 0))
                dr = -.42 + .55 * t + r.uniform(-.08, .08)
                d = (o + Vector((0, 0, dr))).normalized()
                ll = L * r.uniform(.85, 1.12)
                roll = r.uniform(-.35, .35)
                side = (Vector((-o.y, o.x, 0)) + Vector((0, 0, roll))).normalized()
                tone = r.uniform(.85, 1)

                def shade(q, z=z, ll=ll):
                    rr = math.hypot(q.x, q.y) / (ll + .01)
                    return min(1, .28 + .55 * min(1, rr) + .2 * t)
                p.card(Vector((0, 0, z)), d, side, ll, ll * (1.15 if far else .95), "needle", Vector((0, 0, z - H * .12)), shade, .25 + .5 * t, 0 if far else .13, (tone, tone, tone), .6)
        # the pointed tip
        for a in (0, 1.57):
            p.card(Vector((0, 0, H * .86)), Vector((0, 0, 1)), Vector((math.cos(a), math.sin(a), 0)), H * .17, .55, "needle", Vector((0, 0, H * .7)), lambda q: .95, .8)
        p.make(name + ("_far" if far else ""))


def palm(name, seed, H):
    for far in (False, True):
        reset()
        r = random.Random(seed)
        p = Plant()
        lean = r.uniform(.8, 1.6)
        n = 3 if far else 9
        tr = [Vector((lean * t * t, .12 * math.sin(t * 3), -.3 + (H + .3) * t)) for t in (i / n for i in range(n + 1))]
        p.tube(tr, [(.30 if i == 0 else .19 - .05 * i / n) * (1.0 if far or i % 2 else 1.1) for i in range(n + 1)], 5 if far else 8, .92)
        top = tr[-1]
        N = 9 if far else 17
        for i in range(N):
            a = math.tau * i / N * 2.0 + r.uniform(-.15, .15)
            up = 1.05 - 1.35 * (i / N) + r.uniform(-.1, .1)
            o = Vector((math.cos(a), math.sin(a), 0))
            side = Vector((-o.y, o.x, 0))
            L = r.uniform(2.9, 3.6)
            pts, d = [top.copy()], (o + Vector((0, 0, up))).normalized()
            seg = 2 if far else 5
            for k in range(seg):
                pts.append(pts[-1] + d * L / seg)
                d = (d + Vector((0, 0, -1.35 / seg))).normalized()
            sh = .62 + .38 * min(1, max(0, (up + .4)))
            for k in range(seg):
                a0, a1 = pts[k], pts[k + 1]
                w = 1.45
                fold = Vector((0, 0, -.32))
                for s in (-1, 1):       # two halves folded along the spine
                    e0, e1 = a0 + side * s * w / 2 + fold, a1 + side * s * w / 2 + fold
                    v = 1 if s > 0 else 0
                    nn = (Vector((0, 0, 1)) + side * s * .35 + o * .3).normalized()
                    u0, u1 = k / seg, (k + 1) / seg
                    q = [(a0, uv("frond", u0, .5)), (a1, uv("frond", u1, .5)), (e1, uv("frond", u1, v)), (e0, uv("frond", u0, v))]
                    p.quad([x[0] for x in q], [x[1] for x in q], [nn] * 4, [(sh * .8,) * 3 + (u0,), (sh * .9,) * 3 + (u1,), (sh, sh, sh, u1), (sh, sh, sh, u0)])
        p.make(name + ("_far" if far else ""))


def bush(name, seed, reg, R, cards):
    for far in (False, True):
        reset()
        r = random.Random(seed)
        p = Plant()
        c = Vector((0, 0, R * .45))
        for i in range(cards // 3 if far else cards):
            d = rv(r)
            d.z = abs(d.z) * .9
            b = c + Vector((d.x * R * .55, d.y * R * .55, d.z * R * .4))
            L = R * r.uniform(.8, 1.1) * (1.4 if far else 1)
            g = (d + Vector((0, 0, .5)) + rv(r) * .35).normalized()
            tone = r.uniform(.85, 1)
            p.card(b - g * L * .5, g, g.cross(rv(r)), L, L, reg, c, lambda q: min(1, .35 + .5 * min(1, max(0, q.z / (R * 1.1))) + .2 * min(1, (q - c).length / R)), .5, 0, (tone, tone, tone * .92))
        p.make(name + ("_far" if far else ""))


def clump(name, reg, W, H, n=2):
    reset()
    p = Plant()
    for i in range(n):
        a = math.pi * i / n + .3
        s = Vector((math.cos(a), math.sin(a), 0))
        b0 = len(p.c)
        p.card(Vector((0, 0, -.03)), Vector((0, 0, 1)), s, H, W, reg, Vector((0, 0, -2)), lambda q: .5 + .5 * min(1, max(0, q.z / (H * .6))), 1, 0, out=1.0)
        for k in (0, 1):             # roots stay put, tips sway
            c = p.c[b0 + k]
            p.c[b0 + k] = (c[0], c[1], c[2], 0)
    p.make(name)


broadleaf("oak1", 4, 8.6, 3.5, lobes=8)
broadleaf("oak2", 9, 7.4, 3.1, cards=130, lobes=7, trunk=.22)
broadleaf("oak3", 21, 9.6, 3.0, cards=140, lobes=8, trunk=.24)
broadleaf("cherry", 13, 6.2, 3.1, "blossom", 130, 1.5, 7, .2)
conifer("pine1", 5, 11.0, 2.7, 17)
conifer("pine2", 8, 8.0, 2.2, 13)
palm("palm1", 3, 7.6)
palm("palm2", 6, 6.2)
bush("bush1", 2, "leaf", 1.25, 26)
bush("bush2", 7, "blossom", 1.0, 20)
clump("grass", "tuft", 1.0, .8)
clump("poppies", "poppies", .95, .8)
clump("daisies", "daisies", .95, .72)
