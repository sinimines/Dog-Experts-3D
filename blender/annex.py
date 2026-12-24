"""The two floors that the lift goes to: `floor2` (library and coworking) and `gym` (the basement). Each is baked alone, the old rooms are not touched.
Run: python3 annex.py floor2|gym OUT_DIR [preview|bake] [--fast]      → OUT_DIR/room-data-5.js or room-data-6.js
Both stand far away from the house on the same map (y 715 … 886), so nothing overlaps; the lift carries people there. Local y here starts from the south wall, where the lift is.
The bake itself is the one from kitchen.py."""
import sys, os, json, math, random, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from lib import *
ROOM = sys.argv[1]; OUT = os.path.abspath(sys.argv[2]); MODE = sys.argv[3] if len(sys.argv) > 3 else 'bake'; os.makedirs(OUT, exist_ok=True); fast = '--fast' in sys.argv
UP = ROOM == 'floor2'; reset(); COL = lib.COL; rng = random.Random(5)
_se, _la, _tu, _to = G.se, G.lathe, G.tube, G.torus            # light meshes: this geometry runs in real time
G.se = lambda s, x, y, z, rx, ry, rz, m, e1=1, e2=1, nu=40, nv=20, dent=0: _se(s, x, y, z, rx, ry, rz, m, e1, e2, max(6, int(nu*(.8 if max(rx, ry, rz) > 8 else .5))), max(4, int(nv*(.8 if max(rx, ry, rz) > 8 else .5))))
G.lathe = lambda s, x, y, prof, m, n=40, ry=1, cap=True: _la(s, x, y, prof, m, max(8, int(n*.6)), ry, cap)
def _tube(s, pts, r, m, closed=False, res=8, spline='smooth'):
    o = _tu(s, pts, r, m, closed, max(2, res//2), spline); big = max(r) if isinstance(r, (list, tuple)) else r; o.data.bevel_resolution = 0 if big < .4 else 1 if big < 1 else 2; return o
G.tube = _tube
G.torus = lambda s, x, y, z, R, r, m, axis='z', n=48: _to(s, x, y, z, R, r, m, axis, max(8, int(n*.5)))
def slab(s, x0, x1, y0, y1, z0, z1, m):                        # a box without rounded edges: books, slats
    return s.add([(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, False)
G.slab = slab
X0, X1, Y0, Y1, H = (40., 336., 715., 886., 90.) if UP else (-326., -86., 715., 885., 82.)
WORLD = Matrix.Scale(U, 4); LX = 256. if UP else -104.          # the middle of the lift
def Gw(layer): return G(WORLD, layer)
def Gp(layer, x=0, y=0, z=0, rz=0, sc=1): return G(WORLD @ Matrix.Translation((x, y+Y0, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(sc, 4), layer)
LIFT = (X1-LX-14, X1-LX+14, 0, 56.); WN = (38., 134., 18., 76.)  # the opening of the lift; the window: y from, to, z from, to
SIDES = {'back': ((X0, Y1), (1, 0), X1-X0, (0, -1), []), 'front': ((X1, Y0), (-1, 0), X1-X0, (0, 1), [LIFT]), 'left': ((X0, Y0), (0, 1), Y1-Y0, (1, 0), []),
         'right': ((X1, Y1), (0, -1), Y1-Y0, (-1, 0), [(Y1-Y0-WN[1], Y1-Y0-WN[0], WN[2], WN[3])] if UP else [])}
def wallpt(w, a, z, o=0): (ox, oy), (dx, dy), L, (nx, ny), _ = SIDES[w]; return (ox+dx*a+nx*o, oy+dy*a+ny*o, z)
def panels(w):
    L = SIDES[w][2]; hs = SIDES[w][4]; xs = sorted({0, L, *[v for h in hs for v in h[:2]]}); zs = sorted({0, H, *[v for h in hs for v in h[2:]]})
    return [(a, b, c, d) for a, b in zip(xs, xs[1:]) for c, d in zip(zs, zs[1:]) if not any(h[0] < (a+b)/2 < h[1] and h[2] < (c+d)/2 < h[3] for h in hs)]
def poly2(gr, pts, m): return gr.add(pts, [tuple(range(len(pts)))], m, False)
def shell(wall, ceil):
    sh = Gw('shell')
    for w in SIDES:
        for a, b, c, d in panels(w): poly2(sh, [wallpt(w, a, c), wallpt(w, b, c), wallpt(w, b, d), wallpt(w, a, d)], wall.get(w, wall['_']))
    poly2(sh, [(X0, Y0, -1.2), (X1, Y0, -1.2), (X1, Y1, -1.2), (X0, Y1, -1.2)], mat('#17110f', .9)); poly2(sh, [(X0, Y1, H), (X1, Y1, H), (X1, Y0, H), (X0, Y0, H)], ceil); return sh
def bar(g, w, a, b, z0, z1, d, m, r=.4): p, q = wallpt(w, a, 0, -.2), wallpt(w, b, 0, d); g.box(min(p[0], q[0]), max(p[0], q[0]), min(p[1], q[1]), max(p[1], q[1]), z0, z1, m, r)
P = lambda x, y, z: (x*U, (y+Y0)*U, z*U); W_ = '#ffffff'

if UP:
    # ═════════ the first floor above: a library on the left, coworking on the right
    WAL = lambda k='woodx', t=0: mat(shade('#7a4f33', t), .42, kind=k, scale=8, c2=shade('#573521', t), bump=.18)
    WX, WY, WZ = WAL('woodx'), WAL('wood'), WAL('woodz'); BRASS = mat('#d9ae5f', .28, .4); INK = mat('#1f1d26', .45); LEA = lambda c: mat(c, .5, kind='leather', scale=5, c2=shade(c, -.22), bump=.25)
    PLA = mat('#5c5f86', .92, kind='noise', scale=.55, c2='#50537a', bump=.16); LIB = mat('#3f5a5a', .92, kind='noise', scale=.55, c2='#365050', bump=.16); CEI = mat('#4a4560', .95, kind='noise', scale=.5, c2='#423d57', bump=.1)
    CREAM = fabric('#e8dcc8', 1.4); ROSE = fabric('#c9748c', 1.5); TEAL = fabric('#4f8a8a', 1.5); OCH = fabric('#d0a04e', 1.5); WHT = mat('#f3eee6', .25); LEAF = ['#4f7f4c', '#5f9458', '#437042', '#6fa062']
    sh = shell({'_': PLA, 'left': LIB}, CEI); g = Gw('utrim'); bw = (Y1-Y0)/16
    for i in range(16):                                         # wide dark planks
        y = Y0+i*bw; x = X1; first = True
        while x > X0:
            ln = 20+rng.random()*60 if first else 62+rng.random()*36; first = False; x1 = max(X0, x-ln); x1 = X0 if x1-X0 < 16 else x1; k = round(rng.uniform(-.13, .09), 2)
            sh.box(x1+.12, x-.12, y+.12, y+bw-.12, -1.2, rng.uniform(-.05, .02), mat(shade('#80563a', k), .38, kind='woodx', scale=10, c2=shade('#5f3d27', k), bump=.14), .2); x = x1
    for w, spans in {'back': [(12, 296)], 'front': [(0, LIFT[0]-3), (LIFT[1]+3, 284)], 'right': [(0, 171)]}.items():
        for a, b in spans: bar(g, w, a, b, 0, 4, 1.1, WX if w != 'right' else WY)
    for x in (92, 150.5, 218, 296): g.box(x-2.6, x+2.6, Y0, Y1, H-5, H+1, WY, .5)
    # the window: a deep box, two posts, one bar
    a, b, c, d = WN; g2 = Gp('utrim')
    for y in (a-3, b): g2.box(X1-1.6, X1+7, y, y+3, c-3, d+3, WZ, .4)
    g2.box(X1-1.6, X1+7, a, b, d, d+3, WY, .4); g2.box(X1-3.2, X1+7, a-4, b+4, c-2.6, c, WY, .5)
    for y in (70, 102): g2.box(X1+3, X1+5, y-.9, y+.9, c, d, WZ, .3)
    g2.box(X1+3, X1+5, a, b, 56, 57.6, WY, .3)
    # ── shelves with books
    BK = ['#a8433f', '#c98a3c', '#e3cf9d', '#3f6f7a', '#2f4a6e', '#7a4a6e', '#5f7f52', '#d9d0c0', '#8a5a3a', '#c9748c', '#34303f', '#b5a13f']; BM = [mat(c, .7) for c in BK]
    rb = random.Random(3)
    def books(q, a, b, z, h, f, deep=6.4):                      # f(u0, u1, d0, d1, z0, z1, m): along the shelf, into it
        u = a+.4
        while u < b-1.6:
            r = rb.random()
            if r < .1 and b-u > 9:                              # a pile lying flat
                zz = z; n = rb.randint(2, 4)
                for i in range(n): t = rb.uniform(1, 1.7); f(u, u+rb.uniform(6, 7.6), .6, deep, zz, zz+t, rb.choice(BM)); zz += t+.04
                u += 8.4
            elif r < .17: u += rb.uniform(3, 6)
            else:
                w = rb.uniform(1.1, 2.3); w = min(w, b-.3-u); f(u, u+w-.08, rb.uniform(.2, 1.2), deep, z, z+min(h-1, rb.uniform(.6, .92)*h), rb.choice(BM)); u += w
    q = Gp('ushelf'); S0, S1 = 6., 165.; N_ = 6; D_ = 10.
    q.slab(X0, X0+.8, S0, S1, 3, 85, mat('#4a2e1d', .8)); q.box(X0, X0+D_+.6, S0-.6, S1+.6, 0, 3.4, WY, .3); q.box(X0, X0+D_+1.4, S0-1.2, S1+1.2, 84, 87, WY, .5)
    for i in range(N_+1): y = S0+(S1-S0)*i/N_; q.box(X0, X0+D_, y-.7, y+.7, 3, 84.4, WZ, .25)
    LV = [3.4, 17.4, 30.4, 43.4, 56.4, 69.4]
    for z in LV[1:]: q.box(X0, X0+D_-.3, S0, S1, z-1, z, WY, .2)
    qb = Gp('ubooks')
    for i in range(N_):
        a, b = S0+(S1-S0)*i/N_+.9, S0+(S1-S0)*(i+1)/N_-.9
        for j, z in enumerate(LV):
            if (i, j) in ((2, 2), (4, 3)): continue             # two free places for small things
            books(qb, a, b, z, (LV+[84])[j+1]-z-1, lambda u0, u1, d0, d1, z0, z1, m: qb.slab(X0+1, X0+D_-d0, u0, u1, z0, z1, m))
    y = S0+(S1-S0)*2.5/N_; q.lathe(X0+5.4, y-6, [(2.2, 30.4), (3, 33), (2.4, 37), (1.2, 39), (1.5, 40)], mat('#c9748c', .3), 26); q.lathe(X0+5.4, y+3, [(1.4, 30.4), (2.4, 32), (2.6, 34.4), (2.2, 34.4)], WHT, 24)
    y = S0+(S1-S0)*4.5/N_; q.cyl(X0+5, y, 43.4, 44.4, 2.6, WX); q.tube([(X0+5, y, 44.2), (X0+5, y, 46)], .3, BRASS, spline='poly'); q.ball(X0+5, y, 49, 3.2, mat('#3f7f9a', .3), 24); q.torus(X0+5, y, 49, 3.7, .2, BRASS, 'x', 40)
    # a ladder on a brass rail
    q = Gp('uladder'); q.tube([(X0+D_+2.2, S0, 78), (X0+D_+2.2, S1, 78)], .5, BRASS, spline='poly')
    for y in (S0+2, 60, 110, S1-2): q.tube([(X0+D_-.4, y, 78), (X0+D_+2.2, y, 78)], .4, BRASS, spline='poly')
    for y in (104, 114.6):
        q.tube([(X0+D_+13, y, .6), (X0+D_+2.6, y, 81)], .8, WZ, spline='poly'); q.cyl(X0+D_+13, y, 0, 1.4, 1, INK)
    for i in range(9): z = 8+i*8; x = X0+D_+13-10.4*z/81; q.box(x-1.4, x+1.4, 104, 114.6, z-.5, z+.4, WY, .2)
    # two low bookcases that part the rooms, open on both sides
    for k, (a, b) in enumerate(((0.6, 48), (123, 170.4))):
        q = Gp('udiv%d' % k); q.box(146, 155, a, b, 0, 3, WY, .3); q.box(145.4, 155.6, a-.4, b+.4, 62, 64, WY, .4)
        for i in range(3): y = a+.7+(b-a-1.4)*i/2; q.box(146, 155, y-.7, y+.7, 2.6, 62, WZ, .25)
        for z in (17, 32, 47): q.box(146.2, 154.8, a, b, z-1, z, WY, .2)
        for i in range(2):
            u, v = a+1.6+(b-a-1.4)*i/2, a-.2+(b-a-1.4)*(i+1)/2
            for z, h in ((3, 13), (17, 14), (32, 14), (47, 14)):
                if (i+int(z)+k) % 4 == 0:                       # a gap to look through, with a pot
                    y = (u+v)/2; q.lathe(150.5, y, [(1.7, z), (2.6, z+1), (2.8, z+4), (2.4, z+4)], rb.choice([WHT, mat('#c98a62', .6)]), 24)
                    for s in range(9): t = s*2.4; q.sub(150.5, y, z+4, rz=t, ry=-.5-.25*(s % 3)).se(2.2, 0, 0, 2.4, .7, .2, mat(LEAF[s % 4], .6), nu=12, nv=6)
                    continue
                books(q, u, v, z, h, lambda u0, u1, d0, d1, z0, z1, m: q.slab(146.8+d0*.4, 154.2-d0*.4, u0, u1, z0, z1, m))
    def fern(q, x, y, z, n, L, up=.9, seed=1):                   # a pot plant with arching leaves
        rp = random.Random(seed)
        for i in range(n):
            a = i*2.4; l = L*rp.uniform(.75, 1.1); e = up*rp.uniform(.6, 1.2); A = [(x+math.cos(a)*l*u, y+math.sin(a)*l*u, z+l*(e*2*u-1.6*u*u*e)) for u in (0, .3, .6, .85)]; q.tube(A, [.25, .2, .16, .1], mat('#4a6f42', .7), spline='poly')
            for u in (.45, .65, .85, 1):
                p = [x+math.cos(a)*l*u, y+math.sin(a)*l*u, z+l*(e*2*u-1.6*u*u*e)]
                for s in (-1, 1): q.sub(*p, rz=a+s*.7, ry=.35).se(l*.12, 0, 0, l*.16, l*.055, .16, mat(LEAF[(i+(s > 0)) % 4], .55), nu=14, nv=6)
    def monstera(name, x, y, sc, seed):
        q = Gp(name, x, y, 0, 0, sc); rp = random.Random(seed); q.lathe(0, 0, [(5.4, 0), (6.6, 4), (7, 10), (6.2, 11.4), (5.6, 11.4), (5.4, 10)], mat('#d8cdbd', .7, kind='noise', scale=2, bump=.2), 60); q.cyl(0, 0, 9, 10, 5.7, mat('#33231a', .95), n=24)
        for i in range(11):
            a = i*2.4+seed; l = rp.uniform(5, 9); h = 18+i*2.4; tip = (math.cos(a)*l, math.sin(a)*l, h); q.tube([(0, 0, 10), (math.cos(a)*l*.3, math.sin(a)*l*.3, h*.6+4), tip], [.5, .4, .25], mat('#4a6f42', .7))
            m = mat(LEAF[i % 4], .45); le = q.sub(*tip, rz=a, ry=.45)
            for s in (-1, 1):
                for j in range(3): le.sub(1.2+j*1.5, 0, 0, rz=s*(.95-j*.28)).se(1.9, 0, 0, 2.3, .72, .14, m, nu=14, nv=6)
            le.se(3, 0, 0, 3.8, 1.3, .2, m, nu=18, nv=6)
    fern(Gp('udiv0'), 150.5, 24, 64, 14, 11, .8, 4); Gp('udiv0').lathe(150.5, 24, [(2.4, 63.8), (3.4, 65), (3.4, 67), (2.8, 67)], WHT, 26)
    Gp('udiv1').lathe(150.5, 146, [(2.4, 63.8), (3.6, 66), (3, 71), (1.6, 73), (1.8, 74)], mat('#4f8a8a', .25), 30)
    # ── the reading corner
    CX, CY = 97., 87.; q = Gp('urug', CX, CY)
    oval = lambda rx, ry, z, n=64: [(rx*math.cos(a/n*6.2832), ry*math.sin(a/n*6.2832), z) for a in range(n)]
    for i in range(12): k = (12-i-.4)/12; q.tube(oval(37*k, 50*k, -.6+.08*(i % 2)), 2.2, fabric(['#7a3f56', '#8a4a63', '#e0c9a6', '#7a3f56'][i % 4], 3), True, 2, 'poly')
    q.add([(x, y, .25) for x, y, _ in oval(37, 50, 0)], [tuple(range(64))], fabric('#7a3f56', 3), False)
    q = Gp('ultable', CX, CY); q.lathe(0, 0, [(6, .6), (5.4, 1.6), (1.5, 2.4), (1.3, 8), (3.4, 9.2), (9.4, 9.6), (9.8, 10.2), (9.4, 10.9), (8.8, 11)], WX, 90)
    for i, (c, w) in enumerate((('#3f6f7a', 7.4), ('#c98a3c', 6.8), ('#e3cf9d', 6))): q.sub(-2.6, 2.4, 11+i*1.2, rz=.3-.25*i).slab(-w/2, w/2, -2.5, 2.5, 0, 1.15, mat(c, .7))
    q.lathe(4, -3.4, [(1, 11), (1.6, 11.6), (1.7, 13.8), (1.5, 13.8), (1.4, 12)], WHT, 24)
    def wing(name, x, y, rz, m, pil):                            # local +y is where the reader looks
        q = Gp(name, x, y, 0, rz)
        for sx in (-7, 7):
            for sy in (-6, 6.4): q.cyl(sx, sy, 0, 3.4, .7, WZ, 1)
        q.box(-9.4, 9.4, -8, 8, 3, 6.6, m, 1.2); q.se(0, 1, 7.9, 7.6, 7.2, 2, m, .5, .4, 40, 14)
        for s in (-1, 1): q.se(s*10.4, -.4, 9.4, 2.3, 8.6, 4.6, m, .45, .5, 30, 14); q.sub(s*9.6, -8.6, 19.5, rz=-s*.35).se(0, 0, 0, 1.7, 3.6, 7.4, m, .5, .6, 24, 14)
        q.sub(0, -10.4, 16.4, rx=.1).se(0, 0, 0, 10.2, 2.4, 11.6, m, .42, .4, 44, 18)
        for i in range(3):
            for j in range(2): q.ball(-4.6+i*4.6, -8.1-.28*j, 17+j*5, .42, BRASS, 8)
    wing('uarm0', CX, 129, math.pi, LEA('#9a5a34'), ROSE); wing('uarm1', CX, 45, 0, LEA('#9a5a34'), OCH)
    # an arc lamp behind the first chair
    q = Gp('uarc'); q.cyl(68, 148, 0, 1.4, 5, INK); q.tube([(68, 148, 1), (67, 148, 38), (72, 145, 56), (82, 140, 61), (90, 136, 57)], .55, BRASS)
    q.lathe(90, 136, [(8.2, 47), (7.6, 50), (5, 54), (1.4, 56.4)], mat('#e8dcc8', .7), 60, cap=False); q.lathe(90, 136, [(8, 47.1), (7.3, 50), (4.7, 53.7), (.1, 55.8)][::-1], mat('#f7ecd6', .7), 60, cap=False)
    # ── the big table: six places
    TX, TY, TT = 248., 92., 18.; q = Gp('utable', TX, TY); q.box(-52, 52, -17, 17, TT-1.5, TT, WAL('woodx', .12), .7)
    for x in (-44, 44):
        q.box(x-1.2, x+1.2, -13, 13, TT-3.2, TT-1.4, INK, .3); q.box(x-1.2, x+1.2, -14.4, 14.4, 0, 1.4, INK, .4)
        for y in (-11, 11): q.box(x-1, x+1, y-1, y+1, 1, TT-2, INK, .3)
    q.box(-44, 44, -.8, .8, 3, 4.6, INK, .3)
    PLACE = [(x, s) for x in (-32, 0, 32) for s in (-1, 1)]; SCR = mat('#16161e', .15); ALU = mat('#b9bdc9', .35, .5)
    for i, (x, s) in enumerate(PLACE):
        r = q.sub(x, s*12.6, TT, rz=0 if s < 0 else math.pi)     # a laptop: +y is away from the one who types
        r.box(-5.4, 5.4, -3.6, 3.6, .1, .6, [ALU, INK][i % 2], .2); r.box(-4.6, 4.6, -.6, 2.6, .6, .68, SCR, .03); l = r.sub(0, 3.5, .6, rx=-.28); l.box(-5.4, 5.4, 0, .5, 0, 7.2, [ALU, INK][i % 2], .2); l.box(-5, 5, -.06, .05, .4, 6.8, SCR, .02)
        m = [ROSE, TEAL, OCH, TEAL, OCH, ROSE][i]; c = Gp('ucr%d' % i, TX+x, TY+s*25.4, 0, 0 if s < 0 else math.pi)
        for k in range(5): a = k*1.2566+.3; c.tube([(0, 0, 2.4), (math.cos(a)*5.6, math.sin(a)*5.6, 1.5)], [.8, .55], INK, spline='poly'); c.ball(math.cos(a)*5.8, math.sin(a)*5.8, .9, .9, INK, 10)
        c.cyl(0, 0, 2, 7.6, .9, INK); c.lathe(0, 0, [(4.8, 7.4), (6.4, 8), (6.6, 9), (6, 9.8)], m, 40)
        c.tube([(0, -4, 7.8), (0, -8.6, 8.6), (0, -9.4, 13)], .7, INK); c.sub(0, -9, 16.4, rx=.08).se(0, 0, 0, 6.4, 1.3, 4.6, m, .5, .45, 36, 14)
    for x in (-16, 16):                                         # two banker lamps in the middle
        q.lathe(x, 0, [(2.6, TT), (2.4, TT+.8), (.6, TT+1.2), (.5, TT+8)], BRASS, 26); q.sub(x, 0, TT+9, ry=math.pi/2).lathe(0, 0, [(2.1, -4.4), (2.3, -4), (2.3, 4), (2.1, 4.4)], mat('#2f8a5c', .2, emit=.35), 26)
    q.lathe(0, 0, [(1.9, TT), (2.6, TT+1.6), (2.4, TT+4), (2, TT+4)], WHT, 24)
    for s in range(12): q.sub(0, 0, TT+4, rz=s*2.4, ry=-.6-.25*(s % 3)).se(2, 0, 0, 2.2, .6, .2, mat(LEAF[s % 4], .6), nu=12, nv=6)
    for x, y, c in ((-20.6, -10, '#c9748c'), (21, 9.6, '#e8dcc8'), (39, -11, '#4f8a8a')): q.lathe(x, y, [(1, TT), (1.4, TT+.4), (1.5, TT+2.8), (1.3, TT+2.8), (1.2, TT+.8)], mat(c, .3), 22); q.torus(x+1.9, y, TT+1.6, .8, .2, mat(c, .3), 'y', 16)
    # three pendants
    q = Gp('upend', TX, TY)
    for x in (-32, 0, 32):
        q.tube([(x, 0, H), (x, 0, 56)], .18, INK, spline='poly'); q.cyl(x, 0, H-1, H, 1.8, INK); q.cyl(x, 0, 55, 57, .8, BRASS, n=20)
        q.lathe(x, 0, [(8.6, 46.8), (8.4, 48.4), (6.8, 52), (3.4, 54.6), (.8, 55.4)], mat('#33415f', .35), 80, cap=False); q.lathe(x, 0, [(8.6, 46.8), (8.1, 48.3), (6.5, 51.7), (3.2, 54.2), (.05, 55)][::-1], mat('#f3d9a0', .4), 80, cap=False)
    # ── the board and a low cabinet under it
    q = Gp('uboard'); q.box(247, 327, 169.4, 171, 27, 67, WX, .4); q.box(249, 325, 169, 169.8, 29, 65, mat('#f4f3f0', .35), .1); q.box(270, 304, 167.4, 170, 27, 28, ALU, .2)
    for i, c in enumerate(('#d2574a', '#3f7f9a', '#5f9458')): q.sub(276+i*6, 168.2, 28.5, ry=math.pi/2).cyl(0, 0, 0, 4, .45, mat(c, .4), n=10)
    q = Gp('ucab'); q.box(252, 312, 158.6, 170.6, 2.6, 15.6, WX, .5)
    for x in (255, 309):
        for y in (160.6, 168.6): q.cyl(x, y, 0, 2.8, .7, INK)
    for i in range(4): q.box(252.8+i*14.8, 266.8+i*14.8, 158, 159, 3.6, 14.6, WAL('woodz', .06), .2); q.ball(265+i*14.8, 157.8, 10, .5, BRASS, 10)
    q.box(256, 272, 160.6, 169.6, 15.6, 21, mat('#d9d6de', .4), .8); q.box(258, 270, 159, 162, 17, 17.5, WHT, .1); q.box(257.4, 270.6, 161, 164, 21, 21.3, INK, .1)       # a printer
    books(q, 280, 296, 15.6, 9.4, lambda u0, u1, d0, d1, z0, z1, m: q.slab(u0, u1, 161+d0, 168.6, z0, z1, m)); q.lathe(304, 165, [(1.8, 15.6), (3, 17.6), (2.8, 21), (1.4, 23), (1.6, 24)], mat('#c9748c', .3), 26)
    # ── the small sofa under the neon sign
    q = Gp('usofa', 194, 12); q.box(-26, 26, -9.6, 9, 2.8, 6, TEAL, 1)
    for x in (-23, 23):
        for y in (-7, 7): q.cyl(x, y, 0, 3, .8, WZ)
    for x in (-12.6, 12.6): q.se(x, 1.4, 7.8, 12.4, 8.2, 2.7, TEAL, .4, .3, 44, 16); q.sub(x, -7, 16, rx=.14).se(0, 0, 0, 12.3, 2.7, 7, TEAL, .42, .36, 44, 18)
    for s in (-1, 1): q.se(s*26, -.4, 9.4, 2.4, 9.4, 5.6, TEAL, .42, .45, 30, 14)
    q.sub(-21, -2.6, 14.6, rx=.26, ry=.18).se(0, 0, 0, 4.4, 1.8, 4.3, ROSE, .45, .5); q.sub(21, -2.6, 14.6, rx=.26, ry=-.2).se(0, 0, 0, 4.4, 1.8, 4.3, OCH, .45, .5)
    # ── coffee
    q = Gp('ucoffee'); q.box(289, 334.6, .6, 13.4, 2, 16.4, mat('#33415f', .5), .4); q.box(288.4, 335, .2, 14.2, 16.4, 17.8, WAL('woodx', .12), .4); q.box(290, 334, 1, 12, 0, 2.2, INK, .1)
    for i in range(3): q.box(290+i*14.9, 304+i*14.9, 13, 14, 3, 15.4, mat('#3f4f72', .5), .2); q.box(295+i*14.9, 299+i*14.9, 13.8, 14.4, 13, 13.6, BRASS, .15)
    q.box(294, 308, 2, 11.4, 17.8, 30, mat('#c9748c', .25), 1.4); q.box(295.4, 306.6, 6, 12.2, 19.4, 25, INK, .5); q.box(294.6, 307.4, 5, 12.8, 17.8, 18.8, ALU, .3); q.cyl(301, 9.6, 23, 25.4, 1.3, ALU); q.box(296, 306, 11.2, 11.7, 26, 28.6, INK, .1)
    for i in range(3): q.lathe(315+i*4.4, 6, [(1, 17.8), (1.5, 18.4), (1.6, 20.8), (1.4, 20.8), (1.3, 18.8)], [WHT, mat('#4f8a8a', .3), mat('#d0a04e', .3)][i], 22)
    q.lathe(329.6, 6, [(2.2, 17.8), (2.4, 18.4), (2.4, 24), (1.8, 25), (1.8, 26)], mat('#dfeae8', .05), 24)
    # ── the seat in the window
    q = Gp('uwseat'); q.box(X1-14, X1-.2, 38, 134, 0, 6.4, mat('#33415f', .5), .3); q.box(X1-14.6, X1, 37.4, 134.6, 6, 7.2, WY, .4)
    for i in range(4): q.box(X1-14.4, X1-13.7, 39+i*24, 61.4+i*24, 1, 5.6, mat('#3f4f72', .5), .2)
    for i, y in enumerate((54, 86, 118)): q.se(X1-7.2, y, 8.1, 6.7, 15.6, 1.3, CREAM, .4, .3, 44, 12)
    for y, m in ((42.4, ROSE), (86, TEAL), (129.6, OCH)): q.sub(X1-3.4, y, 13.4, ry=.18).se(0, 0, 0, 1.8, 4.8, 4.5, m, .45, .5)
    monstera('uplant0', 322, 152, 1.15, 1); monstera('uplant1', 168, 156, 1, 5)
    q = Gp('uhang', 318, 26); q.tube([(0, 0, H), (0, 0, 66)], .14, BRASS, spline='poly'); q.lathe(0, 0, [(1.4, 58), (4, 60), (4.4, 65), (3.8, 65)], WHT, 34); fern(q, 0, 0, 65, 13, 10, .5, 8)
    LG = {'base': [light('AREA', P(188, 86, 85), 60, '#ffe2cc', 5, target=P(188, 86.1, 0), size_y=3), light('AREA', P(X1+10, 86, 48), 26, '#7f9cff', 2.3, target=P(230, 86, 8), size_y=1.4)],
          'lamp': [light('SPOT', P(90, 136, 52), 13, W_, .12, spot=2.2, target=P(91, 133, 0)), light('POINT', P(90, 136, 49), 1.4, W_, .15)]+[light('POINT', P(TX+x, TY, TT+6), .8, W_, .06) for x in (-16, 16)],
          'pend': [light('SPOT', P(TX+x, TY, 50.6), 13, W_, .12, spot=2.4, target=P(TX+x, TY+.1, 0)) for x in (-32, 0, 32)]+[light('POINT', P(TX+x, TY, 46), .6, W_, .2) for x in (-32, 0, 32)],
          'neon': [light('AREA', P(194, 4, 60), 11, W_, 1.6, target=P(194, 60, 40), size_y=.5), light('AREA', P(194, 5, 58), 5, W_, 1.6, target=P(194, 0, 58), size_y=.5)],
          'fire': [light('AREA', P(X0+D_+1.8, 85, 83.4), 10, W_, 3.9, target=P(X0+4, 85, 0), size_y=.06)]+[light('AREA', P(X0+D_-1, S0+(S1-S0)*(i+.5)/N_, z-1.3), .55, W_, .58, target=P(X0+D_-1.6, S0+(S1-S0)*(i+.5)/N_, 0), size_y=.04) for i in range(N_) for z in LV[2:6]],
          'tree': [light('POINT', P(X1-1.6, 40+i*11.5, 80-2.4*abs(math.sin(i*1.05))), .24, W_, .05) for i in range(9)]+[light('POINT', P(X0+3+i*24, 169, 84-2*abs(math.sin(i))), .3, W_, .05) for i in range(12)]}
    for l in LG['fire']: l.data.shape = 'RECTANGLE'
    STEP = {'utable': 4, 'ushelf': 9, 'ubooks': 16, 'utrim': 12, 'urug': 6, 'uboard': 12, 'uladder': 12, 'ucab': 7, 'ucoffee': 7, 'uwseat': 7, 'udiv0': 10, 'udiv1': 10}
    VIEWS = {'a': [256, 6, 37, 84, 8], 'b': [160, 90, 37, 84, 90], 'c': [170, 150, 37, 80, 215], 'd': [300, 40, 40, 78, 30]}; TINT = {'lamp': ('#ffb066', 1.6), 'pend': ('#ffca8a', 1), 'neon': ('#ff4f9e', 1.6), 'tree': ('#ffb050', 1.5), 'fire': ('#ffa860', 1.2), 'base': (None, .4)}; NAME, FILE = 'FLOOR2FPS', 'room-data-5.js'
else:
    # ═════════ the basement: a small gym
    CON = mat('#6a6076', .9, kind='noise', scale=.7, c2='#574e63', bump=.2); PLUM = mat('#4d3a5e', .9, kind='noise', scale=.7, c2='#43324f', bump=.2); CEI = mat('#2c2834', .95); BLK = mat('#1b1a21', .5); GUM = mat('#26242c', .8, kind='noise', scale=3, bump=.15); STL = mat('#b7bac6', .28, .6); CHR = mat('#dfe2ea', .15, .8); PNK = mat('#ff5fae', .4); DPK = mat('#a8386f', .5); WHT = mat('#efeaf2', .35)
    VIN = lambda c: mat(c, .45, kind='leather', scale=5, c2=shade(c, -.2), bump=.15); OAK = mat('#b98a58', .45, kind='wood', scale=8, c2='#96693f', bump=.18); OAZ = mat('#b98a58', .45, kind='woodz', scale=8, c2='#96693f', bump=.18)
    sh = shell({'_': CON, 'left': PLUM}, CEI); g = Gw('btrim')
    n, m_ = 8, 6; w, h = (X1-X0)/n, (Y1-Y0)/m_; SP = random.Random(8)
    for i in range(n):                                          # rubber tiles with coloured crumbs (the crumbs are in the material)
        for j in range(m_): c = SP.choice(['#302d38', '#2c2933', '#34303d']); sh.box(X0+i*w+.08, X0+(i+1)*w-.08, Y0+j*h+.08, Y0+(j+1)*h-.08, -1.2, 0, mat(c, .75, kind='noise', scale=6, c2=shade(c, .16), bump=.2), .15)
    for w_, spans in {'back': [(0, 240)], 'front': [(0, LIFT[0]-3), (LIFT[1]+3, 240)], 'left': [(0, 170)], 'right': [(0, 170)]}.items():
        for a, b in spans: bar(g, w_, a, b, 0, 3.4, .9, BLK)
    # the mirror wall: only its thin joints and a rail; the glass is made by the game
    q = Gp('bmirror'); q.box(X0, X1, 168.4, 170, 3.2, 4.6, BLK, .2); q.box(X0, X1, 168.4, 170, 77, 82, BLK, .2)
    for i in range(1, 6): q.box(X0+i*40-.22, X0+i*40+.22, 169, 169.7, 4.4, 77.2, BLK, .05)
    # pipes and a duct under the ceiling
    q = Gp('bpipes')
    q.tube([(X0, 14, 74), (X1, 14, 74)], 4.2, mat('#5a5466', .45, .3), spline='poly')
    for i in range(7): x = X0+20+i*34; q.torus(x, 14, 74, 4.4, .35, BLK, 'x', 30); q.tube([(x, 14, 78), (x, 14, 82)], .4, BLK, spline='poly')
    for y, z, r, c in ((24, 77, 1.2, '#a8386f'), (28, 77.4, .9, '#5f5a6e')): q.tube([(X0, y, z), (X1, y, z)], r, mat(c, .45), spline='poly')
    # ── two treadmills
    for k, x in enumerate((-300, -266)):
        q = Gp('btread%d' % k, x, 0); q.box(-9.6, 9.6, 104, 148, 0, 2.4, BLK, .6); q.box(-6.8, 6.8, 105, 146, 2.2, 3.1, GUM, .3)
        for s in (-1, 1): q.box(s*8.3-1.2, s*8.3+1.2, 104, 147, 2.2, 3.7, mat('#3a3745', .4), .4); q.tube([(s*9, 144, 2), (s*9, 149, 26), (s*8.4, 148, 29)], 1, STL); q.tube([(s*8.6, 147.6, 23.6), (s*8.6, 137.6, 21.8)], .85, BLK)
        q.box(-9.6, 9.6, 140, 150, 1.4, 5.4, BLK, 1.4); r = q.sub(0, 149, 29.6, rx=-.42); r.box(-9.4, 9.4, -.9, .9, -4, 5, BLK, .7); q.box(-9, 9, 145.6, 148.4, 24, 25.6, BLK, .5); q.tube([(-8.4, 145.4, 24.8), (8.4, 145.4, 24.8)], .7, GUM, spline='poly')
    # ── dumbbells under the mirror
    q = Gp('brack'); RX0, RX1 = -236., -148.
    for x in (RX0+2, (RX0+RX1)/2, RX1-2): q.box(x-1, x+1, 157, 167, 0, 1.4, BLK, .3); q.tube([(x, 158.4, 1), (x, 164, 17)], .9, BLK, spline='poly')
    for y, z in ((158.8, 6), (162.6, 14)): q.sub(0, y, z, rx=.35).box(RX0, RX1, -3, 3, -.7, 0, mat('#3a3745', .4, .3), .2)
    for j, (y, z) in enumerate(((158.8, 6), (162.6, 14))):
        for i in range(9 if j else 8):
            x = RX0+6+i*(9.4 if j else 10.6); r = q.sub(x, y, z, rx=.35); R = (1.5+.09*i) if j else 2.1+.08*i; c = [PNK, DPK, mat('#3a3745', .5)][i % 3] if j else BLK
            t = r.sub(0, 0, R+.1, ry=math.pi/2); t.cyl(0, 0, -3.8, 3.8, .55, CHR, n=12)
            for a, b in ((-4, -1.9), (1.9, 4)): t.cyl(0, 0, a, b, R, c, n=10)
    for i, (x, r) in enumerate(((-138, 2.6), (-130, 3), (-121, 3.4))):   # kettlebells
        q = Gp('bkettle', x, 160); q.se(0, 0, r*.9, r, r, r*.92, [PNK, BLK, DPK][i], .9, 1, 30, 16); q.tube([(-r*.62, 0, r*1.5), (-r*.7, 0, r*2.3), (0, 0, r*2.75), (r*.7, 0, r*2.3), (r*.62, 0, r*1.5)], r*.2, STL)
    # ── the cage with a bar and a bench
    q = Gp('bcage', -300, 34)
    for x in (-20, 20):
        for y in (-13, 13): q.box(x-1.2, x+1.2, y-1.2, y+1.2, 0, 66, BLK, .3)
        q.box(x-1.2, x+1.2, -13, 13, 64, 66.4, BLK, .3); q.box(x-1.2, x+1.2, -15, 15, 0, 1.8, BLK, .3); q.tube([(x, -12, 17), (x, 12, 17)], .6, PNK, spline='poly'); q.box(x-1.6, x+1.6, 13, 16.4, 25, 26, DPK, .3); q.box(x-1.6, x+1.6, 15.8, 16.6, 25, 28, DPK, .2)
    for y in (-13, 13): q.box(-20, 20, y-1.1, y+1.1, 64, 66.4, BLK, .3)
    q.box(-20, 20, -14.2, -12, 2, 4, BLK, .3)
    q = Gp('bbar', -300, 48.4, 27); r = q.sub(ry=math.pi/2); r.cyl(0, 0, -27.6, 27.6, .55, CHR, n=16)
    for s in (-1, 1): [r.cyl(0, 0, *(sorted((s*a, s*b))), R, m, n=36) for a, b, R, m in ((22.6, 24, 6.6, BLK), (24.1, 25.3, 6.6, PNK), (25.4, 26.3, 4.4, BLK), (26.4, 27, 1.2, STL))]
    q = Gp('bbench', -300, 32); q.box(-4.6, 4.6, -18, 14, 7, 9.6, VIN('#2a2733'), .9); q.box(-3.6, 3.6, -14, -12, 0, 7.4, BLK, .3); q.box(-3.6, 3.6, 9, 11, 0, 7.4, BLK, .3); q.box(-1, 1, -13, 10, 5, 7, BLK, .3); [q.box(-8, 8, y-1.2, y+1.2, 0, 1.4, BLK, .3) for y in (-13, 10)]
    # ── mats
    for k, (x, c) in enumerate(((-196, '#c24f8a'), (-160, '#7a5fc0'))): q = Gp('bmat%d' % k, x, 84); q.box(-9, 9, -23, 23, 0, .7, fabric(c, 3), .3); q.box(-7, 7, -20.4, -20, .66, .74, mat(shade(c, .4), .8), .02); q.box(-7, 7, 20, 20.4, .66, .74, mat(shade(c, .4), .8), .02)
    # ── lockers and a bench to change shoes
    q = Gp('block'); L0 = -226.
    for i in range(6): x = L0+i*13; q.box(x, x+12.8, 0, 12, 1.6, 52, mat('#4a3f5c', .5), .3); q.box(x+.7, x+12.1, 11.6, 12.6, 2.6, 51, [mat('#a8386f', .45), mat('#5a4c70', .45)][i % 2], .3); q.box(x+10, x+10.8, 12.4, 13.4, 24, 30, STL, .2); [q.box(x+3, x+9, 12.5, 12.75, 44+j*1.6, 44.6+j*1.6, BLK, .05) for j in range(3)]
    q.box(L0, L0+78, .6, 11, 0, 1.8, BLK, .2); q.sub(L0+20, 6, 52, rz=.3).se(0, 0, 3, 8, 4, 3, fabric('#e8dcc8', 2), .5, .6)
    q = Gp('bseat', -188, 31); q.box(-24, 24, -5.4, 5.4, 6.8, 8.6, OAK, .5)
    for x in (-18, 18): q.box(x-.9, x+.9, -4.4, 4.4, 0, 7, BLK, .3)
    # ── water
    q = Gp('bwater', -138, 7); q.box(-5.4, 5.4, -6, 5, 0, 26, WHT, .8); q.box(-4, 4, 4.4, 5.4, 15, 21, BLK, .3); q.box(-3.6, 3.6, 4, 7, 13.6, 14.4, STL, .2); [q.cyl(x, 5.8, 17.6, 19, .5, mat(c, .4), n=10) for x, c in ((-2, '#4fa8ff'), (2, '#ff5f6a'))]; q.lathe(0, -.6, [(2, 26), (2.4, 28), (4.8, 30), (4.9, 39), (4, 41), (1, 41.6)], mat('#9fd0ff', .08), 40)
    # ── wall bars
    q = Gp('bbars')
    for y in (62, 84, 106): q.box(X1-5.6, X1, y-1, y+1, 0, 70, OAZ, .3)
    for i in range(11): z = 8+i*5.8; q.tube([(X1-4.4, 62, z), (X1-4.4, 106, z)], .8, OAK, spline='poly')
    # ── the plate that the bag hangs from
    q = Gp('bhook', -240, 58); q.box(-6, 6, -6, 6, 80.4, 82, BLK, .3); q.torus(0, 0, 79.6, 1, .25, STL, 'x', 16)
    HX = [(0, 0)]+[(math.cos(k*math.pi/3+math.pi/6)*41.6, math.sin(k*math.pi/3+math.pi/6)*41.6) for k in range(6)]
    LG = {'base': [light('AREA', P(-206, 85, 78), 34, '#e6d8ff', 4, target=P(-206, 85.1, 0), size_y=3)],
          'neon': [light('AREA', P(-206+x, 88+y, 76), 5.4, W_, 1, target=P(-206+x, 88.1+y, 0), size_y=1) for x, y in HX]+[light('AREA', P(-206, 166.4, 75.6), 9, W_, 5.8, target=P(-206, 120, 20), size_y=.08)]+[light('AREA', P(x, 166, 41), 5, W_, .08, target=P(-206, 120, 41), size_y=1.7) for x in (X0+2, X1-2)],
          'pend': [light('AREA', P(X0+1.6, 85, 72), 8, W_, 3.9, target=P(X0+26, 85, 0), size_y=.08), light('AREA', P(X1-1.6, 100, 72), 8, W_, 3, target=P(X1-26, 100, 0), size_y=.08)],
          'lamp': [light('SPOT', P(x, y, 78), 12, W_, .12, spot=1.25, target=P(x, y+t, 0)) for x, y, t in ((-283, 112, 8), (-206, 140, 8), (-160, 140, 8), (-300, 40, 0), (-186, 30, -8))],
          'fire': [light('AREA', P(-300, 34, 70), 7, W_, .8, target=P(-300, 34, 0), size_y=.4)], 'tree': [light('AREA', P(LX, 4, 58), 5, W_, .7, target=P(LX, 40, 0), size_y=.1)]}
    for l in LG['pend']: l.data.shape = 'RECTANGLE'
    STEP = {'btrim': 14, 'bpipes': 12, 'bmirror': 16, 'block': 9, 'bcage': 10, 'bmat0': 6, 'bmat1': 6, 'bbars': 10}
    VIEWS = {'a': [-104, 6, 37, 82, 30], 'b': [-110, 150, 37, 80, 115], 'c': [-316, 160, 40, 78, 220], 'd': [-206, 60, 37, 84, 0]}; TINT = {'lamp': ('#ffd9b0', 1), 'pend': ('#7a5cff', 1.4), 'neon': ('#ff3d9a', 2), 'tree': ('#ffc890', 1), 'fire': ('#ff9fd0', 1), 'base': (None, .35)}; NAME, FILE = 'GYMFPS', 'room-data-6.js'

S = setup(1280, 720, 40, '#6a5a9a', .05); S.view_settings.exposure = 1.35
obs = [o for o in COL.objects if 'layer' in o]
if MODE == 'preview':
    cam = bpy.data.cameras.new('cam'); cam.sensor_width = 36; cam.lens = 15; cam.clip_start = .01; co = bpy.data.objects.new('cam', cam); COL.objects.link(co); S.camera = co
    for k, (c, e) in TINT.items():
        for l in LG[k]: l.data.energy *= e; l.data.color = lin(c) if c else l.data.color
    S.render.resolution_x, S.render.resolution_y = json.loads(os.environ.get('RES', '[960,540]')); S.cycles.samples = int(os.environ.get('SMP', 24)); S.render.film_transparent = False
    for n in os.environ.get('VIEW', 'abcd'): v_ = VIEWS[n]; co.location = P(*v_[:3]); co.rotation_euler = (math.radians(v_[3]), 0, math.radians(v_[4])); S.render.filepath = f'{OUT}/{ROOM}-{n}.png'; bpy.ops.render.render(write_still=True)
    sys.exit()

# ───────── the bake is the kitchen's own; only the sizes, the grid of probes and the names differ
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kitchen.py'), encoding='utf8').read(); src = src[src.index('# ───────── bake (the same'):]
def swap(a, b):
    global src
    assert src.count(a) == 1, a; src = src.replace(a, b)
swap("nodes = {}; STEP = {'ktable': 4, 'kcab': 4.6, 'kttable': 3, 'ktrim': 10, 'kslat': 15, 'kcurt': 7, 'kcurtR': 7, 'krug': 5, 'kfridge': 5, 'kfrdoor': 5}", "nodes = {}")
swap("AT = {'floor': (5, 5), 'ceil': (202, 5), 'back': (5, 186), 'front': (202, 186), 'left': (5, 281), 'right': (202, 281)}; AW, AH = 400, 376", "_w, _d = X1-X0+5, Y1-Y0+5; AT = {'floor': (5, 5), 'ceil': (5+_w, 5), 'back': (5, 5+_d), 'front': (5+_w, 5+_d), 'left': (5, 10+_d+H), 'right': (5+_w, 10+_d+H)}; AW, AH = int(5+2*_w), int(15+_d+2*H)")
swap("PXL = 3.0", "PXL = 2.4")
swap("PG = {'lo': [-328, -219, 7], 'st': [12, 12, 15], 'n': [17, 15, 6]}", "PG = {'lo': [X0+4, Y0+4, 7], 'st': [12, 12, 15], 'n': [int((X1-X0-8)//12+1), int((Y1-Y0-8)//12+1), 6 if H > 85 else 5]}")
swap("/* written by blender/kitchen.py: the kitchen and its baked light */\\nwindow.KITCHENFPS=", "/* written by blender/annex.py: '+ROOM+' and its baked light */\\nwindow.'+NAME+'="); swap("/room-data-4.js", "/'+FILE+'")
exec(compile(src, 'kitchen.py: bake', 'exec'))
