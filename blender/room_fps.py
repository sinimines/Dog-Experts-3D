"""Dog Experts, first-person version. The same furniture as blender/room.py, re-laid at ONE real scale so you can walk around it,
with the light baked by Cycles. Run: python3 room_fps.py OUT_DIR [preview|bake]
World units = the old logical pixels: x right, y away from the entrance (back wall y=0, entrance wall y=-285), z up. A person is about 32 tall."""
import sys, os, json, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from lib import *
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.abspath(sys.argv[1]); MODE = sys.argv[2] if len(sys.argv) > 2 else 'bake'; os.makedirs(OUT, exist_ok=True)
reset(); COL = lib.COL; data = json.load(open(HERE+'/game-data.json')); rng = random.Random(5)
# lighter meshes than the still renders need: this geometry runs in real time
_se, _la, _tu, _to = G.se, G.lathe, G.tube, G.torus
G.se = lambda s, x, y, z, rx, ry, rz, m, e1=1, e2=1, nu=40, nv=20, dent=0: _se(s, x, y, z, rx, ry, rz, m, e1, e2, max(6, int(nu*(.8 if max(rx, ry, rz) > 9 else .5))), max(4, int(nv*(.8 if max(rx, ry, rz) > 9 else .5))))
G.lathe = lambda s, x, y, prof, m, n=40, ry=1: _la(s, x, y, prof, m, max(8, int(n*.6)), ry)
def _tube(s, pts, r, m, closed=False, res=8, spline='smooth'):
    o = _tu(s, pts, r, m, closed, max(2, res//2), spline); big = max(r) if isinstance(r, (list, tuple)) else r; o.data.bevel_resolution = 0 if big < .4 else 1 if big < 1 else 2; return o
G.tube = _tube
G.torus = lambda s, x, y, z, R, r, m, axis='z', n=48: _to(s, x, y, z, R, r, m, axis, max(8, int(n*.5)))
ZS = .865; H = 90.; XW = 130.; YF = -285.                 # wall things are squeezed to the lower ceiling
WORLD = Matrix.Scale(U, 4); WALLS = WORLD @ Matrix.Diagonal((1, 1, ZS, 1))
# where everything stands: old screen point → (x, y, scale, turn)
PLACE = {(150, 148): (-30, -50, .85, 0), (218, 140): (36, -24, .9, 0), (244, 150): (66, -46, 1, 0), (76, 146): (-97, -76, 1, 0), (71, 206): (-107, -158, .85, 0), (100, 205): (-76, -162, .84, .3),
         (318, 184): (95, -157, .95, 0), (169, 206): (-28, -174, .9, 0), (171, 206): (-28, -174, .9, 0), (130, 206): (-60, -184, .9, 0), (208, 208): (14, -178, .95, 0), (274, 144): (84, -62, .95, 0), (312, 144): (118, -64, .95, 0),
         (264, 157): (76, -88, .95, 0), (304, 171): (118, -110, .95, 0), (278, 170): (92, -114, .95, 0), (276, 212.5): (84, -196, .95, 0), (276, 209): (84, -192, .95, 0), (252, 211.5): (48, -186, 1, 0), (358, 209): (116, -212, 1.1, 0), (292, 152): (101, -86, .78, 0)}
def at(px, py, layer, state=None, z=0):
    if py == 150 and px != 244: x, y, k, r = 62+(px-237)*.9, -68, .9, 0
    else: x, y, k, r = PLACE[(px, py)]
    return G(WORLD @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(r, 4, 'Z') @ Matrix.Scale(k, 4), layer, state)
def wg(layer, state=None): return G(WALLS.copy(), layer, state)
def wall(px, v, off=0): return (-XW+off, -57+(px-48.4)/23.2*54, 104*(1-v))      # left wall by the old bookcase columns 48…72
D, EY = 330., 82.

# ───────── shell: floor, walls, ceiling (these get a light map, everything else keeps its light per vertex)
sh = G(WORLD.copy(), 'shell'); g = wg('trim'); gt = G(WORLD.copy(), 'trim')
WP = mat('#463a76', .85, kind='noise', scale=.9, c2='#40356e', bump=.12); WP2 = mat('#6a5b9e', .6)
WAIN = mat('#5b3a4e', .5, kind='woodz', scale=9, c2='#482c3d', bump=.25); TRIM = mat('#83586f', .42, kind='woodx', scale=8, c2='#6d4659', bump=.2); TRIMY = mat('#83586f', .42, kind='wood', scale=8, c2='#6d4659', bump=.2)
DARK = mat('#1c1216', .9); CE = mat('#33284f', .9)
WX0, WX1, WZ0, WZ1 = -106, -46, 36*ZS, 88*ZS; DH = 58.; DY0, DY1 = -131., -97.; NY0, NY1, NZ = -37., -4., 76.; FX = 17.
# the four walls as (origin, direction, length, inward normal, holes [(a0, a1, z0, z1)])
SIDES = {'back': ((-XW, 0), (1, 0), 2*XW, (0, -1), [(WX0+XW, WX1+XW, WZ0, WZ1)]), 'front': ((XW, YF), (-1, 0), 2*XW, (0, 1), [(XW-FX, XW+FX, 0, DH)]),
         'left': ((-XW, YF), (0, 1), -YF, (1, 0), [(DY0-YF, DY1-YF, 0, DH), (NY0-YF, NY1-YF, 0, NZ)]), 'right': ((XW, 0), (0, -1), -YF, (-1, 0), [])}
WH = 30*ZS
def wallpt(w, a, z, o=0): (ox, oy), (dx, dy), L, (nx, ny), _ = SIDES[w]; return (ox+dx*a+nx*o, oy+dy*a+ny*o, z)
def hole(w, a, z, m=0): return any(h[0]-m < a < h[1]+m and h[2]-m < z < h[3]+m for h in SIDES[w][4])
def panels(w):                                     # wall minus holes, as rectangles
    L = SIDES[w][2]; xs = sorted({0, L, *[v for h in SIDES[w][4] for v in h[:2]]}); zs = sorted({0, H, *[v for h in SIDES[w][4] for v in h[2:]]})
    return [(a, b, c, d) for a, b in zip(xs, xs[1:]) for c, d in zip(zs, zs[1:]) if not hole(w, (a+b)/2, (c+d)/2)]
def poly2(gr, pts, m): return gr.add(pts, [tuple(range(len(pts)))], m, False)
def disc2(gr, w, a, z, ra, rz, m, n, o=.12): poly2(gr, [wallpt(w, a+ra*math.cos(-i/n*6.2832), z+rz*math.sin(-i/n*6.2832), o) for i in range(n)][::-1], m)
for w in SIDES:
    for a, b, c, d in panels(w): poly2(sh, [wallpt(w, a, c), wallpt(w, b, c), wallpt(w, b, d), wallpt(w, a, d)], WP)
    L = SIDES[w][2]; n = round(L/10)
    for i in range(n):                             # wainscot boards
        a, b = i*L/n+.2, (i+1)*L/n-.2
        for h in SIDES[w][4]:
            if h[2] < 5 and a < h[1]+3 and b > h[0]-3: a, b = (a, h[0]-3) if a < h[0]-3 else (h[1]+3, b) if b > h[1]+3 else (0, 0)
        if b-a < .6: continue
        q = [wallpt(w, s, z, o) for s in (a, b) for o in (0, 1.2) for z in (0, WH)]; sh.add(q, [(0, 1, 5, 4)[::-1], (2, 6, 7, 3), (1, 3, 7, 5), (0, 2, 3, 1), (4, 5, 7, 6)], WAIN, bevel=.35)
    for j in range(5):                             # paws on the wallpaper
        for i in range(int(L/11)):
            a, z = 8+i*11+(j % 2)*5.5, 36+j*10.4
            if a > L-6 or hole(w, a, z, 7) or (w == 'left' and a > -YF-62): continue
            disc2(sh, w, a, z-.6, 1.25, .95, WP2, 10)
            for da, dz in ((-1.4, .9), (-.5, 1.6), (.5, 1.6), (1.4, .9)): disc2(sh, w, a+da, z+dz, .44, .58, WP2, 6)
    spans = [(0, L)]
    for h in SIDES[w][4]:
        if h[2] < 5: spans = [(a, b) for p, q in spans for a, b in ((p, min(q, h[0]-3)), (max(p, h[1]+3), q)) if b-a > 1]
    TM = TRIM if w in ('back', 'front') else TRIMY
    def bar(a, b, z0, z1, d, m=TM, r=.6):
        p, q = wallpt(w, a, 0, -.2), wallpt(w, b, 0, d); gt.box(min(p[0], q[0]), max(p[0], q[0]), min(p[1], q[1]), max(p[1], q[1]), z0, z1, m, r)
    for a, b in spans: bar(a, b, WH, WH+2, 2.6); bar(a, b, 0, 4.2, 2.2)
    bar(0, L, H-3.4, H, 2.4, mat('#4a3a63', .5))
poly2(sh, [(-XW, YF, -1.2), (XW, YF, -1.2), (XW, 0, -1.2), (-XW, 0, -1.2)], DARK)
bw = 260/28
for i in range(28):
    x = -XW+i*bw; y = 0; first = True
    while y > YF:
        ln = rng.random()*60+20 if first else 60+rng.random()*30; first = False; y1 = max(YF, y-ln); y1 = YF if y1-YF < 14 else y1; k = round(rng.uniform(-.16, .1), 1)
        sh.box(x+.12, x+bw-.12, y1+.12, y, -1.2, rng.uniform(-.05, .02), mat(shade('#7c5342', k), .38, kind='wood', scale=11, c2=shade('#5d3b2f', k), bump=.18, coat=.15), .22); y = y1
poly2(sh, [(-XW, 0, H), (XW, 0, H), (XW, YF, H), (-XW, YF, H)], CE)
BM = mat('#4b3040', .55, kind='wood', scale=8, c2='#38222f', bump=.3)
for x in (-104, -52, 0, 52, 104): gt.box(x-3.4, x+3.4, YF, 0, H-6.5, H+1, BM, .7)
# window frame and sill
FR = mat('#50301f', .42, kind='woodz', scale=9, c2='#3b2115', bump=.2)
for a, b, c, d in ((84, 86.6, 38, 94), (145.4, 148, 38, 94)): g.box(a-192, b-192, -3, 2, 128-d, 128-c, FR, .5)
g.box(-108, -44, -3, 2, 87.4, 90, FR, .5); g.box(-108, -44, -3, 2, 34, 36.6, FR, .5); g.box(115-192, 117-192, -1.6, 1, 36, 88, FR, .4); g.box(86-192, 146-192, -1.6, 1, 62.6, 64.6, FR, .4)
g.box(82-192, 150-192, -14, 0, 31.6, 34, mat('#8d6078', .4, kind='woodx', scale=8, c2='#744a61'), .8); g.tube([(74-192, -5, 95), (158-192, -5, 95)], .9, mat('#c9a24a', .3, 1), spline='poly')
for x in (73, 159): g.ball(x-192, -5, 95, 1.9, mat('#e9c15c', .25, 1))
# two doors: the left one for visitors, the entrance opposite the window
FRD = mat('#5d3821', .45, kind='woodz', scale=9, c2='#432514', bump=.25)
for a in (DY0, DY1): gt.box(-XW-5, -XW+2.4, a-(3 if a == DY0 else 0), a+(0 if a == DY0 else 3), 0, DH+3, FRD, .4)
gt.box(-XW-5, -XW+2.4, DY0, DY1, DH, DH+3, FRD, .4)
for s_ in (-1, 1): gt.box(min(s_*FX, s_*(FX+3)), max(s_*FX, s_*(FX+3)), YF-6, YF+2.4, 0, DH+3, FRD, .4)
gt.box(-FX, FX, YF-6, YF+2.4, DH, DH+3, FRD, .4)
def door(layer, M, L):
    q = G(M, layer); Z = DH-.5; WD = mat('#7a4a2b', .45, kind='woodz', scale=8, c2='#5c3419', bump=.3); n = 5
    for i in range(n): q.box(L*i/n+.12, L*(i+1)/n-.12, -1.2, 1.2, .5, Z-.4, WD, .4)
    q.box(.6, L-.6, -.7, .7, .8, Z-.8, mat('#4a2a16', .7), .1)
    for side in (-1, 1):
        for z in (12, 45): q.box(1, L-1, min(side*1, side*2.2), max(side*1, side*2.2), z-3, z+3, mat('#64391f', .45, kind='woodx', scale=8, c2='#4a2813'), .5)
        q.ball(L*.87, side*2.8, 25, 1.4, mat('#e9c15c', .2, 1)); w = q.sub(L/2, side*2.4, 40, rz=0 if side < 0 else math.pi, sc=.82)
        for i in range(60): a = i/60*6.283+rng.random()*.1; r = 6.3+rng.uniform(-.9, .9); w.se(r*math.cos(a), rng.uniform(-1.1, .2), r*math.sin(a), 1.25, .8, 1.0, mat(rng.choice(['#256b45', '#2f8053', '#1d5637']), .8), nu=12, nv=8)
        for i in range(9): a = i/9*6.283; w.ball(6.4*math.cos(a), -1.5, 6.4*math.sin(a), .75, mat(['#e8414f', '#f0c64a'][i % 2], .25, coat=.5), 12)
        w.se(-1.7, -1.8, -6, 1.9, .7, 1.2, fabric('#d0303f')); w.se(1.7, -1.8, -6, 1.9, .7, 1.2, fabric('#d0303f')); w.ball(0, -2.1, -6, .8, fabric('#a82230'), 12)
door('door', WORLD @ Matrix.Translation((-XW-1.4, DY1, 0)) @ Matrix.Rotation(-math.pi/2, 4, 'Z'), DY1-DY0)
door('fdoor', WORLD @ Matrix.Translation((-FX, YF-1.4, 0)), 2*FX)
# outside: log front of the house, snowy yard, a lantern by the door
po = G(WORLD.copy(), 'porch'); LOG = mat('#6b4129', .7, kind='woodx', scale=7, c2='#4a2a18', bump=.35); SNOW = mat('#e9f0ff', .85, kind='noise', scale=.6, c2='#cfdcf6', bump=.3)
for i in range(16):
    z = i*7
    for a, b in (((-130, -FX-3), (FX+3, 130)) if z < DH+1 else ((-130, 130),)): po.box(a, b, YF-9, YF-5.6, z, z+6.8, LOG, 1.6)
for a, b, c, d in panels('front'): poly2(po, [wallpt('front', a, c, -5.4), wallpt('front', a, d, -5.4), wallpt('front', b, d, -5.4), wallpt('front', b, c, -5.4)], LOG)
poly2(po, [(-130, YF-5.4, H), (130, YF-5.4, H), (130, YF-5.4, 112), (-130, YF-5.4, 112)], LOG)
def yard(gr, X, Y, f, m):
    nx, ny = len(X), len(Y); gr.add([(x, y, f(x, y)) for y in Y for x in X], [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)], m)
yard(po, [-150+i*12.5 for i in range(25)], [YF-180+i*9 for i in range(20)]+[YF-5], lambda x, y: -3+max(0, (abs(x)-26))*.12+1.3*math.sin(x*.07+y*.05), SNOW)
po.box(-26, 26, YF-26, YF-5, -4, -.2, mat('#7c5342', .6, kind='woodx', scale=9, c2='#5d3b2f'), .6); po.box(-14, 14, YF-22, YF-10, -.3, .7, fabric('#8f5078', 2), .3)
po.box(29, 35, YF-15, YF-9, 38, 39, mat('#2a2430', .4, .7), .2); po.box(29, 35, YF-15, YF-9, 47, 48.4, mat('#2a2430', .4, .7), .2); po.box(30, 34, YF-14, YF-10, 39, 47, mat('#ffd58a', .4, emit=2), .4)
yard(po, [-300+i*12 for i in range(15)], [-230+i*14 for i in range(16)], lambda x, y: -3+max(0, -x-150)*.05, SNOW)


# ───────── bookcase on the left
def bookcase():
    b = wg('bookcase'); WD = mat('#8a5730', .45, kind='woodz', scale=8, c2='#6a3f20', bump=.25); DK = mat('#3a2112', .7)
    def slab(a, bb, v0, v1, d0, d1, m, r=.3):
        pa, pb = wall(a, v1), wall(bb, v1); V = [(p[0]+o*1.45, p[1], z) for p in (pa, pb) for o in (d0, d1) for z in (104*(1-v1), 104*(1-v0))]
        return b.add(V, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, bevel=r)
    slab(49, 71, .16, .9, .1, .5, DK, .05)
    slab(48.4, 49.6, .15, 1, 0, 7.4, WD); slab(70.6, 71.6, .15, 1, 0, 7.4, WD); slab(48.4, 71.6, .145, .165, 0, 7.8, WD)
    slab(49, 71, .9, 1, 0, 7, WD)
    for k in range(5): v = .18+k*.145; slab(49.4, 70.8, v+.12, v+.137, 0, 7.2, WD, .2)
    cols = ['#a83a3a', '#345e9c', '#3a8550', '#c79f34', '#734b8a', '#d8799b', '#47888a', '#93603a']
    for i, q in enumerate(data['books']):
        c = '#7e1c30' if q['secret'] else '#e9b949' if (q['k'] == 2 and q['x'] <= 60 <= q['x1']) else rng.choice(cols)
        m = mat(c, .5, kind='leather', scale=20, bump=.1); a, z = q['x0'], q['x1']+1; o = slab(a+.08, z-.08, q['v0'], q['v1'], .6, q['d'], m, .28)
        if i % 2 or q['secret']:
            GOLD = mat('#f0c64a', .3, .8); h = q['v1']-q['v0']
            for vv in (q['v0']+h*.14, q['v1']-h*.18): slab(a+.08, z-.08, vv, vv+.008, q['d']-.4, q['d']+.12, GOLD, .02)
    # pine garland on the end board
    p = wall(49, .17); e = b.sub(p[0], p[1]-.8, 0)
    for i in range(34):
        u = i/33; e.se(.4+u*6.6, rng.uniform(-.8, 0), 86.6-math.sin(u*3.14)*2.3+rng.uniform(-.5, .5), .9, .6, .8, mat(rng.choice(['#256b45', '#2f8053']), .8), nu=8, nv=6)
    for i, u in enumerate((.12, .38, .62, .88)): e.ball(.4+u*6.6, -1, 86-math.sin(u*3.14)*2.3, .55, mat(['#ff5a62', '#ffd166', '#7bdff2', '#ff5a62'][i], .3, emit=1.6), 10)
bookcase()
def sock(i):
    p = wall(48.4, .27+i*.13); q = wg('sock%d' % i).sub(-XW+5.5, p[1]-1.4, p[2], sc=.62); RD = fabric(['#d2303f', '#2f8a58', '#d2303f', '#3f78d8', '#d2303f'][i], 2); WHT = fabric('#f7f3ea', 2)
    q.limb([(0, 0, -1), (0, 0, -6), (.6, 0, -8.4)], [2, 2, 2.2], RD); q.limb([(.6, 0, -8.6), (3.6, 0, -9.6)], [2.1, 1.8], RD); q.ball(4, 0, -9.7, 1.75, WHT, 14)
    q.se(0, 0, 0, 2.7, 2.2, 1.5, WHT, .7, .8); q.torus(0, 0, 2.2, .8, .22, '#e7d9bd', 'y')
for i in range(5): sock(i)
def niche():
    n = G(WORLD.copy(), 'niche'); W = mat('#8a4a22', .9); x0, x1 = -XW-16, -XW
    for q in ([(x0, NY0, 0), (x0, NY1, 0), (x0, NY1, NZ), (x0, NY0, NZ)], [(x0, NY0, 0), (x1, NY0, 0), (x1, NY1, 0), (x0, NY1, 0)], [(x0, NY1, NZ), (x1, NY1, NZ), (x1, NY0, NZ), (x0, NY0, NZ)], [(x0, NY1, 0), (x1, NY1, 0), (x1, NY1, NZ), (x0, NY1, NZ)], [(x1, NY0, 0), (x0, NY0, 0), (x0, NY0, NZ), (x1, NY0, NZ)]): poly2(n, q, W)
    OR = mat('#ff8f1f', .42, kind='noise', scale=26, c2='#f27a10', bump=.15); LF = mat('#3f9a48', .5); r = 3.2
    for row, cnt in enumerate((5, 5, 4, 4, 3, 2, 2, 1)):
        for lay in range(2 if row < 4 else 1):
            for i in range(cnt):
                x, y, h = -XW-4.5-lay*5.6-row*.3+rng.uniform(-.4, .4), (NY0+NY1)/2+(i-(cnt-1)/2)*6.5, r+row*5.1; n.ball(x, y, h, r, OR, 24)
                if rng.random() < .6: n.se(x+1.2, y-1, h+r, 1.8, .9, .35, LF, nu=10, nv=6)
niche()


# ───────── window things
def curtain():
    c = wg('curtain'); m = fabric('#cf6c8f', 1.4); V = []; F = []; nx, nz = 90, 8
    for j in range(nz+1):
        z = 94-j/nz*66; kk = 1; zz = z
        for i in range(nx+1):
            u = i/nx; V.append(((76-192+u*42*.42)/kk, -17-2.4*math.sin(u*math.pi*15)*(.75+.25*j/nz)-.5*math.sin(u*40+j), zz))
    for j in range(nz):
        for i in range(nx): a = j*(nx+1)+i; F.append((a, a+nx+1, a+nx+2, a+1))
    c.add(V, F, m)
curtain()
cR = wg('curtainR')
for o in [o for o in COL.objects if o.get('layer') == 'curtain']:
    n_ = o.copy(); n_.data = o.data.copy(); COL.objects.link(n_); n_['layer'] = 'curtainR'; n_.data.transform(Matrix.Translation((-152, 0, 0)) @ Matrix.Diagonal((-1, 1, 1, 1))); n_.data.flip_normals()
def pine(gr, pts, n, r, seed=1, needles=('#256b45', '#2f8053', '#1d5637')):
    q = random.Random(seed)
    for i in range(n):
        u = q.random()*(len(pts)-1); a = int(u); f = u-a; p = [pts[a][t]*(1-f)+pts[min(a+1, len(pts)-1)][t]*f for t in range(3)]
        an = q.random()*6.283; d = Vector((q.uniform(-.7, .7), math.cos(an), math.sin(an))).normalized()*r*q.uniform(.7, 1.25)
        gr.tube([p, (p[0]+d.x, p[1]+d.y, p[2]+d.z)], [.34, .1], mat(q.choice(needles), .75), spline='poly')
def garland():
    c = wg('garland'); P = [(x-192, -8, 128-(34+5*math.sin((x-74)/84*math.pi))-1.5) for x in range(74, 159, 4)]
    c.tube(P, .8, mat('#1d5637', .8)); pine(c, P, 520, 2.5, 3)
    for i, x in enumerate(range(80, 157, 8)): c.ball(x-192, -10, 128-(34+5*math.sin((x-74)/84*math.pi))-3, 1.15, mat(['#ff4f5c', '#ffd166', '#7bdff2'][i % 3], .3, emit=.9), 14)
garland()
def bow():
    c = wg('bow').sub(116-192, -11, 128-35); R = fabric('#d92f42', 2)
    for s in (-1, 1):
        c.se(s*2.3, 0, .3, 2.1, 1, 1.5, R, .9, .9); c.tube([(s*.4, .2, -.4), (s*1.2, .2, -2.8), (s*1.7, .1, -5.2)], [.55, .7, .8], R)
    c.ball(0, -.5, .1, .95, fabric('#b02233', 2), 14)
bow()
for x_, l_ in ((75, 'bowL'), (157, 'bowR')):
    for o in [o for o in COL.objects if o.get('layer') == 'bow']: n_ = o.copy(); COL.objects.link(n_); n_['layer'] = l_; n_.matrix_world = WALLS @ Matrix.Translation((x_-116, 0, 0)) @ WALLS.inverted() @ o.matrix_world
def vase():
    c = wg('vase').sub(94-192, -6, 34); c.lathe(0, 0, [(2.4, 0), (3.1, 4.4), (3.6, 4.6), (3.6, 6), (3, 6), (2.9, 5.2)], mat('#b5613a', .7, kind='noise', scale=6))
    leaves(c, 0, 0, 5, 7, 7, 2, 4)
def leaves(c, x, y, z, n, L, w, seed, col=('#5fae70', '#4a9a5e', '#79c487')):
    q = random.Random(seed)
    for i in range(n):
        a = i/n*6.283+q.uniform(-.3, .3); ln = L*q.uniform(.75, 1.15); lean = q.uniform(.25, .75); V = []; F = []; N = 10
        for j in range(N+1):
            u = j/N; r = ln*lean*(u+u*u*.5); zz = z+ln*(u*1.05-u*u*.55*lean*1.4); ww = w*math.sin(math.pi*min(1, u*.92+.06))**.8*.5
            for s in (-1, 0, 1): V.append((x+math.cos(a)*r-math.sin(a)*s*ww, y+math.sin(a)*r+math.cos(a)*s*ww, zz+(abs(s)*.25*w*.5)))
        for j in range(N):
            for s in (0, 1): b = j*3+s; F.append((b, b+1, b+4, b+3))
        o = c.add(V, F, mat(col[i % len(col)], .45, coat=.2)); so = o.modifiers.new('t', 'SOLIDIFY'); so.thickness = .15
vase()
def catbed():
    c = wg('catbed').sub(134-192, -8, 34); P = fabric('#8f6cc2', 1.4)
    c.se(0, 0, 1.2, 10, 7, 1.6, P, .8); c.torus(0, 0, 2.2, 9.2, 1.9, P) if False else None
    c.tube([(9.4*math.cos(a/24*6.283), 6.4*math.sin(a/24*6.283), 2.3) for a in range(24)], 1.9, P, True); c.se(0, 0, 2.6, 8, 5, 1.1, fabric('#e2d6f2', 1.4))
catbed()


# ───────── picture frames on the right wall (the pictures themselves are textures in the game)
for y0, y1, z0, z1, col, l_ in ((-88, -58, 36, 71, '#efe3cb', 'pic0'), (-122, -98, 38, 66, '#4a2f42', 'pic1')):
    q = G(WORLD.copy(), l_); m = mat(col, .4, kind='woodz', scale=8)
    q.box(XW-2.4, XW-.2, y0, y0+2, z0, z1, m, .4); q.box(XW-2.4, XW-.2, y1-2, y1, z0, z1, m, .4); q.box(XW-2.4, XW-.2, y0+1.8, y1-1.8, z0, z0+2, m, .4); q.box(XW-2.4, XW-.2, y0+1.8, y1-1.8, z1-2, z1, m, .4)

# ───────── sofa
SOF, SOFD = fabric('#93628a', 1.2), fabric('#71466a', 1.2)
s = at(150, 148, 'sofa')
s.box(-52, 52, 4, 46, 3, 10, SOFD, 1.5); s.se(0, 41, 19, 52.5, 6.5, 15, SOFD, .35, .3)
for i in range(3): s.se(-34.6+i*34.6, 21, 12.2, 17.6, 20.5, 4.6, SOF, .5, .35)
for x in (-49, 49):
    for y in (7, 42): s.lathe(x, y, [(1.1, 0), (1.8, 3.4)], mat('#3a2416', .4))
def backcush(i, layer):
    q = at(150, 148, layer).sub(-34.6+i*34.6, 33, 24, rx=-.16); q.se(0, 0, 0, 16.7, 4.8, 10.5, SOF, .55, .45)
    for bx in (-8, 0, 8): q.ball(bx, -4.6, 1.5, .8, SOFD, 10)
backcush(1, 'sofa'); backcush(2, 'sofa'); backcush(0, 'cush0')
a_ = at(150, 148, 'sofaarms')
for x in (-56, 56): a_.box(x-3.9, x+3.9, 0, 44, 2.6, 22, SOF, 1.8); a_.se(x, 21.5, 23, 5, 23, 4.2, SOF, .6, .3)
for x, y, c, r in ((-40, 14, '#f0c56a', .5),): pass


# ───────── record player
t_ = at(218, 140, 'record'); TW = mat('#96653f', .4, kind='woodx', scale=8, c2='#744a2b', bump=.2)
t_.box(-10.4, 10.4, 0, 15, 14.4, 16.4, TW, .5); t_.box(-9.4, 9.4, 1.5, 14, 5, 6, TW, .3)
for x in (-8.8, 8.8):
    for y in (1.6, 13.4): t_.cyl(x, y, 0, 15, .75, mat('#5e3a20', .5), .95)
for i in range(9): t_.box(-7.6+i*1.7, -6.5+i*1.7, 2.5, 13, 6, 12.3, mat(['#d8799b', '#345e9c', '#f0c64a', '#3a8550', '#a83a3a', '#efe6d2', '#47888a', '#734b8a', '#c86b3a'][i], .6), .1)
t_.box(-8.4, 8.4, 1.5, 14, 16.4, 20.2, mat('#3a2c40', .35, coat=.4), .7)
t_.cyl(-1.4, 8, 20.2, 20.6, 5.4, mat('#8a8c94', .25, 1)); t_.cyl(-1.4, 8, 20.6, 21, 5.6, mat('#141218', .22, coat=.6), n=48); t_.cyl(-1.4, 8, 21, 21.12, 1.7, mat('#e07a9a', .5))
for r in (2.4, 3.1, 3.8, 4.5, 5.1): t_.torus(-1.4, 8, 21, r, .045, mat('#34323c', .2))
t_.cyl(6, 11.5, 20.2, 23, .8, mat('#c9c1b0', .25, 1)); t_.tube([(6, 11.5, 22.6), (5.6, 7, 22.6), (2.6, 5, 21.8)], .28, mat('#e4dccb', .25, 1))


# ───────── Christmas tree
def tree():
    q = at(244, 150, 'tree'); q.cyl(0, 10, 0, 8, 2.1, mat('#6a4326', .8, kind='woodz', scale=8)); q.lathe(0, 10, [(5, 0), (6, 4.4), (5.4, 4.4)], mat('#c8963e', .5, kind='knit', scale=5))
    rr = random.Random(9); verts, faces, mi = [], [], []; mats = [mat(c, .7) for c in ('#1d5b39', '#277046', '#348a58', '#164a2e')]
    tiers = 4; th = 58/tiers
    for tn in range(9):
        z0 = 7+tn*5.9; R = 20.5*(1-tn/9.6)**.93; nb = int(9+R*1.7)
        for b in range(nb):
            a = b/nb*6.283+tn*.7+rr.uniform(-.1, .1); L = R*rr.uniform(.88, 1.06); drop = .22
            for s_ in range(int(L*3.4)):
                u = (s_+rr.random())/(L*3.4); r0 = u*L; x = math.cos(a)*r0; y = math.sin(a)*r0; z = z0+7.4*(1-u)-r0*drop+u*u*2.2
                for side in (-1, 1):
                    aa = a+side*rr.uniform(.45, 1.1); ln = rr.uniform(1.8, 3)*(1.05-u*.45); dx, dy, dz = math.cos(aa)*ln, math.sin(aa)*ln, rr.uniform(-.5, 1.1)
                    n = len(verts); w = .3; verts += [(x-w*math.sin(aa), 10+y+w*math.cos(aa), z), (x+w*math.sin(aa), 10+y-w*math.cos(aa), z+.1), (x+dx, 10+y+dy, z+dz)]; faces.append((n, n+1, n+2)); mi.append(rr.randrange(4))
    o = q.add(verts, faces, mats[0], False)
    for m in mats[1:]: o.data.materials.append(m)
    o.data.polygons.foreach_set('material_index', mi)
    q.lathe(0, 10, [(13, 7), (7, 26), (3, 46), (.3, 63)], mat('#123d26', .9), 20)
    for i in range(34):
        u = (i+.5)/34; z = 9+u*48; R = 19*(1-u)**.95+1.4; a = -math.pi/2+((i*2.399) % 3.0-1.5); c = ['#e8414f', '#f0c64a', '#e8414f', '#8fd3f0', '#f3a6c4'][i % 5]
        q.ball(math.cos(a)*R, 10+math.sin(a)*R, z, 1.35 if i % 3 else 1.7, mat(c, .16, .35, coat=.8), 18)
    # star
    V = []
    for i in range(10): a = math.pi/2+i*math.pi/5; r = 5 if i % 2 == 0 else 2.2; V.append((r*math.cos(a), 0, r*math.sin(a)))
    V += [(0, -1.3, 0), (0, 1.3, 0)]; F = [(i, (i+1) % 10, 10) for i in range(10)]+[((i+1) % 10, i, 11) for i in range(10)]
    q.sub(0, 8, 67.5).add(V, F, mat('#ffd75e', .25, .5, emit=.7), False)
tree()
GIF = [(0, 9, 8, '#d2303f', '#f6d060'), (10, 7, 6, '#2f8a58', '#f0525e'), (-9, 8, 7, '#3f78d8', '#f5f3ef'), (18, 6, 10, '#dd84a5', '#fff6e8')]
for i, (dx, w, h, c, rb) in enumerate(GIF):
    for st in ('shut', 'open'):
        q = at(230+dx+w/2, 150, 'gift%d' % i, st); P = mat(c, .45, coat=.3); R = mat(rb, .35, sheen=.3); w2 = w/2
        hh = h-1.4 if st == 'shut' else h-2.4
        q.box(-w2, w2, 0, w, 0, hh, P, .25); q.box(-.55, .55, -.12, w+.1, 0, hh+.02, R, .05); q.box(-w2-.1, w2+.1, w2-.55, w2+.55, 0, hh+.02, R, .05)
        lid = q if st == 'shut' else q.sub(1, w*.55, h-.4, ry=.35, rx=-.5).sub(0, 0, -hh)
        lid.box(-w2-.35, w2+.35, -.35, w+.35, hh, hh+1.7, P, .25); lid.box(-.55, .55, -.45, w+.45, hh, hh+1.8, R, .05)
        for s_ in (-1, 1): lid.se(s_*1.5, w2, hh+2.6, 1.4, .7, .95, R, nu=16, nv=10)
        lid.ball(0, w2, hh+2.3, .6, R, 10)
        if st == 'open': q.box(-w2+.5, w2-.5, .5, w-.5, hh-.1, hh+.08, mat(shade(c, -.6), .9), .05)


# ───────── big plant
for st in range(6):
    q = at(76, 146, 'plant', 'g%d' % st); q.lathe(0, 5, [(3.6, 0), (4.8, 6.6), (5.4, 6.8), (5.4, 8.6), (4.6, 8.6), (4.4, 7.4)], mat('#c06a3e', .7, kind='noise', scale=5)); q.cyl(0, 5, 7.2, 7.7, 4.4, mat('#3a2618', .95))
    leaves(q, 0, 5, 7.5, 9+st, 15+st*2.6, 4.2+st*.25, 7)
    if st == 5:
        q.tube([(0, 4, 8), (.8, 3, 26), (0, 2, 41)], .5, mat('#4a9a5e', .5))
        for i in range(8): a = i/8*6.283; q.se(math.cos(a)*2.3, 1.6, 42+math.sin(a)*2.3, 1.7, .7, 1.7, mat('#ff97c9', .5), nu=14, nv=8)
        q.ball(0, 1, 42, 1.5, mat('#ffd166', .6), 14)


# ───────── arched floor lamp
q = at(71, 206, 'lamp'); DKM = mat('#4a3f56', .3, .8)
q.lathe(0, 0, [(7, 0), (7, .9), (2, 1.8), (.9, 2.4)], DKM); q.tube([(0, 0, 1), (0, 0, 50), (1, 0, 68), (6, 0, 77), (14, 0, 79.5), (21, 0, 78.5), (25, 0, 76)], .75, DKM)
q.lathe(25, 0, [(8.6, 67.6), (8.3, 68), (5.4, 75.6), (5.2, 76)], mat('#f3cf94', .8, kind='knit', scale=4, trans=.0)) ; LS = q.obs[-1]
q.ball(25, 0, 69.4, 2.6, mat('#ffe9b8', .4))
q = at(100, 205, 'armchair'); AC, ACD = fabric('#9c4a5e', 1.4), fabric('#763546', 1.4)
q.box(-19, 19, 4, 27, 3, 9, ACD, 1.5); q.se(0, 13, 12.5, 14.6, 13.6, 4.6, AC, .5, .4); q.se(0, 25.5, 24, 17.5, 4.6, 17.5, AC, .5, .5)
for x, z in ((-7, 27), (0, 27), (7, 27), (-3.5, 33), (3.5, 33)): q.ball(x, 20.9, z, .8, ACD, 10)
for x in (-13, 13): q.lathe(x, 5, [(.9, 0), (1.5, 3.4)], mat('#5e3a20', .4))
q = at(100, 205, 'chairarms')
for x in (-18, 18): q.box(x-3.7, x+3.7, 0, 25, 2.6, 22.5, AC, 1.6); q.se(x, 12.5, 24, 4.6, 13.6, 3.7, AC, .6, .35)
q = at(100, 205, 'plaid')                                                     # checked blanket over the left of the back
V = []; F = []; nx, nz = 14, 44
for j in range(nz+1):
    u = j/nz
    for i in range(nx+1):
        x = -15.6+i/nx*11.5; w = .35*math.sin(i*1.3+j*.25)
        if u < .12: y, z = 25+(.12-u)*36, 42.4-(.12-u)*22
        elif u < .75: t = (u-.12)/.63; y, z = 24.6-5.2*math.sin(min(1, t*3)*1.57), 42.6-t*26
        else: t = (u-.75)/.25; y, z = 19.4-t*18, 17.4-t*1
        V.append((x, y+w-.3, z+(.35 if u >= .75 else 0)))
for j in range(nz):
    for i in range(nx): a = j*(nx+1)+i; F.append((a, a+1, a+nx+2, a+nx+1))
o = q.add(V, F, fabric('#e18aa6', 2)); o.data.materials.append(fabric('#f4e8d2', 2)); o.data.materials.append(fabric('#b8587a', 2))
for p in o.data.polygons: i, j = p.index % nx, p.index//nx; p.material_index = 1 if (i % 5 == 2 or j % 6 == 2) and not (i % 5 == 2 and j % 6 == 2) else 2 if (i % 5 == 2) else 0
so = o.modifiers.new('t', 'SOLIDIFY'); so.thickness = .5


# ───────── rug
q = G(WORLD.copy(), 'rug'); RC = ['#e58ba3', '#a8628a', '#c9748f', '#f0dcc4', '#8f5078', '#dd8199']
def ell(s, n=72): return [Vector((64*s*math.cos(a/n*6.2832), -114+38*s*math.sin(a/n*6.2832), 0)) for a in range(n)]
rings = 22
for i in range(rings):
    s_ = (rings-i-.5)/rings; pts = ell(s_); m = fabric(RC[(i//2) % 6], 3); q.tube([(p.x, p.y, .35+.12*(i % 2)) for p in pts], 1.5, m, True, 2, 'poly')
pts = ell(1.0); q.add([(p.x, p.y, .3) for p in pts], [tuple(range(len(pts)))], fabric('#8f5078'), False)
for i, p in enumerate(ell(1.0, 110)): o2 = ell(1.045, 110)[i]; q.tube([(p.x, p.y, .4), (o2.x, o2.y, .1)], .22, mat('#f4e8d2', .9), spline='poly')


# ───────── Ashlyn's desk along the right wall, with its things
q = G(WORLD.copy(), 'desk'); WT = mat('#dcb583', .38, kind='wood', scale=9, c2='#c0935f', bump=.15, coat=.2); DX0, DX1, DYA, DYB, ZD = 104, 129, -182, -128, 18.
q.box(DX0, DX1, DYA, DYB, ZD-1.6, ZD, WT, .4); CR = mat('#e4dccf', .5); q.box(DX0+1.5, DX1-1, DYB-17, DYB-1, .4, ZD-1.7, CR, .3)
for i in range(3): z0 = .9+i*5.1; q.box(DX0+.9, DX0+1.7, DYB-16.4, DYB-1.6, z0, z0+4.7, mat('#efe8dc', .45), .2); q.box(DX0+.3, DX0+.9, DYB-11.5, DYB-6.5, z0+2.2, z0+2.9, mat('#5a5a64', .3, 1), .1)
MT = mat('#3a3a46', .35, .8)
for x in (DX0+1.6, DX1-1.6): q.cyl(x, DYA+2, 0, ZD-1.6, .8, MT)
q.tube([(DX0+1.6, DYA+2, 4), (DX1-1.6, DYA+2, 4)], .5, MT, spline='poly')
for st in ('on', 'off'):
    r = G(WORLD.copy(), 'monitor', st).sub(120, -152, ZD, rz=.12); FM = mat('#34343f', .35, coat=.3); r.lathe(1.5, 0, [(4.6, 0), (4.6, .6), (1, 1.1)], FM); r.box(2, 3.4, -1, 1, .6, 9, FM, .3)
    r.box(-.2, 1.6, -13, 13, 4.2, 20, FM, .6); r.box(1.4, 3.6, -8, 8, 7, 17, FM, 1)
KB = mat('#30323b', .5); kb = q.sub(109.5, -152, ZD, rz=math.pi/2); ln = 17
kb.box(-ln/2-.5, ln/2+.5, -2.6, 2.6, 0, .6, KB, .2)
for i in range(11):
    for j in range(4): kb.box(-ln/2+i*ln/11+.1, -ln/2+(i+.85)*ln/11, -2.2+j*1.12, -1.3+j*1.12, .5, .95, mat(['#6a6f86', '#8a90ab'][(i+j) % 7 == 0], .5), .08)
q.se(109.5, -165, ZD+.5, 1.9, 1.3, .8, mat('#3a3d48', .4))
q = G(WORLD.copy(), 'mug').sub(110, -174, ZD, sc=1); q.lathe(0, 0, [(2, 0), (2.5, .4), (2.5, 5.2), (2.1, 5.2), (2.1, 4.4)], mat('#f3e6cd', .3, coat=.5)); q.cyl(0, 0, 4, 4.5, 2.1, mat('#6e432a', .4)); q.torus(0, 2.9, 2.7, 1.4, .4, mat('#f3e6cd', .3), 'x'); q.se(-2.5, 0, 2.6, .25, 1, .9, mat('#e8414f', .4), nu=12, nv=8)
for st, h in enumerate((8, 8, 7, 4, 2)):
    q = G(WORLD.copy(), 'cane', 'c%d' % st).sub(112, -134.5, ZD, rz=1.9)
    if st == 4: q.cyl(0, 0, 0, 2.4, .35, mat('#efe3cb', .6)); continue
    P = [(0, 0, i*.5) for i in range(int(h*2)+1)]
    if st < 2: P += [(1.6-1.6*math.cos(t/8*3.14*(1 if st == 0 else .5)), 0, h+1.6*math.sin(t/8*3.14*(1 if st == 0 else .5))) for t in range(1, 9)]
    for i in range(len(P)-1): q.tube([P[i], P[i+1]], .62, mat(['#f7f2ea', '#e8303f'][(i//2) % 2], .2, coat=.8), spline='poly')
q = G(WORLD.copy(), 'pc').sub(118, -173, 0, rz=-math.pi/2); BK = mat('#22222b', .3, coat=.4); q.box(-4, 4, -7, 7, .5, 15.4, BK, .6); q.box(-3.4, 1.4, -7.25, -6.8, 1.2, 14.6, mat('#30303c', .4), .3)
for z in (4.6, 9.6): q.torus(-1, -7.3, z, 1.9, .16, mat('#555564', .3), 'y'); [q.sub(-1, -7.25, z, ry=a*1.257).se(1, 0, 0, .9, .08, .3, mat('#3d3d4a', .4), nu=8, nv=6) for a in range(5)]

# ───────── office chair
for i in range(1):
    q = at(318, 184, 'chair').sub(0, 7, 0, rz=i*math.pi/4); SE = fabric('#5b4b86', 1.6); PL = mat('#2a2536', .35, coat=.3)
    for a in range(5): an = a*1.2566+.3; q.tube([(0, 0, 2.6), (math.cos(an)*7, math.sin(an)*7, 1.5)], .7, PL, spline='poly'); q.ball(math.cos(an)*7, math.sin(an)*7, .95, .95, PL, 12)
    q.cyl(0, 0, 2, 8, .9, mat('#8a8a98', .25, 1)); q.se(0, 0, 9.6, 8, 7.6, 1.9, SE, .5, .5); q.tube([(-7, 0, 8), (-9.6, 0, 11), (-9.8, 0, 17)], .7, PL); q.sub(-9.2, 0, 20, ry=-.1).se(0, 0, 0, 1.9, 6.8, 9.2, SE, .55, .55)


# ───────── Lisa's suitcase
LE = mat('#d67a45', .45, kind='leather', scale=14, c2='#b9602f', bump=.12, coat=.15); LD = mat('#8a4a26', .5, kind='leather', scale=14); BR = mat('#efc766', .25, 1)
q = at(169, 206, 'case', 'shut'); q.box(-9, 9, 0, 7, 1.4, 20, LE, 1.6); q.box(-9.15, 9.15, 3.1, 3.9, 1.3, 20.1, LD, .3); q.tube([(-3, 3.5, 20), (-2.6, 3.5, 23.4), (2.6, 3.5, 23.4), (3, 3.5, 20)], .75, LD)
for x in (-5.4, 5.4): q.box(x-.8, x+.8, -.2, 7.2, 1.35, 20.1, LD, .2); q.box(x-1, x+1, -.45, 0, 13, 15, BR, .2)
for x in (-7, 7): q.cyl(x, 3.5, 0, 1.6, 1, mat('#1c1c22', .4))
q.cyl(1, -.1, 7, 7.1, .1, LD); [q.se(x, -.05, z, 2, .15, 1.5, mat(c, .4), nu=16, nv=8) for x, z, c in ((-1.6, 8, '#7bdff2'), (2, 10.6, '#ffd166'))]
q = at(171, 206, 'case', 'open'); LN = fabric('#f0c9a4', 2)
q.box(-13, 13, 0, 13, 0, 6, LE, .9); q.box(-12, 12, 1, 12, 4.8, 6.12, mat('#5e2f18', .9), .2)
q2 = q.sub(0, 13, 6, rx=-.12); q2.box(-13, 13, 0, 4, 0, 13.6, LE, 1); q2.box(-11.8, 11.8, -.12, .5, 1.1, 12.4, LN, .4)
for x in (-5.5, 5.5): q2.box(x-.6, x+.6, -.4, 0, .8, 12.6, LD, .15); q.box(x-.9, x+.9, -.4, .1, 3.6, 5.4, BR, .15)
q = at(171, 206, 'case', 'flat'); q.box(-13.5, 13.5, 0, 14, .6, 12, LE, 1.6); q.box(-13.65, 13.65, -.12, 14.1, 6, 6.8, LD, .2); q.tube([(-3.4, -.2, 5), (-3, -1.4, 3.6), (3, -1.4, 3.6), (3.4, -.2, 5)], .7, LD)
for x in (-8, 8): q.box(x-1, x+1, -.4, 0, 5.4, 7.6, BR, .2)
CL = ['#4a80e0', '#f0525e', '#f7d060', '#3a3a50', '#7fe09a', '#ff9fd8', '#f7f4ee']
for n in range(1, 8):                                                        # the clothes pile grows while she packs
    q = at(171, 206, 'clothes', 'n%d' % n)
    for i in range(n): q.sub(-7.8+(i*7) % 17, 6+(i % 2)*2-2, 6.4+(i//3)*1.7, rz=.2*((i*5) % 3-1)).se(0, 0, 0, 5, 3.6, 1.1, fabric(CL[i], 2), .5, .5)
for i, c in enumerate(CL): at(171, 206, 'cloth%d' % i).sub(0, 0, 3, rz=.2).se(0, 0, 0, 4, 2.4, 1.7, fabric(c, 2), .6, .55)
q = at(130, 206, 'pile')
for i in range(5): q.sub(-3+(i % 3)*4.4, 3+(i % 2)*2, 1.2+(i//2)*1.9, rz=.3*((i*3) % 4-1.5)).se(0, 0, 0, 5, 3.4, 1.15, fabric(CL[(i*2) % 7], 2), .5, .5)


# ───────── poufs, cushions
def pouf(gr, c, h=12, r=10, knit=True):
    m = fabric(c, 1.6); gr.se(0, r*.62, h/2, r, r*.72, h/2, m, .62, 1, nu=64)
    for i in range(12):
        a = i/12*6.283; P = [((r+.05)*math.copysign(abs(math.cos(v))**.62, math.cos(v))*math.cos(a), r*.62+(r*.72+.05)*abs(math.cos(v))**.62*math.sin(a), h/2+(h/2+.05)*math.copysign(abs(math.sin(v))**.62, math.sin(v))) for v in [-1.5+3*t/14 for t in range(15)]]
        gr.tube(P, .3, fabric(shade(c, -.25), 2))
    gr.se(0, r*.62, h+.1, 1.3, 1, .5, fabric(shade(c, -.25)), nu=14, nv=8)
pouf(at(208, 208, 'pouf'), '#de86a0')
HK = [(274, 144, '#f2c65a'), (312, 144, '#8f6cc2'), (264, 157, '#5cc4b0'), (304, 171, '#ee525e'), (278, 170, '#7db4dc')]
for i, (x, y, c) in enumerate(HK):
    for st in ('plain', 'xmas'):
        q = at(x, y, 'hc%d' % i, st)
        if st == 'plain': pouf(q, c, 9.5)
        else:
            cc = '#2f8a58' if i % 2 else '#d2303f'; q.se(0, 6.2, 4.8, 10, 7.2, 4.8, fabric(cc, 1.6), .62, 1); WH = mat('#ffffff', .7)
            for dx, dy, s_ in ((-4.6, 3.4, 1), (1.4, 5.4, 1.2), (5.6, 2.6, .9), (-1.2, 9, .9)):
                for a in range(3):
                    ca, sa = math.cos(a*1.047), math.sin(a*1.047); f = lambda d: (dx+ca*d, dy+sa*d*.8, 4.8+4.85*max(0, 1-((dx+ca*d)/10)**2-((dy+sa*d*.8-6.2)/7.2)**2)**.31)
                    q.tube([f(-1.7*s_), f(0), f(1.7*s_)], .22, WH)
q = at(276, 212.5, 'dogbed'); PK = fabric('#d06a92', 1.6)
q.se(0, 8, 1, 13, 8.5, 1.2, PK, .8); q.tube([(12.6*math.cos(a/28*6.283), 8+8*math.sin(a/28*6.283), 2.1) for a in range(28)], 2, PK, True); q.se(0, 8, 1.8, 11, 7, 1.1, fabric('#f4d3df', 1.6))
q = at(276, 209, 'bone', z=1.6); BO = mat('#f7f1e2', .4, coat=.3); q.tube([(-4.4, 1, 2.6), (4.4, 1, 2.6)], 1.05, BO, spline='poly'); [q.ball(s_*4.9, 1, 2.6+t*1.1, 1.35, BO, 16) for s_ in (-1, 1) for t in (-1, 1)]
q = at(252, 211.5, 'mat'); q.se(0, 6, .4, 13.4, 7, .6, fabric('#9a78cc', 1.6), .3); q.torus(0, 0, 0, 1, .1, '#ffffff') if False else None
for i in range(3): q.tube([((10.6-i*3.4)*math.cos(a/40*6.283), 6+(5.4-i*1.7)*math.sin(a/40*6.283), .98) for a in range(40)], .22, mat('#e9d8ff', .8), True)
q = at(358, 209, 'skates')
for dx in (-4, 4):
    r = q.sub(dx, 2, 0, rz=.35, sc=1.05); WH = mat('#f8f5ef', .35, coat=.4); r.limb([(-1, 0, 3.6), (1.6, 0, 3.3)], [1.5, 1.35], WH); r.limb([(-1, 0, 4), (-1.1, 0, 7.4)], [1.45, 1.6], WH); r.torus(-1.1, 0, 8, 1.4, .4, fabric('#ff9fd8', 2)); r.box(-2.4, 3, -.7, .7, 1.7, 2.3, mat('#b8bcc6', .3, .8), .15)
    for x in (-1.6, 2.1):
        for y in (-.9, .9): r.sub(x, y, .95, rx=1.57).cyl(0, 0, -.4, .4, .95, mat('#ff7cc8', .4), n=18)
    for i in range(3): r.tube([(.4-.35*i, -1.35, 4.2+i*1.1), (.7-.4*i, 1.2, 4.4+i*1.1)], .14, mat('#ff9fd8', .5), spline='poly')


# ───────── hookah
q = at(292, 152, 'hookah').sub(0, 4, 0); GLS = mat('#7e4fd0', .06, coat=1, kind='noise', scale=.25, c2='#5a34a8', bump=0); BRS = mat('#f0be58', .28, .55, coat=.6)
q.lathe(0, 0, [(4.6, 0), (5.6, .7), (7, 4), (7.1, 6.6), (5.6, 9.6), (2.8, 12), (2.1, 14), (2.5, 14.6)], GLS); q.torus(0, 0, .7, 5, .7, BRS); q.torus(0, 0, 14.4, 2.3, .6, BRS)
for i in range(9): a = i/9*6.283; q.se(7*math.cos(a), 7*math.sin(a), 5.4, .7, .7, 1.5, mat('#f0d070', .25, .8), nu=10, nv=8)
q.lathe(0, 0, [(.9, 14), (.8, 17), (1.9, 18), (.8, 19), (.8, 22), (2.1, 23), (.8, 24.4), (.7, 28), (1.6, 28.8), (.7, 29.6)], BRS); q.lathe(0, 0, [(.7, 29.6), (6.8, 30.3), (7.2, 31), (.8, 30.8)], BRS); q.lathe(0, 0, [(1.6, 31), (3.4, 34), (4, 36.6), (3.4, 36.6)], mat('#c9623e', .6, kind='noise', scale=5)); q.lathe(0, 0, [(4.2, 36.5), (4.2, 37), (.2, 37.6)], mat('#dfe3ec', .25, 1))
for x, y in ((-1.7, -1), (1.6, -.6), (0, 1.6)): q.box(x-1.1, x+1.1, y-1.1, y+1.1, 37.4, 39.4, mat('#453e42', .9, kind='noise', scale=8), .35)
q.tube([(5.4, -3, 30.4), (5.6, -3.4, 27.8)], .35, mat('#d2303f', .8)); q.ball(5.6, -3.4, 26.8, .8, mat('#d2303f', .8), 12)


# ───────── light, in four groups that the game can switch and tint on their own
P = lambda x, y, z: (x*U, y*U, z*U)
LG = {'base': [light('AREA', P(0, -145, 82), 84, '#ffdcb4', 3.6, target=P(0, -144.9, 0), size_y=4), light('AREA', P(0, YF+14, 78), 32, '#ffe3cc', 4.6, target=P(0, -60, 20), size_y=.7),
               light('AREA', P(-76, 7, 54), 20, '#8fb4ff', 1.45, target=P(-62, -70, 0), size_y=1.1), light('POINT', P(-104, -34, 66), 2.2, '#ffcf9a', .3), light('POINT', P(-133, -20, 66), 1.2, '#ffc98a', .1),
               light('POINT', P(24, YF-22, 43), 9, '#ffbe72', .12), light('AREA', P(-60, YF-180, 200), 160, '#7f9cff', 6, target=P(0, YF-20, 0)), light('AREA', P(-230, -60, 150), 60, '#7f9cff', 4, target=P(-180, -110, 0))],
      'lamp': [light('SPOT', P(-107+25*.85, -158, 56), 26, '#ffffff', .1, spot=2.3, target=P(-107+25*.85+.4, -158, 0)), light('POINT', P(-107+25*.85, -158, 60), 2.6, '#ffffff', .16)],
      'neon': [light('POINT', P(96, -7, 62), 3.4, '#ffffff', .25)],
      'tree': [light('POINT', P(66+dx, -36+dy, z), 1.5, '#ffffff', .2) for dx, dy, z in ((-22, -14, 30), (22, -14, 24), (0, -24, 48))]+[light('POINT', P(x, y, 78), .55, '#ffffff', .1) for x, y in ((-90, -8), (-30, -8), (30, -8), (110, -8), (-122, -120), (122, -80), (122, -170), (-122, -200), (122, -250), (-122, -270), (60, -277), (-60, -277))]}
S = setup(1280, 720, 48, '#6a5a9a', .05); S.view_settings.exposure = 1.35

# ───────── preview from the entrance
SHOW = {'monitor': 'on', 'cane': 'c0', 'plant': 'g0', 'case': 'open', 'clothes': None, 'cloth': None}
HIDE = ('clothes', 'cloth')
STATES = lambda o: (o['layer'], o['state'])
obs = [o for o in COL.objects if 'layer' in o]
def rest(o):                                                    # what is in the room while the light is baked
    l, s = STATES(o)
    if l.startswith('gift'): return s == 'shut'
    if l.startswith('hc'): return s == 'plain'
    if l.startswith('cloth'): return False
    return s == SHOW.get(l, s if l != 'case' else 'open')
if MODE == 'preview':
    cam = bpy.data.cameras.new('cam'); cam.sensor_width = 36; cam.lens = 17; cam.clip_start = .01; co = bpy.data.objects.new('cam', cam); COL.objects.link(co); co.location = P(0, YF+14, 38); co.rotation_euler = (math.radians(84), 0, 0); S.camera = co
    for l in LG['lamp']+LG['neon']+LG['tree']: l.data.color = lin('#ffc27a')
    for l in LG['neon']: l.data.color = lin('#ff6fae')
    for o in obs: o.hide_render = not rest(o)
    S.render.filepath = OUT+'/preview.png'; bpy.ops.render.render(write_still=True); sys.exit()

# ───────── bake
import numpy as np, struct, zlib
dg = bpy.context.evaluated_depsgraph_get(); keys = {m: k for k, m in MATS.items()}; pal = []; pidx = {}
def pid(m):
    if m not in pidx: pidx[m] = len(pal); pal.append(keys[m])
    return pidx[m]
import bmesh
nodes = {}
for o in obs: nodes.setdefault('-'.join(x for x in STATES(o) if x), []).append(o)
if '--skip' in sys.argv: pass
SKIPN = lambda n: n.startswith('cloth') and n[5:].isdigit()
built = {}
for n, L in nodes.items():
    bm = bmesh.new()
    lay = bm.faces.layers.int.new('mi')
    for o in L:
        e = o.evaluated_get(dg); me = e.to_mesh(); mp = [pid(m) for m in o.data.materials]
        t = bmesh.new(); t.from_mesh(me); t.transform(Matrix.Scale(1/U, 4) @ o.matrix_world); 
        if o.matrix_world.determinant() < 0: bmesh.ops.reverse_faces(t, faces=t.faces)
        if n == 'bookcase': bmesh.ops.recalc_face_normals(t, faces=t.faces)
        tm = bpy.data.meshes.new('t'); f0 = len(bm.faces); t.to_mesh(tm); t.free(); bm.from_mesh(tm); bpy.data.meshes.remove(tm); bm.faces.ensure_lookup_table()
        for f in bm.faces[f0:]: f[lay] = mp[min(f.material_index, len(mp)-1)]; f.material_index = 0
        e.to_mesh_clear()
    bmesh.ops.triangulate(bm, faces=bm.faces)
    if n != 'shell':                                             # light is kept per vertex: long edges need points in between
        lim = 9 if n != 'porch' else 14
        for _ in range(5):
            ed = [e for e in bm.edges if e.calc_length() > lim]
            if not ed: break
            bmesh.ops.subdivide_edges(bm, edges=ed, cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    me = bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(n, me); ob.matrix_world = WORLD; built[n] = ob
print({n: len(o.data.vertices) for n, o in built.items()}, 'total', sum(len(o.data.vertices) for o in built.values()), 'palette', len(pal))
for o in obs: bpy.data.objects.remove(o)
# plain matte copies of the materials: only the bounced colour matters for the light
bm_ = []
for k in pal:
    m = bpy.data.materials.new('b'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c1, c2 = lin(k[0]), lin(k[7] or k[0]); b.inputs['Base Color'].default_value = (*[min(.8, (x+y)/2) for x, y in zip(c1, c2)], 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; bm_.append(m)
for n, ob in built.items():
    COL.objects.link(ob); me = ob.data
    for m in bm_: me.materials.append(m)
    mi = np.empty(len(me.polygons), int); me.attributes['mi'].data.foreach_get('value', mi); ob['n'] = n; me.polygons.foreach_set('material_index', mi)
def isrest(n): a, _, b = n.partition('-'); return rest({'layer': a, 'state': b})
# the light map: one clean rectangle per wall / floor / ceiling in an atlas of 586 × 485 units
AT = {'floor': (5, 5), 'ceil': (272, 5), 'back': (5, 296), 'front': (272, 296), 'left': (5, 390), 'right': (296, 390)}; AW, AH = 586, 485
PX = 2.2 if '--fast' not in sys.argv else .8; IW, IH = int(AW*PX), int(AH*PX)
pv, pf, puv = [], [], []
def quad(pts, uv): n = len(pv); pv.extend(pts); pf.append((n, n+1, n+2, n+3)); puv.extend(uv)
def chart(w, a, z): return ((AT[w][0]+a)/AW, (AT[w][1]+z)/AH)
def rect_(f, w, a, b, c, d): quad([f(a, c), f(b, c), f(b, d), f(a, d)], [chart(w, a, c), chart(w, b, c), chart(w, b, d), chart(w, a, d)])
rect_(lambda a, z: (a-XW, z+YF, .06), 'floor', 0, 260, 0, -YF); quad([(-XW, 0, H-.05), (XW, 0, H-.05), (XW, YF, H-.05), (-XW, YF, H-.05)], [chart('ceil', 0, -YF), chart('ceil', 260, -YF), chart('ceil', 260, 0), chart('ceil', 0, 0)])
for w in SIDES:
    for a, b, c, d in panels(w): rect_(lambda s, z, w=w: wallpt(w, s, z, .02), w, a, b, c, d)
me = bpy.data.meshes.new('proxy'); me.from_pydata(pv, [], pf); uv = me.uv_layers.new(); uv.data.foreach_set('uv', np.array(puv, 'f').ravel()); me.update()
px = bpy.data.objects.new('proxy', me); px.matrix_world = WORLD; COL.objects.link(px)
im = bpy.data.images.new('lm', IW, IH, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
for c in ('#7c5342', '#5b3a4e', '#33284f', '#4b3f72'):
    m = bpy.data.materials.new('p'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*lin(c), 1); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t; me.materials.append(m)
me.polygons.foreach_set('material_index', [0, 2]+[3]*(len(pf)-2))
S.cycles.bake_type = 'DIFFUSE'; S.render.bake.use_pass_color = False; S.render.bake.use_pass_direct = True; S.render.bake.use_pass_indirect = True; S.render.bake.margin = 6; S.cycles.use_denoising = False; S.cycles.max_bounces = 4
import time
def sel(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
LM, VL = {}, {n: {} for n in built}
fast = '--fast' in sys.argv
for grp in ('base', 'lamp', 'neon', 'tree'):
    for k, L in LG.items():
        for l in L: l.hide_render = k != grp
    S.world.node_tree.nodes['Background'].inputs[1].default_value = .05 if grp == 'base' else 0
    t0 = time.time(); S.cycles.samples = 24 if fast else (320 if grp == 'base' else 160); S.render.bake.target = 'IMAGE_TEXTURES'; sel(px); px.hide_render = False
    for n, o in built.items(): o.hide_render = n == 'shell' or not isrest(n)
    bpy.ops.object.bake(type='DIFFUSE'); a = np.empty(IW*IH*4, 'f'); im.pixels.foreach_get(a); LM[grp] = a.reshape(IH, IW, 4)[..., :3].copy(); print(grp, 'map', round(time.time()-t0), flush=True)
    S.render.bake.target = 'VERTEX_COLORS'; S.cycles.samples = 16 if fast else (96 if grp == 'base' else 64)
    for n, o in built.items():
        if n == 'shell': continue
        a = n.partition('-')[0]; me = o.data; r = isrest(n); hid = []
        if not r:                                                 # another state of the same thing: swap it in while it is baked
            o.hide_render = False
            for q, p in built.items():
                if q != n and q.partition('-')[0] == a and not p.hide_render: p.hide_render = True; hid.append(p)
        at_ = me.color_attributes.get('L') or me.color_attributes.new('L', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = at_; sel(o); bpy.ops.object.bake(type='DIFFUSE')
        at_ = me.color_attributes['L']; c = np.empty(len(me.loops)*4, 'f'); at_.data.foreach_get('color', c); c = c.reshape(-1, 4)[:, :3]; vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
        c = np.minimum(np.nan_to_num(c), 8); acc = np.zeros((len(me.vertices), 3)); cnt = np.zeros(len(me.vertices)); np.add.at(acc, vi, c); np.add.at(cnt, vi, 1); VL[n][grp] = acc/np.maximum(cnt, 1)[:, None]
        if not r: o.hide_render = True
        for p in hid: p.hide_render = False
    print(grp, 'verts', round(time.time()-t0), flush=True)
# ───────── write: palette + nodes (quantised) + light maps
def smooth_normals(me):
    n = np.empty(len(me.loops)*3, 'f'); me.corner_normals.foreach_get('vector', n); return n.reshape(-1, 3)
EXP = 2**1.35; ENC = lambda a: np.clip(np.sqrt(np.clip(a*EXP, 0, 4)/4)*255+.5, 0, 255).astype('u1')      # gamma 2, range 0…4
blob = bytearray(); meta = []
sW = {w: SIDES[w] for w in SIDES}
for n, o in built.items():
    if SKIPN(n) and int(n[5:]) > 6: continue
    me = o.data; V = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); N = smooth_normals(me)
    mi = np.empty(len(me.polygons), int); me.polygons.foreach_get('material_index', mi); lm = np.repeat(mi, 3)
    pos = V[vi]; nq = np.clip(np.round(N*127), -127, 127).astype('i1')
    if n == 'shell':
        uv = np.zeros((len(vi), 2)); tri = pos.reshape(-1, 3, 3); fn = np.cross(tri[:, 1]-tri[:, 0], tri[:, 2]-tri[:, 0]); cen = tri.mean(1); lab = np.empty(len(tri), object)
        d = np.stack([np.abs(cen[:, 2]), np.abs(cen[:, 2]-H), np.abs(cen[:, 1]), np.abs(cen[:, 1]-YF), np.abs(cen[:, 0]+XW), np.abs(cen[:, 0]-XW)], 1); d[:, 0] -= (cen[:, 2] < .1)*5; w_ = d.argmin(1); names = ['floor', 'ceil', 'back', 'front', 'left', 'right']
        for i, w in enumerate(names):
            m = np.repeat(w_ == i, 3); p = pos[m]
            if i < 2: a, z = p[:, 0]+XW, p[:, 1]-YF
            else: (ox, oy), (dx, dy), L, _, _ = SIDES[w]; a, z = (p[:, 0]-ox)*dx+(p[:, 1]-oy)*dy, p[:, 2]
            z = np.clip(z, .4, (-YF if i < 2 else H)-.4); a = np.clip(a, .4, (260 if i < 4 else -YF)-.4); uv[m] = np.stack([(AT[w][0]+a)/AW, (AT[w][1]+z)/AH], 1)
        ex = np.round(uv*65535).astype('u2').view('u1').reshape(len(vi), 4); ex = np.concatenate([ex, np.zeros((len(vi), 2), 'u1')], 1)
    else:
        b = ENC(VL[n]['base']); t = np.stack([VL[n][k].mean(1) for k in ('lamp', 'neon', 'tree')], 1); ex = np.concatenate([b, ENC(t)], 1)[vi]
    lo, hi = V.min(0), V.max(0); sc = np.maximum(hi-lo, 1e-6); pq = np.round((pos-lo)/sc*65535).astype('u2')
    rec = np.concatenate([pq.view('u1').reshape(len(vi), 6), nq.view('u1'), lm[:, None].astype('u1'), ex], 1); u, inv = np.unique(rec, axis=0, return_inverse=True); inv = inv.ravel()
    first = np.full(len(u), len(inv)); np.minimum.at(first, inv, np.arange(len(inv))); order = np.argsort(first); rank = np.empty(len(u), int); rank[order] = np.arange(len(u)); u = u[order]; ix = rank[inv].astype('u4')
    meta.append({'n': n, 'v': len(u), 'i': len(ix), 'lo': [round(float(x), 4) for x in lo], 'sc': [round(float(x), 4) for x in sc]}); blob += u.T.tobytes(); dx_ = np.diff(ix.astype('i8'), prepend=0); blob += dx_.astype('i4').view('u1').reshape(-1, 4).T.tobytes()
import cv2
def enc(a, name):
    a = np.nan_to_num(a).astype('f'); a = np.sqrt(np.clip(a*EXP, 0, 4)/4)
    a = cv2.bilateralFilter(a, 7, .035, 2.2); a = cv2.bilateralFilter(a, 7, .025, 2.2); np.save(OUT+'/'+name+'.npy', a); r = np.random.default_rng(1); a = np.clip(a*255+r.random(a.shape), 0, 255).astype('u1'); cv2.imwrite(OUT+'/'+name+'.webp', a[::-1, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 96])
enc(LM['base'], 'lm0'); enc(np.stack([LM[k].mean(2) for k in ('lamp', 'neon', 'tree')], 2), 'lm1')
import base64
z = zlib.compress(bytes(blob), 9); b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
js = '/* written by blender/room_fps.py: geometry and baked light of the room */\nwindow.ROOMFPS='+json.dumps({'pal': [[k[0], k[7] or k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[9]] for k in pal], 'nodes': meta, 'lm0': 'data:image/webp;base64,'+b64(OUT+'/lm0.webp'), 'lm1': 'data:image/webp;base64,'+b64(OUT+'/lm1.webp'), 'bin': base64.b64encode(z).decode()}, separators=(',', ':'))+';\n'
cut = max(len(js)//2, js.index('"bin":"')+7)            # two halves: small enough for GitHub's upload page
open(OUT+'/room-data-1.js', 'w').write(js[:cut]+'"};\n'); open(OUT+'/room-data-2.js', 'w').write('window.ROOMFPS.bin+="'+js[cut:-4]+'";\n')
print('verts', sum(m['v'] for m in meta), 'tris', sum(m['i'] for m in meta)//3, 'MB', len(js)/1e6)
