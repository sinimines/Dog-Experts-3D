"""The kitchen-lounge behind the left door of the main room. A room of its own: it is baked alone, the two old rooms are not touched.
Run: python3 kitchen.py OUT_DIR [preview|bake] [--fast]      → OUT_DIR/room-data-4.js
World units as in room_fps.py: x right, y away from the entrance, z up. The door is in the wall x = -138, y -131 … -97."""
import sys, os, json, math, random, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from lib import *
OUT = os.path.abspath(sys.argv[1]); MODE = sys.argv[2] if len(sys.argv) > 2 else 'bake'; os.makedirs(OUT, exist_ok=True); fast = '--fast' in sys.argv
reset(); COL = lib.COL; rng = random.Random(11)
_se, _la, _tu, _to = G.se, G.lathe, G.tube, G.torus            # light meshes: this geometry runs in real time
G.se = lambda s, x, y, z, rx, ry, rz, m, e1=1, e2=1, nu=40, nv=20, dent=0: _se(s, x, y, z, rx, ry, rz, m, e1, e2, max(6, int(nu*(.8 if max(rx, ry, rz) > 8 else .5))), max(4, int(nv*(.8 if max(rx, ry, rz) > 8 else .5))))
G.lathe = lambda s, x, y, prof, m, n=40, ry=1, cap=True: _la(s, x, y, prof, m, max(8, int(n*.6)), ry, cap)
def _tube(s, pts, r, m, closed=False, res=8, spline='smooth'):
    o = _tu(s, pts, r, m, closed, max(2, res//2), spline); big = max(r) if isinstance(r, (list, tuple)) else r; o.data.bevel_resolution = 0 if big < .4 else 1 if big < 1 else 2; return o
G.tube = _tube
G.torus = lambda s, x, y, z, R, r, m, axis='z', n=48: _to(s, x, y, z, R, r, m, axis, max(8, int(n*.5)))
X0, X1, Y0, Y1, H = -330., -138., -222., -46., 90.
WORLD = Matrix.Scale(U, 4)
def Gp(layer, x=0, y=0, z=0, rz=0, sc=1, state=None): return G(WORLD @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(sc, 4), layer, state)
DH, DY0, DY1 = 58., -131., -97.; WY0, WY1, WZ0, WZ1 = -166., -94., 23., 77.
SIDES = {'back': ((X0, Y1), (1, 0), X1-X0, (0, -1), []), 'front': ((X1, Y0), (-1, 0), X1-X0, (0, 1), []),
         'left': ((X0, Y0), (0, 1), Y1-Y0, (1, 0), [(WY0-Y0, WY1-Y0, WZ0, WZ1)]), 'right': ((X1, Y1), (0, -1), Y1-Y0, (-1, 0), [(Y1-DY1, Y1-DY0, 0, DH)])}
def wallpt(w, a, z, o=0): (ox, oy), (dx, dy), L, (nx, ny), _ = SIDES[w]; return (ox+dx*a+nx*o, oy+dy*a+ny*o, z)
def panels(w):
    L = SIDES[w][2]; hs = SIDES[w][4]; xs = sorted({0, L, *[v for h in hs for v in h[:2]]}); zs = sorted({0, H, *[v for h in hs for v in h[2:]]})
    return [(a, b, c, d) for a, b in zip(xs, xs[1:]) for c, d in zip(zs, zs[1:]) if not any(h[0] < (a+b)/2 < h[1] and h[2] < (c+d)/2 < h[3] for h in hs)]
def poly2(gr, pts, m): return gr.add(pts, [tuple(range(len(pts)))], m, False)

# ───────── what everything is made of: light oak, warm plaster, sage tiles, linen
OAK = lambda k='woodx', t=0: mat(shade('#b98a58', t), .45, kind=k, scale=8, c2=shade('#96693f', t), bump=.18)
OX, OY, OZ = OAK('woodx'), OAK('wood'), OAK('woodz'); PLA = mat('#c9b49a', .92, kind='noise', scale=.55, c2='#bba58a', bump=.16); CEI = mat('#bda88e', .95, kind='noise', scale=.5, c2='#b19c82', bump=.1)
FRONT = mat('#e4d8c4', .55); STONE = mat('#e9e1d4', .28, kind='noise', scale=3.2, c2='#d6cab8', bump=.02); BRASS = mat('#dcb468', .3, .35); INK = mat('#2a2622', .45); WHT = mat('#f6f1e7', .22); LINEN = fabric('#e6dac6', 1.8); SAGE = fabric('#7d9078', 1.5); TERRA = fabric('#c07a55', 1.6); OCHRE = fabric('#d2a354', 1.6); CREAM = fabric('#efe5d3', 1.4)

# ───────── shell
sh = Gp('shell'); g = Gp('ktrim')
for w in SIDES:
    for a, b, c, d in panels(w): poly2(sh, [wallpt(w, a, c), wallpt(w, b, c), wallpt(w, b, d), wallpt(w, a, d)], PLA)
poly2(sh, [(X0, Y0, -1.2), (X1, Y0, -1.2), (X1, Y1, -1.2), (X0, Y1, -1.2)], mat('#2a1d14', .9)); poly2(sh, [(X0, Y1, H), (X1, Y1, H), (X1, Y0, H), (X0, Y0, H)], CEI)
bw = (Y1-Y0)/16
for i in range(16):                                               # wide light planks from the door to the window
    y = Y0+i*bw; x = X1; first = True
    while x > X0:
        ln = 20+rng.random()*60 if first else 62+rng.random()*36; first = False; x1 = max(X0, x-ln); x1 = X0 if x1-X0 < 16 else x1; k = round(rng.uniform(-.13, .07), 2)
        sh.box(x1+.12, x-.12, y+.12, y+bw-.12, -1.2, rng.uniform(-.05, .02), mat(shade('#a87f55', k), .42, kind='woodx', scale=10, c2=shade('#8a623d', k), bump=.14), .2); x = x1
def bar(w, a, b, z0, z1, d, m, r=.4): p, q = wallpt(w, a, 0, -.2), wallpt(w, b, 0, d); g.box(min(p[0], q[0]), max(p[0], q[0]), min(p[1], q[1]), max(p[1], q[1]), z0, z1, m, r)
for w, spans in {'back': [(0, 12), (181, 192)], 'front': [(0, 192)], 'left': [(0, 63), (121, 176)], 'right': [(0, Y1-DY1-3.4), (Y1-DY0+3.4, 176)]}.items():
    for a, b in spans: bar(w, a, b, 0, 3.2, 1.1, OX if w in ('back', 'front') else OY)
for x in (-298, -234, -170): g.box(x-2.4, x+2.4, Y0, Y1, H-4.4, H+1, OY, .5)
for a, b in ((DY0-3.4, DY0), (DY1, DY1+3.4)): g.box(X1-1.7, X1+3.2, a, b, 0, DH+3.4, OZ, .4)                       # the door case on this side
g.box(X1-1.7, X1+3.2, DY0, DY1, DH, DH+3.4, OY, .4)
# window: a deep oak box, one post and one bar
for a, b in ((WY0-3, WY0), (WY1, WY1+3)): g.box(X0-6, X0+1.6, a, b, WZ0-3, WZ1+3, OZ, .4)
g.box(X0-6, X0+1.6, WY0, WY1, WZ1, WZ1+3, OY, .4); g.box(X0-6, X0+3.4, WY0-4.4, WY1+4.4, WZ0-2.6, WZ0, OY, .5); g.box(X0-4.4, X0-2.6, -131, -129, WZ0, WZ1, OZ, .3); g.box(X0-4.4, X0-2.6, WY0, WY1, 58, 59.8, OY, .3)
g.tube([(X0+4.4, WY0-20, 83), (X0+4.4, WY1+20, 83)], .6, INK, spline='poly')
for y in (WY0-20, WY1+20): g.ball(X0+4.4, y, 83, 1.2, INK, 12)
for y in (WY0-17, WY1+17): g.box(X0-.2, X0+4.6, y-.5, y+.5, 82.4, 83.6, INK, .2)
def curtain(n, y0, y1):                                            # linen in soft folds, down to the floor
    q = Gp(n); ny, nz = 34, 9; V_ = []
    for j in range(nz):
        for i in range(ny+1): u = i/ny; z = 82.4-j/(nz-1)*81.4; V_.append((X0+4.4+1.7*math.sin(u*math.pi*10)*(.8+.3*j/(nz-1))+.3*math.sin(u*9+j), y0+(y1-y0)*u, z))
    F_ = [(j*(ny+1)+i, j*(ny+1)+i+1, (j+1)*(ny+1)+i+1, (j+1)*(ny+1)+i) for j in range(nz-1) for i in range(ny)]
    q.add(V_, [f[::-1] for f in F_], LINEN); q.add([(x-.3, y, z) for x, y, z in V_], F_, LINEN)
curtain('kcurt', WY0-17, WY0-1); curtain('kcurtR', WY1+1, WY1+17)

# ───────── the slatted wall behind the sofa
q = Gp('kslat'); q.box(-302, -226, Y0+1.6, Y0+2.4, 0, H-.2, mat('#4a3423', .8), .1)
for i in range(26): x = -301.6+i*2.94; q.box(x, x+1.7, Y0+2.2, Y0+4, 0, H-.2, OZ, .3).modifiers['b'].segments = 1

# ───────── the kitchen along the right-hand wall
CT = 15.4; CY = Y1-14.; ST0, ST1 = -262., -240.
q = Gp('ktile'); TL = [mat(c, .16, kind='noise', scale=1.4, c2=shade(c, -.12), bump=.05) for c in ('#8fa88c', '#86a085', '#99b096', '#7f997f')]
nx_ = 33; tw = (322-176)/nx_
for i in range(nx_):
    for j in range(4):
        x, z = -322+i*tw, CT+.1+j*4.42; q.box(x+.09, x+tw-.09, Y1-.7-rng.random()*.12, Y1+.1, z+.09, z+4.33, rng.choice(TL), .26).modifiers['b'].segments = 2
q.box(-322, -176, Y1-.3, Y1+.1, CT, CT+17.8, mat('#d8cdb8', .9), .05)
q = Gp('kcab'); SX0, SX1 = -298., -282.
for a, b in ((-322, ST0), (ST1, -174)):
    q.box(a, b, CY+2.4, Y1, 0, 2.2, INK, .1); q.box(a, b, CY+.7, Y1, 2.2, CT-1.3, mat('#d9ccb6', .6), .2)
    n = round((b-a)/16.4)
    for i in range(n):
        u, v = a+(b-a)*i/n, a+(b-a)*(i+1)/n; dr = i % 3 == 1
        if dr:
            for z0, z1 in ((2.4, 7.8), (8.1, CT-1.7)): q.box(u+.16, v-.16, CY, CY+.9, z0, z1, FRONT, .22); q.box((u+v)/2-2.4, (u+v)/2+2.4, CY-.5, CY+.1, z1-1.2, z1-.8, BRASS, .15)
        else: q.box(u+.16, v-.16, CY, CY+.9, 2.4, CT-1.7, FRONT, .22); q.box(v-1.6, v-1.2, CY-.5, CY+.1, CT-6.6, CT-2.6, BRASS, .15)
    if a < SX0 < b:
        for u, v, s, t in ((a, SX0, CY-.8, Y1), (SX1, b, CY-.8, Y1), (SX0, SX1, CY-.8, CY+3.2), (SX0, SX1, Y1-3.4, Y1)): q.box(u, v, s, t, CT-1.3, CT, STONE, .16)
    else: q.box(a, b, CY-.8, Y1, CT-1.3, CT, STONE, .25)
WS = mat('#efe9de', .2); q.box(SX0, SX1, CY+3, Y1-3.2, CT-6, CT-5.4, WS, .1)
for a in ((SX0-.3, SX0+.3, CY+3, Y1-3.2), (SX1-.3, SX1+.3, CY+3, Y1-3.2), (SX0, SX1, CY+2.9, CY+3.5), (SX0, SX1, Y1-3.7, Y1-3.1)): q.box(*a, CT-6, CT-.2, WS, .1)
q.cyl(-290, Y1-7, CT-5.5, CT-5.2, 1, mat('#8f8a80', .3, .8)); q.cyl(-290, Y1-2, CT, CT+1, 1, BRASS); q.tube([(-290, Y1-2, CT+.6), (-290, Y1-2, CT+8), (-290, Y1-3.4, CT+10.4), (-290, Y1-6, CT+10.2), (-290, Y1-7, CT+7.8)], .55, BRASS); q.tube([(-288.6, Y1-2, CT+1.6), (-286.6, Y1-2.4, CT+2.6)], .35, BRASS, spline='poly')
# stove: white enamel, an oven with a window, four knobs
q = Gp('kstove'); EN = mat('#f3eee4', .22); q.box(ST0+.2, ST1-.2, CY-.4, Y1, 1.6, CT-.6, EN, .7); q.box(ST0+.2, ST1-.2, CY-1, Y1, CT-.9, CT+.1, mat('#33302f', .3), .3); q.box(ST0+1, ST1-1, CY+1, Y1, 0, 1.8, INK, .1)
q.box(ST0+2, ST1-2, CY-1.2, CY-.2, 2.6, 10.6, EN, .5); q.box(ST0+4.6, ST1-4.6, CY-1.5, CY-.9, 3.9, 8.6, mat('#241d1b', .12), .4); q.tube([(ST0+3.6, CY-2.4, 9.8), (ST1-3.6, CY-2.4, 9.8)], .4, BRASS, spline='poly')
for x in (ST0+4, ST1-4): q.tube([(x, CY-2.4, 9.8), (x, CY-1, 9.8)], .3, BRASS, spline='poly')
for i in range(4): k = q.sub(ST0+5+i*4, CY-.4, 12.7, rx=math.pi/2); k.cyl(0, 0, 0, 1.1, .85, INK, n=20)
for x in (-256.4, -245.6):
    for y in (CY+3.9, Y1-3.6): q.torus(x, y, CT+.5, 2.6, .28, mat('#191716', .5, .3), n=28); q.cyl(x, y, CT, CT+.4, 1.2, mat('#191716', .5)); [q.box(x-(3 if a else .2), x+(3 if a else .2), y-(.2 if a else 3), y+(.2 if a else 3), CT+.5, CT+.85, mat('#191716', .5, .3), .08) for a in (0, 1)]
# plaster hood with an oak lip
q = Gp('khood'); HP = [(ST0-1.5, ST1+1.5, 14, 47), (ST0-1.5, ST1+1.5, 14, 52), (ST0+2.2, ST1-2.2, 11, 64), (ST0+3.4, ST1-3.4, 10, H)]
V_ = [(x, y, z) for a, b, d, z in HP for x, y in ((a, Y1), (a, Y1-d), (b, Y1-d), (b, Y1))]; q.add(V_, [(j*4+i, j*4+i+1, j*4+i+5, j*4+i+4) for j in range(3) for i in range(3)], PLA, False, bevel=.5); q.box(ST0-2, ST1+2, Y1-14.6, Y1, 45.4, 47.6, OX, .4); q.box(ST0+1, ST1-1, Y1-12, Y1-2, 45.1, 45.5, mat('#3a3532', .4, .5), .1)
# the open shelf with plates, bowls and the spices from the old kitchen
q = Gp('kshelf'); SZ = 33.2
for a, b in ((-322, -266), (-236, -176)):
    q.box(a, b, Y1-8, Y1, SZ, SZ+1.3, OX, .3)
    for x in (a+5, b-5): q.box(x-.4, x+.4, Y1-6.4, Y1, SZ-.8, SZ, BRASS, .1); q.box(x-.4, x+.4, Y1-.9, Y1, SZ-4, SZ, BRASS, .1)
z = SZ+1.3
for i in range(6): q.lathe(-312, Y1-4, [(1.8, z+i*.5), (3.5, z+.5+i*.5), (3.4, z+.62+i*.5), (1.7, z+.2+i*.5)], WHT if i % 3 else mat('#8fa88c', .25), 34)
for i in range(4): q.lathe(-303.4, Y1-4, [(1, z+i*.8), (2.5, z+1.7+i*.8), (2.3, z+1.7+i*.8), (.9, z+.4+i*.8)], mat(['#e9dfcd', '#c98a62', '#e9dfcd', '#8fa88c'][i], .3), 30)
for i in range(3): q.lathe(-296+i*3.3, Y1-4.2, [(1, z), (1.25, z+3.4), (1.1, z+3.4), (.9, z+.3)], mat('#dfeae8', .05, coat=1), 18)
q.lathe(-277, Y1-4, [(2, z), (2.7, z+3.6), (2.9, z+3.8), (2.4, z+3.8), (2.2, z+3)], mat('#c98a62', .7), 26); q.cyl(-277, Y1-4, z+2.8, z+3.2, 2.2, mat('#3a2618', .95), n=18)
rp = random.Random(4)
for i in range(11):                                              # a trailing plant
    a = rp.uniform(-2.7, .3); P_ = [(-277, Y1-4, z+3.4)]; dx, dy = math.cos(a), min(-.12, math.sin(a)); L_ = rp.uniform(5, 17)
    for k in range(1, 7): u = k/6; P_.append((-277+dx*(2.4+3.4*u)+math.sin(k*1.7+i)*.4, Y1-4+dy*(2.4+2.6*u), z+4.4+1.2*math.sin(u*2.2)-L_*u*u))
    q.tube(P_, .14, mat('#5b7a4a', .7), spline='poly')
    for k in range(1, 7):
        x, y, zz = P_[k]
        for s_ in (-1, 1): q.se(x+s_*.7, y-.2, zz, .95, .3, .7, mat(rp.choice(['#5f8a55', '#729c62', '#4f7a49']), .6), nu=12, nv=8)
for x, c, h in ((-232, '#e8414f', 4), (-228.4, '#f0c64a', 5), (-224.8, '#6fae7c', 4), (-221.2, '#f2efe8', 6), (-217.6, '#b07a4a', 5), (-214, '#c8323f', 3.6)):       # spices: the same six colours as in «Happy New Year»
    q.lathe(x, Y1-4, [(1.35, z), (1.45, z+.3), (1.45, z+h*.62)], mat(c, .3), 18); q.lathe(x, Y1-4, [(1.45, z+h*.62), (1.45, z+h*.8), (1.1, z+h*.9)], mat('#dfe8e2', .06, coat=1), 18); q.cyl(x, Y1-4, z+h*.88, z+h*1.12, 1.25, OX, n=16)
for i, (c, w_, h) in enumerate((('#c07a55', 1.5, 8.4), ('#e4d8c4', 1.9, 9.2), ('#6f8668', 1.3, 7.8), ('#d2a354', 1.6, 8.8))): x = -207+i*2.05; q.box(x-w_/2, x+w_/2, Y1-7, Y1-.6, z, z+h, mat(c, .7), .2)
for i in range(4): x = -194+i*4.2; q.lathe(x, Y1-4, [(1, z), (1.5, z+.5), (1.6, z+2.7), (1.42, z+2.7), (1.3, z+.6)], mat(['#e9dfcd', '#8fa88c', '#c98a62', '#e9dfcd'][i], .25), 24); q.torus(x+2, Y1-4, z+1.5, .8, .2, mat(['#e9dfcd', '#8fa88c', '#c98a62', '#e9dfcd'][i], .25), 'y', 18)
q.tube([(-262, Y1-1.8, 30), (-240, Y1-1.8, 30)], .3, BRASS, spline='poly')
for i, k_ in enumerate((0, 1, 2)):
    x = -258+i*3.6; q.tube([(x, Y1-1.8, 29.8), (x, Y1-2, 23.6)], .22, OZ if k_ else BRASS, spline='poly')
    if k_ == 0: q.se(x, Y1-2.2, 22.6, 1.4, .9, 1.1, BRASS, nu=18, nv=10)
    elif k_ == 1: q.se(x, Y1-2, 22.4, 1.1, .3, 1.7, OZ, nu=16, nv=10)
    else: q.box(x-1, x+1, Y1-2.2, Y1-1.8, 20.8, 24, OZ, .2)
# the fridge: cream, round, a bit retro. The door is a thing of its own
FX0, FX1 = -171., -150.; FM = mat('#e9dcc2', .22, coat=.4); FI = mat('#f4f1ea', .35)
q = Gp('kfridge'); q.box(FX0, FX0+1.4, Y1-17, Y1-.2, 1.6, 45, FM, .6); q.box(FX1-1.4, FX1, Y1-17, Y1-.2, 1.6, 45, FM, .6); q.box(FX0, FX1, Y1-17, Y1-.2, 43.6, 45.4, FM, .8); q.box(FX0, FX1, Y1-17, Y1-.2, 1.6, 3, FM, .4); q.box(FX0+1, FX1-1, Y1-1.6, Y1-.3, 2, 44, FI, .1); q.box(FX0+1.4, FX1-1.4, Y1-15, Y1, 0, 1.8, INK, .1)
for z_ in (12.6, 22, 32): q.box(FX0+1.3, FX1-1.3, Y1-15.4, Y1-1.4, z_, z_+.4, mat('#dfe8ea', .1), .1)
q = Gp('kfrdoor'); q.box(FX0, FX1, Y1-20, Y1-17.2, 1.8, 45, FM, 1.3); q.box(FX0+1.6, FX1-1.6, Y1-17.3, Y1-16.9, 3.4, 43.4, FI, .1); q.tube([(FX1-3, Y1-20.1, 24), (FX1-3, Y1-21.6, 25), (FX1-3, Y1-21.6, 34), (FX1-3, Y1-20.1, 35)], .45, BRASS)
for x, z_, c in ((-165, 34, '#d2574a'), (-161.6, 37, '#d2a354'), (-166, 27, '#6f9a78')): q.sub(x, Y1-20.1, z_, rx=math.pi/2).cyl(0, 0, 0, .5, 1, mat(c, .3), n=18)
q.box(-164.4, -159.4, Y1-20.25, Y1-20, 28.6, 35.4, mat('#fbf6ea', .8), .05)
for i in range(4): q.box(-163.4, -160.4+(i % 2)*.6, Y1-20.35, Y1-20.2, 33.4-i*1.3, 33.7-i*1.3, mat('#8a7a68', .8), .02)
# aprons by the door
q = Gp('kapron'); q.box(X1-1.2, X1, -76, -54, 44, 46.4, OY, .4)
for y, F_ in ((-71, SAGE), (-59, TERRA)):
    q.sub(X1-1.2, y, 45.2, ry=-math.pi/2).cyl(0, 0, 0, 2, .5, BRASS, n=14); q.tube([(X1-2.6, y, 45.4), (X1-2.4, y-1.6, 42), (X1-2.2, y-2.2, 39)], .22, F_, spline='poly'); q.tube([(X1-2.6, y, 45.4), (X1-2.4, y+1.6, 42), (X1-2.2, y+2.2, 39)], .22, F_, spline='poly')
    q.se(X1-1.9, y, 36, 1, 2.5, 3.6, F_, .4, .5); q.se(X1-2, y, 25.6, 1.3, 4.3, 8.6, F_, .35, .5); q.se(X1-3.2, y, 23, .5, 2.6, 2.4, F_, .4, .5)

# ───────── the dining table: two benches, six places
TX, TY, TT = -238., -116., 16.6
q = Gp('ktable', TX, TY); q.box(-31, 31, -12.5, 12.5, TT-1.7, TT, OX, .75); q.box(-27, 27, -9.4, 9.4, TT-3, TT-1.6, OX, .3)
for x in (-27, 27):
    for y in (-9, 9): q.lathe(x, y, [(.95, 0), (1.35, 6), (1.7, TT-1.8)], OZ, 24)
q.box(-15, 15, -4.2, 4.2, TT-.02, TT+.14, LINEN, .06)
for i, y in enumerate((-92., -140.)):
    q = Gp('kbench%d' % i, TX, y); q.box(-31, 31, -5.2, 5.2, 6.4, 7.7, OX, .5)
    for x in (-26, 26): q.box(x-.8, x+.8, -4.4, 4.4, 0, 6.5, OZ, .4)
    q.box(-26, 26, -.6, .6, 2.8, 4.2, OX, .3)
    for x in (-20, 0, 20): q.se(x, 0, 8.3, 8.4, 4.7, .85, (SAGE, TERRA, CREAM)[(x//20+1+i) % 3], .5, .35, 34, 12)
q = Gp('kcandle', TX, TY, TT)
for x, h in ((8.4, 7.6), (13, 5.8)): q.lathe(x, 0, [(1.9, 0), (1.9, .4), (.6, .8), (.5, 2), (.95, 2.4), (.95, 3)], BRASS, 26); q.cyl(x, 0, 2.6, 2.6+h, .62, mat('#f5ecdc', .5, emit=.1), n=16)
q = Gp('ksill', X0-1.2, 0, WZ0)
for y, r, h, c in ((-159.6, 1.9, 7.4, '#efe7d8'), (-155.6, 1.5, 5.2, '#8fa88c'), (-98.6, 1.7, 6.2, '#efe7d8')):
    for k in range(4): z_ = h*k*.22; q.lathe(0, y, [(r*(1-k*.2), z_), (r*(1-k*.2)*.35, z_+h*.33)], mat(c, .35), 26)
q.cyl(0, -152, 0, 2.6, 1.1, mat('#f5ecdc', .5, emit=.1), n=20); q.lathe(0, -152, [(1.7, 0), (1.75, .5), (1.5, .5)], BRASS, 26)
# pendants (the bulbs are lit in the game)
q = Gp('kpend', TX, TY)
def soft(P_, k=4):                                                                              # the same profile without corners
    P_ = [np_(p) for p in P_]; o = []
    for i in range(len(P_)-1):
        a, b, c, d = P_[max(0, i-1)], P_[i], P_[i+1], P_[min(len(P_)-1, i+2)]
        for j in range(k): t = j/k; o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[tuple(P_[-1])]
np_ = lambda p: Vector(p)
for x in (-13, 13):                                                                             # open from below: the bulb is seen and shines on the table
    q.tube([(x, 0, H-4), (x, 0, 55)], .18, INK, spline='poly'); q.cyl(x, 0, H-1, H, 1.8, INK); q.cyl(x, 0, 54.6, 56.4, .8, INK, n=24)
    q.lathe(x, 0, soft([(7.6, 47.4), (7.3, 49.4), (5.6, 52.2), (2.4, 54), (.7, 54.8)]), mat('#e6d9c2', .5), 110, cap=False); q.lathe(x, 0, soft([(7.6, 47.4), (7.25, 47.6), (6.95, 49.3), (5.3, 51.9), (2.2, 53.6), (.05, 54.2)])[::-1], mat('#f7ecd6', .6), 110, cap=False)

# ───────── the tea corner
def arcback(q, R, z, t, h, m, a0=math.pi*.97, a1=math.pi*2.03, n=34, k=14):      # a soft round back: one swept oval, thinner and lower towards the ends
    V_, F_ = [], []
    for i in range(n+1):
        u = i/n; a = a0+(a1-a0)*u; e = max(.02, 1-abs(2*u-1)**5)**.5; c = 1-.32*abs(2*u-1)**2.4
        for j in range(k):
            b = j/k*2*math.pi; C2, S2 = math.cos(b), math.sin(b); r = R+math.copysign(abs(C2)**.8, C2)*t*e+S2*.7; V_.append((r*math.cos(a), r*math.sin(a)-.3, z-h*(1-c)*.9+math.copysign(abs(S2)**.75, S2)*h*c*e))
    for i in range(n):
        for j in range(k): F_.append((i*k+j, i*k+(j+1) % k, (i+1)*k+(j+1) % k, (i+1)*k+j))
    F_.append(tuple(range(k))[::-1]); F_.append(tuple(n*k+j for j in range(k))); o = q.add(V_, F_, m); bm_ = __import__('bmesh').new(); bm_.from_mesh(o.data); __import__('bmesh').ops.recalc_face_normals(bm_, faces=bm_.faces); bm_.to_mesh(o.data); bm_.free()
CXT, CYT = -264., -177.; q = Gp('krug', CXT, -186.)
JU = ['#d8c4a0', '#cdb68f', '#d8c4a0', '#cdb68f', '#8fa088', '#d8c4a0']
oval = lambda rx, ry, z, n=64: [(rx*math.cos(a/n*6.2832), ry*math.sin(a/n*6.2832), z) for a in range(n)]
for i in range(13): k = (13-i-.4)/13; q.tube(oval(46*k, 26*k, -.6+.08*(i % 2)), 1.85, fabric(JU[i % 6], 3), True, 2, 'poly')
q.add([(x, y, .25) for x, y, _ in oval(46, 26, 0)], [tuple(range(64))], fabric('#cdb68f', 3), False)
q = Gp('kttable', CXT, CYT); q.lathe(0, 0, [(6, .8), (5.6, 1.9), (1.9, 2.8), (1.6, 7.6), (3.8, 9), (9.1, 9.3), (9.5, 9.8), (9.3, 10.6), (8.7, 10.8)], OX, 104)
q = Gp('ksofa', -264, -211); q.box(-21, 21, -9, 9.4, 2.4, 5, OX, .6)
for x in (-18, 18):
    for y in (-7, 7.4): q.cyl(x, y, 0, 2.6, .9, OZ, .7)
for x in (-10.4, 10.4): q.se(x, 1.2, 7.3, 10.3, 8.7, 3, CREAM, .42, .32, 44, 18); q.sub(x, -6.4, 15.3, rx=.16).se(0, 0, 0, 10.2, 2.7, 6.6, CREAM, .45, .4, 44, 18)
q.sub(-17.4, -3.8, 13.8, rx=.24, ry=.2).se(0, 0, 0, 4.6, 1.8, 4.4, TERRA, .45, .5); q.sub(17.6, -3.8, 13.6, rx=.24, ry=-.25).se(0, 0, 0, 4.6, 1.8, 4.4, SAGE, .45, .5)
for i, (x, rz) in enumerate(((-297.5, -math.pi/2), (-230.5, math.pi/2))):                       # low round chairs: local +y is where the sitter looks
    q = Gp('kch%d' % i, x, CYT, 0, rz); C_ = SAGE if i else OCHRE
    for a in range(4): t = a*math.pi/2+.78; q.cyl(5.4*math.cos(t), 5.4*math.sin(t), 0, 2.6, .9, OZ, 1.1)
    q.lathe(0, 0, [(7.4, 2.6), (8.4, 3.4), (8.6, 7), (8, 8.6)], C_, 44); q.se(0, 1, 8.6, 7.6, 7.4, 1.7, C_, .5, .9, 40, 14)
    arcback(q, 7.4, 12.8, 2.3, 5.6, C_)
q = Gp('kcord', CXT, -181); q.tube([(0, 0, H), (0, 0, 73)], .2, INK, spline='poly'); q.cyl(0, 0, H-1, H, 2, INK); q.cyl(0, 0, 71.4, 73, 1.6, INK)

# ───────── the bench in the window
q = Gp('kwbench'); BY0, BY1 = -160., -100.; q.box(X0, X0+15, BY0, BY1, 0, 6.4, FRONT, .3); q.box(X0, X0+15.6, BY0-.4, BY1+.4, 6, 7.1, OY, .4)
for i in range(3): a, b = BY0+i*20, BY0+(i+1)*20; q.box(X0+14.7, X0+15.4, a+.4, b-.4, .9, 5.7, FRONT, .22); q.sub(X0+15.5, (a+b)/2, 3.5, ry=math.pi/2).cyl(0, 0, 0, .6, .6, BRASS, n=14)
q.se(X0+8, -145, 8, 7.6, 14.6, 1.25, LINEN, .4, .3, 44, 12); q.se(X0+8, -115, 8, 7.6, 14.6, 1.25, LINEN, .4, .3, 44, 12)
for y, F_, a in ((-155, TERRA, .3), (-130, OCHRE, -.1), (-105, SAGE, -.3)): q.sub(X0+4.4, y, 13.2, rz=a, ry=.22).se(0, 0, 0, 1.9, 4.8, 4.6, F_, .45, .5)

# ───────── a low chest with candles and dry grass, an olive tree
q = Gp('kcred'); a, b = -212, -162; q.box(a, b, Y0+.4, Y0+12.6, 3.4, 15, OX, .5)
for x in (a+4, b-4):
    for y in (Y0+2.4, Y0+10.6): q.cyl(x, y, 0, 3.6, .7, OZ, 1)
for i in range(25): x = a+1.2+i*1.94; q.box(x, x+1.2, Y0+12.4, Y0+13.2, 4.4, 14, OZ, .3).modifiers['b'].segments = 1
q.lathe(-169, Y0+6, [(2.4, 15), (3.6, 18), (3.2, 22), (1.6, 24), (1.5, 26), (1.9, 26.6)], mat('#8f7f6c', .8, kind='noise', scale=2, bump=.3), 30)
rp = random.Random(9)
for i in range(9):
    an, le = rp.uniform(0, 6.28), rp.uniform(.1, .32); T_ = (-169+math.cos(an)*le*16, Y0+7+abs(math.sin(an))*le*9, 26+rp.uniform(12, 18)); q.tube([(-169, Y0+6, 26), (-169+math.cos(an)*le*4, Y0+6.4, 33), T_], .13, mat('#c9ad7c', .8)); q.sub(*T_, rx=-.2+rp.uniform(-.2, .2), ry=math.cos(an)*le).se(0, 0, 2, .9, .9, 3.6, mat(rp.choice(['#e3cfa4', '#d8c092', '#ecdcb8']), .95, kind='noise', scale=4, bump=.5), nu=16, nv=12)
for x, y, h in ((-205, 5, 5.6), (-201.6, 7.6, 3.8), (-202.6, 3.2, 7.4)): q.cyl(x, Y0+y, 15, 15+h, 1.3, mat('#f3e9d6', .55, emit=.1), n=22); q.cyl(x, Y0+y, 14.9, 15.3, 1.9, BRASS, n=22)
for i, (c, w_) in enumerate((('#6f8668', 8), ('#e4d8c4', 7.4), ('#c07a55', 6.6))): q.sub(-182, Y0+6.6, 15+i*1.3, rz=.1*i-.1).box(-w_/2, w_/2, -2.9, 2.9, 0, 1.24, mat(c, .7), .15)
q = Gp('kplant', -151, -207); q.lathe(0, 0, [(5, 0), (6.6, 3), (7, 9), (6.4, 11), (5.6, 11), (5.4, 9)], mat('#cbbba2', .85, kind='noise', scale=2, bump=.3), 64); q.cyl(0, 0, 8.6, 9.6, 5.6, mat('#3a2618', .95), n=24)
BRK = mat('#8d7a62', .85, kind='woodz', scale=6, bump=.4); q.tube([(0, 0, 9), (.8, .6, 20), (-.6, .4, 31), (.4, 1, 40)], [1.3, 1, .9, .5], BRK)
for i in range(15):
    a, z_ = i*2.4+.3, 26+i*1.6; L_ = 11-i*.35+rp.uniform(-1.5, 1.5); e_ = (math.cos(a)*L_, math.sin(a)*L_, z_+rp.uniform(5, 10)); e_ = (min(e_[0], 11), max(e_[1], -13), e_[2]); q.tube([(0, .5, z_), (e_[0]*.5, e_[1]*.5, z_+4), e_], [.45, .32, .14], BRK)
    for k in range(13):
        u = .3+.7*k/12; x, y, zz = e_[0]*u, e_[1]*u, z_+(e_[2]-z_)*u**.8+(1-u)*2; t = rp.uniform(0, 6.28); q.sub(x, y, zz, rz=t, ry=rp.uniform(-.9, .5)).se(1.5, 0, 0, 1.7, .5, .16, mat(rp.choice(['#7f9468', '#92a67a', '#6b8058', '#a3b48c']), .6), nu=12, nv=6)

# ───────── light, six groups; the game tints and dims each of them (src/kitchen.js, SCENES)
P = lambda x, y, z: (x*U, y*U, z*U); W_ = '#ffffff'
LG = {'base': [light('AREA', P(-234, -134, 84), 46, '#ffe6cc', 3.4, target=P(-234, -133.9, 0), size_y=3), light('AREA', P(X0-9, -130, 52), 15, '#8fb4ff', 1.7, target=P(-250, -132, 6), size_y=1.3), light('AREA', P(-128, -114, 30), 5, '#c9a8ff', .8, target=P(-200, -114, 24), size_y=1.3)],
      'lamp': [light('SPOT', P(TX+x, TY, 50.4), 13, W_, .12, spot=2.35, target=P(TX+x, TY+.1, 0)) for x in (-13, 13)]+[light('POINT', P(TX, TY, 46), .8, W_, .2)],
      'pend': [light('AREA', P((a+b)/2, Y1-6.6, SZ-.5), 5.2*(b-a)/60, W_, (b-a-3)*U, target=P((a+b)/2, Y1-6.2, 0), size_y=.03) for a, b in ((-322, -266), (-236, -176))]+[light('SPOT', P(-251, Y1-7, 44.8), 4, W_, .1, spot=1.9, target=P(-251, Y1-6.9, 0))],
      'neon': [light('POINT', P(CXT, -181, 60), 13, W_, .27)],
      'tree': [light('POINT', P(x, Y0+y, 15+h+1.6), .55, W_, .03) for x, y, h in ((-205, 5, 5.6), (-201.6, 7.6, 3.8), (-202.6, 3.2, 7.4))]+[light('POINT', P(X0+1.4, y, z), .16, W_, .05) for y, z in [(WY0+6+i*12, 74-2.4*abs(math.sin(i*1.05))) for i in range(6)]]+[light('POINT', P(X0-1.2, -152, WZ0+4.2), .4, W_, .03)]+[light('POINT', P(TX+x, TY, TT+2.6+h+1.7), .6, W_, .03) for x, h in ((8.4, 7.6), (13, 5.8))],
      'fire': [light('AREA', P(x, Y0+1.5, 45), 7, W_, 2.1, target=P(x+s*30, Y0+.6, 45), size_y=.05) for x, s in ((-303, -1), (-225, 1))]+[light('AREA', P(-264, Y0+7, 86.4), 3.2, W_, 1.8, target=P(-264, Y0+5, 0), size_y=.05)]}
for l in LG['fire'][:2]: l.rotation_euler = (Vector(P(l.location[0]/U+(-30 if l.location[0]/U < -264 else 30), Y0+.6, 45))-l.location).to_track_quat('-Z', 'Y').to_euler(); l.data.size, l.data.size_y = .05, 2.1
S = setup(1280, 720, 40, '#6a5a9a', .05); S.view_settings.exposure = 1.35
obs = [o for o in COL.objects if 'layer' in o]
if MODE == 'preview':
    cam = bpy.data.cameras.new('cam'); cam.sensor_width = 36; cam.lens = 15; cam.clip_start = .01; co = bpy.data.objects.new('cam', cam); COL.objects.link(co); v_ = json.loads(os.environ.get('VIEW', '[-142,-114,37,84,90]')); co.location = P(*v_[:3]); co.rotation_euler = (math.radians(v_[3]), 0, math.radians(v_[4])); S.camera = co
    for k, c, e in (('lamp', '#ffb066', 1), ('pend', '#ffca8a', 1), ('neon', '#ffb878', 1), ('tree', '#ffb050', 1.5), ('fire', '#ffa860', 1), ('base', None, .3)):
        for l in LG[k]: l.data.energy *= e; l.data.color = lin(c) if c else l.data.color
    S.render.resolution_x, S.render.resolution_y = json.loads(os.environ.get('RES', '[960,540]')); S.cycles.samples = int(os.environ.get('SMP', 40)); S.render.film_transparent = False; S.render.filepath = OUT+'/'+os.environ.get('NAME', 'preview')+'.png'; bpy.ops.render.render(write_still=True); sys.exit()

# ───────── bake (the same steps as in room_fps.py, for one room)
import numpy as np, zlib, base64, bmesh
dg = bpy.context.evaluated_depsgraph_get(); keys = {m: k for k, m in MATS.items()}; pal = []; pidx = {}
def pid(m):
    if m not in pidx: pidx[m] = len(pal); pal.append(keys[m])
    return pidx[m]
nodes = {}; STEP = {'ktable': 4, 'kcab': 4.6, 'kttable': 3, 'ktrim': 10, 'kslat': 15, 'kcurt': 7, 'kcurtR': 7, 'krug': 5, 'kfridge': 5, 'kfrdoor': 5}
for o in obs: nodes.setdefault(o['layer'], []).append(o)
built = {}
for n, L in nodes.items():
    bm = bmesh.new(); lay = bm.faces.layers.int.new('mi')
    for o in L:
        e = o.evaluated_get(dg); me = e.to_mesh(); mp = [pid(m) for m in o.data.materials]; t = bmesh.new(); t.from_mesh(me); t.transform(Matrix.Scale(1/U, 4) @ o.matrix_world); tm = bpy.data.meshes.new('t'); f0 = len(bm.faces); t.to_mesh(tm); t.free(); bm.from_mesh(tm); bpy.data.meshes.remove(tm); bm.faces.ensure_lookup_table()
        for f in bm.faces[f0:]: f[lay] = mp[min(f.material_index, len(mp)-1)]; f.material_index = 0
        e.to_mesh_clear()
    bmesh.ops.triangulate(bm, faces=bm.faces)
    if n != 'shell':
        for _ in range(5):
            ed = [e for e in bm.edges if e.calc_length() > STEP.get(n, 6)]
            if not ed: break
            bmesh.ops.subdivide_edges(bm, edges=ed, cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    me = bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(n, me); ob.matrix_world = WORLD; built[n] = ob
print({n: len(o.data.vertices) for n, o in built.items()}, 'total', sum(len(o.data.vertices) for o in built.values()), 'palette', len(pal), flush=True)
for o in obs: bpy.data.objects.remove(o)
# plain matte copies of the materials: only the bounced colour matters for the light
bm_ = []
for k in pal:
    m = bpy.data.materials.new('b'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c1, c2 = lin(k[0]), lin(k[7] or k[0]); b.inputs['Base Color'].default_value = (*[min(.8, (x+y)/2) for x, y in zip(c1, c2)], 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; bm_.append(m)
for n, ob in built.items():
    COL.objects.link(ob); me = ob.data
    for m in bm_: me.materials.append(m)
    mi = np.empty(len(me.polygons), int); me.attributes['mi'].data.foreach_get('value', mi); ob['n'] = n; me.polygons.foreach_set('material_index', mi)
AT = {'floor': (5, 5), 'ceil': (202, 5), 'back': (5, 186), 'front': (202, 186), 'left': (5, 281), 'right': (202, 281)}; AW, AH = 400, 376
PXL = 3.0 if not fast else .8; IW, IH = int(AW*PXL), int(AH*PXL); DX_, DY_ = X1-X0, Y1-Y0
pv, pf, puv = [], [], []
def quad(pts, uv): n = len(pv); pv.extend(pts); pf.append((n, n+1, n+2, n+3)); puv.extend(uv)
def chart(w, a, z): return ((AT[w][0]+a)/AW, (AT[w][1]+z)/AH)
def rect_(f, w, a, b, c, d): quad([f(a, c), f(b, c), f(b, d), f(a, d)], [chart(w, a, c), chart(w, b, c), chart(w, b, d), chart(w, a, d)])
rect_(lambda a, z: (a+X0, z+Y0, .06), 'floor', 0, DX_, 0, DY_); quad([(X0, Y1, H-.05), (X1, Y1, H-.05), (X1, Y0, H-.05), (X0, Y0, H-.05)], [chart('ceil', 0, DY_), chart('ceil', DX_, DY_), chart('ceil', DX_, 0), chart('ceil', 0, 0)])
for w in SIDES:
    for a, b, c, d in panels(w): rect_(lambda s, z, w=w: wallpt(w, s, z, .02), w, a, b, c, d)
me = bpy.data.meshes.new('proxy'); me.from_pydata(pv, [], pf); uv = me.uv_layers.new(); uv.data.foreach_set('uv', np.array(puv, 'f').ravel()); me.update()
px = bpy.data.objects.new('proxy', me); px.matrix_world = WORLD; COL.objects.link(px)
im = bpy.data.images.new('lm', IW, IH, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
for c in ('#a87f55', '#bda88e', '#c9b49a'):
    m = bpy.data.materials.new('p'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*lin(c), 1); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t; me.materials.append(m)
me.polygons.foreach_set('material_index', [0, 1]+[2]*(len(pf)-2))
S.cycles.bake_type = 'DIFFUSE'; S.render.bake.use_pass_color = False; S.render.bake.use_pass_direct = True; S.render.bake.use_pass_indirect = True; S.render.bake.margin = 6; S.cycles.use_denoising = False; S.cycles.max_bounces = 4
def sel(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
LM, VL = {}, {n: {} for n in built}
# probes stand on the same grid as in the old rooms, so the game joins the two
PG = {'lo': [-328, -219, 7], 'st': [12, 12, 15], 'n': [17, 15, 6]}; pvv, pff = [], []
for kz in range(PG['n'][2]):
    for ky in range(PG['n'][1]):
        for kx in range(PG['n'][0]):
            c = [PG['lo'][t]+PG['st'][t]*k for t, k in enumerate((kx, ky, kz))]; n = len(pvv)
            for ax in range(3):
                for sg in (1, -1): pvv.append(tuple(c[t]+(.25*sg if t == ax else 0) for t in range(3)))
            for X in (0, 1):
                for Y in (2, 3):
                    for Z in (4, 5): f = (n+X, n+Y, n+Z); pff.append(f if (X+Y+Z) % 2 == 0 else f[::-1])
me = bpy.data.meshes.new('probes'); me.from_pydata(pvv, [], pff); me.polygons.foreach_set('use_smooth', [True]*len(pff)); me.materials.append(bm_[0]); probes = bpy.data.objects.new('probes', me); probes.matrix_world = WORLD; COL.objects.link(probes); probes.hide_render = True; PV = {}
def bake_verts(o, smp):
    S.cycles.samples = smp; me = o.data; at_ = me.color_attributes.get('L') or me.color_attributes.new('L', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = at_; sel(o); bpy.ops.object.bake(type='DIFFUSE')
    c = np.empty(len(me.loops)*4, 'f'); me.color_attributes['L'].data.foreach_get('color', c); c = np.minimum(np.nan_to_num(c.reshape(-1, 4)[:, :3]), 8); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
    acc = np.zeros((len(me.vertices), 3)); cnt = np.zeros(len(me.vertices)); np.add.at(acc, vi, c); np.add.at(cnt, vi, 1); return acc/np.maximum(cnt, 1)[:, None]
GR = ('base', 'lamp', 'neon', 'tree', 'fire', 'pend')
for grp in GR:
    CK = OUT+'/raw-'+grp+'.npz'                                  # every group is kept on disk: an interrupted bake goes on where it stopped
    if os.path.exists(CK):
        ck = np.load(CK); LM[grp] = ck['map']; PV[grp] = ck['probes']
        for n in built: VL[n][grp] = ck['v_'+n] if n != 'shell' else 0
        continue
    for k, L in LG.items():
        for l in L: l.hide_render = k != grp
    S.world.node_tree.nodes['Background'].inputs[1].default_value = .05 if grp == 'base' else 0
    t0 = time.time(); S.cycles.samples = 24 if fast else (112 if grp in ('base', 'fire') else 80); S.render.bake.target = 'IMAGE_TEXTURES'
    for n, o in built.items(): o.hide_render = n == 'shell'
    px.hide_render = False; sel(px); bpy.ops.object.bake(type='DIFFUSE'); a = np.empty(IW*IH*4, 'f'); im.pixels.foreach_get(a); LM[grp] = a.reshape(IH, IW, 4)[..., :3].copy(); print(grp, 'map', round(time.time()-t0), flush=True)
    S.render.bake.target = 'VERTEX_COLORS'; VS = 16 if fast else (96 if grp == 'base' else 64)
    probes.hide_render = False; PV[grp] = bake_verts(probes, VS*2); probes.hide_render = True
    for n, o in built.items():
        if n == 'shell': continue
        apart = built[{'kfridge': 'kfrdoor', 'kfrdoor': 'kfridge'}[n]] if n in ('kfridge', 'kfrdoor') else None                 # the door opens in the game: light the inside too
        if apart: apart.hide_render = True
        VL[n][grp] = bake_verts(o, VS)
        if apart: apart.hide_render = False
    np.savez(CK, map=LM[grp], probes=PV[grp], **{'v_'+n: VL[n][grp].astype('f4') for n in built if n != 'shell'}); print(grp, 'verts', round(time.time()-t0), flush=True)
# ───────── write: palette + nodes (quantised) + light maps
def smooth_normals(me):
    n = np.empty(len(me.loops)*3, 'f'); me.corner_normals.foreach_get('vector', n); return n.reshape(-1, 3)
from mathutils.bvhtree import BVHTree
_V, _F = [], []
for n, o in built.items():
    b_ = len(_V); _V += [v.co.copy() for v in o.data.vertices]; _F += [tuple(b_+k for k in p.vertices) for p in o.data.polygons]
BV = BVHTree.FromPolygons(_V, _F); DN = {}
def clean(n, o):
    me = o.data; nv = len(me.vertices); bad = np.zeros(nv, bool); nn = np.empty(nv*3, 'f'); me.vertex_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3); ed = np.empty(len(me.edges)*2, int); me.edges.foreach_get('vertices', ed); ed = ed.reshape(-1, 2)
    if n != 'shell':
        for i, v in enumerate(me.vertices):
            d = v.normal; h = BV.ray_cast(v.co+d*.06, d, 14)
            if h[0] is not None and h[1].dot(d) > .05: bad[i] = True
    a = np.concatenate([ed[:, 0], ed[:, 1]]); b = np.concatenate([ed[:, 1], ed[:, 0]]); w = np.clip((nn[a]*nn[b]).sum(1), 0, 1)**4+1e-4
    for g in VL[n]:
        c = VL[n][g].astype('f8'); ok = ~bad
        for _ in range(14):
            if ok.all() or not ok.any(): break
            m = ok[b]; s_ = np.zeros((nv, 3)); t_ = np.zeros(nv); np.add.at(s_, a[m], c[b[m]]*w[m, None]); np.add.at(t_, a[m], w[m]); f = ~ok & (t_ > 0); c[f] = s_[f]/t_[f, None]; ok = ok | f
        for _ in range(2):
            s_ = np.zeros((nv, 3)); t_ = np.zeros(nv); np.add.at(s_, a, c[b]*w[:, None]); np.add.at(t_, a, w); c = c*.45+.55*(s_+c*.5)/(t_+.5)[:, None]
        VL[n][g] = c
    return int(bad.sum())
print('buried points', {n: k for n, o in built.items() if n != 'shell' for k in [clean(n, o)] if k > 30})
EXP = 2**1.35; ENC = lambda a: np.clip(np.sqrt(np.clip(a*EXP, 0, 4)/4)*255+.5, 0, 255).astype('u1')      # gamma 2, range 0…4
blob = bytearray(); meta = []
for n, o in built.items():
    me = o.data; V = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); N = smooth_normals(me)
    mi = np.empty(len(me.polygons), int); me.polygons.foreach_get('material_index', mi); lm = np.repeat(mi, 3)
    pos = V[vi]; nq = np.clip(np.round(N*127), -127, 127).astype('i1')
    if n == 'shell':
        uv = np.zeros((len(vi), 2)); cen = pos.reshape(-1, 3, 3).mean(1); d = np.stack([np.abs(cen[:, 2]), np.abs(cen[:, 2]-H), np.abs(cen[:, 1]-Y1), np.abs(cen[:, 1]-Y0), np.abs(cen[:, 0]-X0), np.abs(cen[:, 0]-X1)], 1); d[:, 0] -= (cen[:, 2] < .1)*5; w_ = d.argmin(1)
        for i, w in enumerate(('floor', 'ceil', 'back', 'front', 'left', 'right')):
            m = np.repeat(w_ == i, 3); p = pos[m]
            if i < 2: a, z = p[:, 0]-X0, p[:, 1]-Y0
            else: (ox, oy), (dx, dy), L, _, _ = SIDES[w]; a, z = (p[:, 0]-ox)*dx+(p[:, 1]-oy)*dy, p[:, 2]
            e_ = 1.2 if i < 2 else .4; z = np.clip(z, e_, (DY_ if i < 2 else H)-e_); a = np.clip(a, e_, (DX_ if i < 4 else DY_)-e_); uv[m] = np.stack([(AT[w][0]+a)/AW, (AT[w][1]+z)/AH], 1)
        ex = np.round(uv*65535).astype('u2').view('u1').reshape(len(vi), 4); ex = np.concatenate([ex, np.zeros((len(vi), 4), 'u1')], 1)
    else:
        b = ENC(VL[n]['base']); t = np.stack([VL[n][k].mean(1) for k in ('pend', 'lamp', 'neon', 'tree', 'fire')], 1); ex = np.concatenate([b, ENC(t)], 1)[vi]
    lo, hi = V.min(0), V.max(0); sc = np.maximum(hi-lo, 1e-6); pq = np.round((pos-lo)/sc*65535).astype('u2')
    rec = np.concatenate([pq.view('u1').reshape(len(vi), 6), nq.view('u1'), lm.astype('u2').view('u1').reshape(-1, 2), ex], 1); u, inv = np.unique(rec, axis=0, return_inverse=True); inv = inv.ravel()
    first = np.full(len(u), len(inv)); np.minimum.at(first, inv, np.arange(len(inv))); order = np.argsort(first); rank = np.empty(len(u), int); rank[order] = np.arange(len(u)); u = u[order]; ix = rank[inv].astype('u4')
    meta.append({'n': n, 'v': len(u), 'i': len(ix), 'lo': [round(float(x), 4) for x in lo], 'sc': [round(float(x), 4) for x in sc]}); blob += u.T.tobytes(); dx_ = np.diff(ix.astype('i8'), prepend=0); blob += dx_.astype('i4').view('u1').reshape(-1, 4).T.tobytes()
import cv2
def denoise(a):                                    # Intel Open Image Denoise (pip install oidn tbb); a plain filter if it is missing
    try: import oidn
    except Exception as e: print('no oidn', e); a = cv2.bilateralFilter(a, 7, .035, 2.2); return cv2.bilateralFilter(a, 7, .025, 2.2)
    out = np.zeros_like(a, 'f'); T_, O_ = 512, 32; HH, WW = a.shape[:2]; bad = 0            # in tiles: a whole map needs gigabytes
    for y in range(0, HH, T_):
        for x in range(0, WW, T_):
            y0, x0, y1, x1 = max(0, y-O_), max(0, x-O_), min(HH, y+T_+O_), min(WW, x+T_+O_); src = np.ascontiguousarray(a[y0:y1, x0:x1], 'f').copy(); good = None
            for _ in range(4):                     # now and then a tile comes back black: look at every one and try again
                res = np.zeros_like(src); d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RT')
                oidn.SetSharedFilterImage(f, 'color', src, oidn.FORMAT_FLOAT3, src.shape[1], src.shape[0]); oidn.SetSharedFilterImage(f, 'output', res, oidn.FORMAT_FLOAT3, src.shape[1], src.shape[0]); oidn.CommitFilter(f); oidn.ExecuteFilter(f); oidn.ReleaseFilter(f); oidn.ReleaseDevice(d)
                sm = lambda q: cv2.resize(q, (16, 16), interpolation=cv2.INTER_AREA)
                if np.isfinite(res).all() and np.abs(sm(res)-sm(src)).max() < .03+.25*float(src.max()): good = res; break
            if good is None: bad += 1; good = cv2.bilateralFilter(src, 7, .035, 2.2)
            h_, w_ = min(T_, HH-y), min(T_, WW-x); out[y:y+h_, x:x+w_] = good[y-y0:y-y0+h_, x-x0:x-x0+w_]
    print('denoised', out.mean(), a.mean(), 'tiles done the plain way:', bad); return out
def enc(a, name):
    a = np.nan_to_num(a).astype('f'); a = np.sqrt(np.clip(a*EXP, 0, 4)/4)
    a = denoise(a); np.save(OUT+'/'+name+'.npy', a); r = np.random.default_rng(1); a = np.clip(a*255+r.random(a.shape), 0, 255).astype('u1'); cv2.imwrite(OUT+'/'+name+'.webp', a[::-1, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 96])
enc(LM['base'], 'lm0'); enc(np.stack([LM[k].mean(2) for k in ('lamp', 'neon', 'tree')], 2), 'lm1'); enc(np.stack([LM['fire'].mean(2), LM['pend'].mean(2), LM['pend'].mean(2)*0], 2), 'lm2')
pb = np.concatenate([ENC(PV['base']), ENC(np.stack([PV[k].mean(1) for k in ('pend', 'lamp', 'neon', 'tree', 'fire')], 1))], 1)          # per probe direction: rgb, pend, lamp, neon, tree, fire
z = zlib.compress(bytes(blob), 9); b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
js = '/* written by blender/kitchen.py: the kitchen and its baked light */\nwindow.KITCHENFPS='+json.dumps({'pal': [[k[0], k[7] or k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[9]] for k in pal], 'nodes': meta, **{f'lm{i}': 'data:image/webp;base64,'+b64(OUT+f'/lm{i}.webp') for i in range(3)}, 'probes': {**PG, 'd': base64.b64encode(zlib.compress(pb.T.tobytes(), 9)).decode()}, 'bin': base64.b64encode(z).decode()}, separators=(',', ':'))+';\n'
open(OUT+'/room-data-4.js', 'w').write(js); print('verts', sum(m['v'] for m in meta), 'tris', sum(m['i'] for m in meta)//3, 'MB', len(js)/1e6)
