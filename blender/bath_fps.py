"""The bathroom (left of the entrance) and the stairs to the second floor (behind the poker room), with their light baked by Cycles.
Run: python3 blender/bath_fps.py OUT_DIR [preview|bake] [--fast]      →  OUT_DIR/bath-data.js, copy it to the root.
The same axes as room_fps.py: x right, y from the entrance to the window, z up, a person is about 32 tall.
Every thing belongs to a zone: b… = bathroom, s… = stairs. Each zone has its own switches for the light, see LG at the end."""
import sys, os, json, math, random, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from lib import *
OUT = os.path.abspath(sys.argv[1]); MODE = sys.argv[2] if len(sys.argv) > 2 else 'bake'; FAST = '--fast' in sys.argv; os.makedirs(OUT, exist_ok=True)
reset(); COL = lib.COL; rng = random.Random(8); PI = math.pi; sin, cos = math.sin, math.cos
# lighter meshes than still pictures need
_se, _la, _tu, _to = G.se, G.lathe, G.tube, G.torus
G.se = lambda s, x, y, z, rx, ry, rz, m, e1=1, e2=1, nu=40, nv=20, dent=0: _se(s, x, y, z, rx, ry, rz, m, e1, e2, max(6, int(nu*(.8 if max(rx, ry, rz) > 9 else .5))), max(4, int(nv*(.8 if max(rx, ry, rz) > 9 else .5))))
G.lathe = lambda s, x, y, prof, m, n=40, ry=1: _la(s, x, y, prof, m, max(8, int(n*.6)), ry)
def _tube(s, pts, r, m, closed=False, res=8, spline='smooth'):
    o = _tu(s, pts, r, m, closed, max(2, res//2), spline); big = max(r) if isinstance(r, (list, tuple)) else r; o.data.bevel_resolution = 0 if big < .4 else 1 if big < 1 else 2; return o
G.tube = _tube
_ad = G.add
def _add(s, *a, **k):
    o = _ad(s, *a, **k); b = o.modifiers.get('b')
    if b: b.segments = 1 if b.width < .22 else 2
    return o
G.add = _add
_bx = G.box
def _box(s, x0, x1, y0, y1, z0, z1, m, r=.6):
    o = _bx(s, x0, x1, y0, y1, z0, z1, m, r)
    if not r: o.data.polygons.foreach_set('use_smooth', [False]*len(o.data.polygons))
    return o
G.box = _box
G.torus = lambda s, x, y, z, R, r, m, axis='z', n=48: _to(s, x, y, z, R, r, m, axis, max(8, int(n*.5)))
WORLD = Matrix.Scale(U, 4); H = 90.
def Gp(n, x=0, y=0, z=0, rz=0, k=1): return G(WORLD @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(k, 4), n)

# ───────── colours
PLA = mat('#76304a', .85, kind='noise', scale=.3, c2='#6c2a42', bump=.06); CEI = mat('#4b1b2b', .9); SUB = mat('#2a0c14', .9)
BRA = mat('#c9964a', .24, 1); WOOD = mat('#80492f', .42, kind='woodx', scale=8, c2='#5a2d1d', bump=.2); WOODY = mat('#80492f', .42, kind='wood', scale=8, c2='#5a2d1d', bump=.2); WOODZ = mat('#80492f', .42, kind='woodz', scale=8, c2='#5a2d1d', bump=.2)
VIOS = [mat('#e4d0cc', .1, kind='marble', scale=1+i/100, c2='#7a2c42', bump=0) for i in range(1, 13)]; WINS = [mat('#4e1122', .1, kind='marble', scale=1+i/100, c2='#c79a92', bump=0) for i in range(1, 13)]; VIO, WIN = VIOS[4], WINS[7]; STONE = mat('#93404f', .42, kind='marble', scale=2.21, c2='#4a1424', bump=0)          # every slab has its own veins
REDS = [mat(c, .13, kind='glaze', scale=1, c2=shade(c, -.24), bump=.42) for c in ('#64152c', '#731b36', '#521026', '#81233f', '#5b1330', '#6c1a38', '#450d22', '#8c2e4a')]
BLK = mat('#1c0d10', .4, .6); TERRY = lambda c: mat(c, .95, kind='boucle', scale=2.6, c2=shade(c, -.14), bump=.16); TOW = TERRY('#8d2c44'); TOW2 = TERRY('#d9a6a8'); CRM = mat('#ead9d2', .35)

# ───────── flat surfaces that get a light map: name → (origin, along, up, length, height, polygons with holes cut out)
BX0, BX1, BY0, BY1 = -330., -138., -315., -228.; DA, DB, DZ = -251., -229., 58.               # the bathroom and its door
WY, WZ, WR = -252., 34., 17.                                                                  # the arched window in the west wall
SX0, SX1, SY0, SY1, SH = 172., 236., -89., 10., 150.; OX0, OX1, OZ = 173., 206., 58.; TX, TY, TZ = 207., -114., 96.      # the stairwell, its opening, the landing at the top
RX, RZ, RR = 190., 90., 13.                                                                   # the round window over the first landing
rect = lambda a, b, c, d: [(a, c), (b, c), (b, d), (a, d)]
def arch_wall(L, top, c, zb, zs, r, n=18):                      # a wall with an arched hole: c = middle, zb = sill, zs = where the arch begins
    A = [(c-r*cos(i*PI/n), zs+r*sin(i*PI/n)) for i in range(n+1)]; P = [rect(0, c-r, 0, top), rect(c+r, L, 0, top), rect(c-r, c+r, 0, zb)]
    for (a, z), (b, w) in zip(A, A[1:]): P.append([(a, z), (b, w), (b, top), (a, top)])
    return P
def round_wall(L, z0, top, c, zc, r, n=28):
    P = [rect(0, c-r, z0, top), rect(c+r, L, z0, top)]; A = [(c-r*cos(i*PI/(n/2)), r*sin(i*PI/(n/2))) for i in range(n//2+1)]
    for (a, z), (b, w) in zip(A, A[1:]): P += [[(a, zc+z), (b, zc+w), (b, top), (a, top)], [(a, z0), (b, z0), (b, zc-w), (a, zc-z)]]
    return P
BL, BD = BX1-BX0, BY1-BY0; SL = SY1-SY0
CH = {'bfloor': ((BX0, BY0, 0), (1, 0, 0), (0, 1, 0), BL, BD, [rect(0, BL, 0, BD)]), 'bceil': ((BX0, BY1, H), (1, 0, 0), (0, -1, 0), BL, BD, [rect(0, BL, 0, BD)]),
      'bnorth': ((BX0, BY1, 0), (1, 0, 0), (0, 0, 1), BL, H, [rect(0, BL, 0, H)]), 'bsouth': ((BX1, BY0, 0), (-1, 0, 0), (0, 0, 1), BL, H, [rect(0, BL, 0, H)]),
      'beast': ((BX1, BY1, 0), (0, -1, 0), (0, 0, 1), BD, H, [rect(0, BY1-DB, 0, H), rect(BY1-DA, BD, 0, H), rect(BY1-DB, BY1-DA, DZ, H)]), 'bwest': ((BX0, BY0, 0), (0, 1, 0), (0, 0, 1), BD, H, arch_wall(BD, H, WY-BY0, 26, WZ+8, WR)),
      'swest': ((SX0, SY0, 0), (0, 1, 0), (0, 0, 1), SL, SH, [rect(0, SL, 0, SH)]), 'seast': ((SX1, SY1, 0), (0, -1, 0), (0, 0, 1), SY1-TY, SH, [rect(0, SL, 0, SH), rect(SL, SY1-TY, TZ, SH)]),
      'snorth': ((SX0, SY1, 0), (1, 0, 0), (0, 0, 1), SX1-SX0, SH, round_wall(SX1-SX0, 0, SH, RX-SX0, RZ, RR)), 'ssouth': ((SX1, SY0, 0), (-1, 0, 0), (0, 0, 1), SX1-SX0, SH, [rect(0, SX1-OX1, 0, TZ-1.5), rect(SX1-OX1, SX1-OX0, OZ, SH), rect(SX1-OX0, SX1-SX0, 0, SH), rect(SX1-TX, SX1-OX1, TZ-1.5, SH)]),
      'stop': ((SX1, TY, 0), (-1, 0, 0), (0, 0, 1), SX1-TX, SH, [rect(0, SX1-TX, TZ, SH)]), 'sside': ((TX, TY, 0), (0, 1, 0), (0, 0, 1), SY0-TY, SH, [rect(0, SY0-TY, TZ, SH)]), 'sceil': ((SX0, SY1, SH), (1, 0, 0), (0, -1, 0), SX1-SX0, SY1-TY, [rect(0, SX1-SX0, 0, SY1-TY)])}
def on(ch, a, b, o=0): q, u, v = (Vector(t) for t in CH[ch][:3]); return tuple(q+u*a+v*b+u.cross(v)*(-o if ch in ('bsouth', 'beast', 'bwest', 'swest', 'seast', 'ssouth', 'stop', 'sside', 'bnorth', 'snorth') else o))
def inward(ch):                                                 # which way the surface looks
    return {'bfloor': (0, 0, 1), 'bceil': (0, 0, -1), 'bnorth': (0, -1, 0), 'bsouth': (0, 1, 0), 'beast': (-1, 0, 0), 'bwest': (1, 0, 0), 'swest': (1, 0, 0), 'seast': (-1, 0, 0), 'snorth': (0, -1, 0), 'ssouth': (0, 1, 0), 'stop': (0, 1, 0), 'sside': (1, 0, 0), 'sceil': (0, 0, -1)}[ch]
def at_(ch, a, b, o=0): q, u, v = (Vector(t) for t in CH[ch][:3]); return tuple(q+u*a+v*b+Vector(inward(ch))*o)
def flat(gr, ch, poly, m, o=0):
    P = [at_(ch, a, b, o) for a, b in poly]; n = (Vector(P[1])-Vector(P[0])).cross(Vector(P[2])-Vector(P[0]))
    if n.dot(Vector(inward(ch))) < 0: P = P[::-1]
    ob = gr.add(P, [tuple(range(len(P)))], m, False); ob['ch'] = ch; return ob
sh = G(WORLD.copy(), 'bshell'); ss = G(WORLD.copy(), 'sshell')
for ch in CH:
    if ch == 'bfloor': continue
    m = CEI if ch in ('bceil',) else mat('#2b2230', .9) if ch == 'sceil' else PLA if ch[0] == 'b' else mat('#1f5148', .85, kind='noise', scale=.9, c2='#1a453e', bump=.12)
    for p in CH[ch][5]: flat(sh if ch[0] == 'b' else ss, ch, p, m)
flat(sh, 'bfloor', rect(0, BL, 0, BD), SUB, -1.2)
nx, ny = 16, 7
for i in range(nx):
    for j in range(ny):
        a, b = BX0+i*BL/nx, BY0+j*BD/ny; o = sh.box(a+.08, a+BL/nx-.08, b+.08, b+BD/ny-.08, -1.2, 0, (VIOS if (i+j) % 2 else WINS)[(i*5+j*7) % 12], .1); o['ch'] = 'bfloor'
# ♠ ♥ ♦ ♣ on the green wallpaper, as in the poker room
GOLD = mat('#c9a45a', .45)
def suit(ch, a, z, k, s=1.15):
    P = lambda pts: flat(ss, ch, [(a+x*s, z+y*s) for x, y in pts], GOLD, .12)
    if k == 1: P([(0, -1.5), (1.05, 0), (0, 1.5), (-1.05, 0)]); return
    H_ = [(16*sin(t)**3/16*1.35, (13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16*1.35) for t in [i/20*6.2832 for i in range(20)]][::-1]
    if k == 0: P(H_)
    elif k == 2: P([(x, -y+.2) for x, y in H_][::-1]); P([(-.5, -1.7), (.5, -1.7), (0, 0)])
    else:
        for x, y in ((0, .75), (-.75, -.35), (.75, -.35)): P([(x+.72*cos(t), y+.72*sin(t)) for t in [i/12*6.2832 for i in range(12)]])
        P([(-.5, -1.7), (.5, -1.7), (0, .3)])
for ch in ('swest', 'seast', 'snorth', 'ssouth', 'stop', 'sside'):
    L, T = CH[ch][3:5]
    for j in range(14):
        for i in range(int(L/11)):
            a, z = 6+i*11+(j % 2)*5.5, 10+j*10.4
            inside = any(min(p[0] for p in P) < a-1.6 and max(p[0] for p in P) > a+1.6 and min(q[1] for q in P) < z-2.2 and max(q[1] for q in P) > z+2.2 and len(P) == 4 and P[0][1] == P[1][1] and P[2][1] == P[3][1] for P in CH[ch][5])
            y = {'swest': SY0+a, 'seast': SY1-a}.get(ch, 0); foot = min(48, max(0, (y+88)/6*4)) if ch == 'swest' else (48 if y > -16 else 48+(-16-y)/6*4) if ch == 'seast' else 48 if ch == 'snorth' else 0
            if inside and (i+j) % 2 == 0 and z > foot+9 and z < T-6: suit(ch, a, z, (i//2+j) % 4)

# ───────── glazed tiles, each with its own shade and its own tilt
def tiles(n, o, u, v, nu, nv, s, face, skip=lambda i, j: False):
    g = Gp(n); o, u, v, f = map(Vector, (o, u, v, face)); V = {}; F = {}
    for i in range(nu):
        for j in range(nv):
            if skip(i, j): continue
            m = rng.choice(REDS); V.setdefault(m, []); F.setdefault(m, []); c = o+u*(s*(i+.5))+v*(s*(j+.5)); h = s/2-.13; t = (rng.gauss(0, .012), rng.gauss(0, .012)); k = len(V[m]); d = rng.uniform(.35, .5)
            for hh, dep in ((h, 0), (h, d), (h-.2, d+.14)):
                for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)): V[m].append(tuple(c+u*(a*hh)+v*(b*hh)+f*(dep+(a*t[0]+b*t[1])*hh)))
            flip = u.cross(v).dot(f) < 0; q = [(k+8, k+9, k+10, k+11)]+[(k+z+e, k+z+(e+1) % 4, k+z+4+(e+1) % 4, k+z+4+e) for z in (0, 4) for e in range(4)]; F[m] += [t_[::-1] for t_ in q] if flip else q
    for m in V: g.add(V[m], F[m], m, smooth=False)
S0, S1, SD = -258., -210., -282.                                 # the shower: solid wall on the west side, glass on the east side, open to the room
g = Gp('bwall'); g.box(S0-4, S0, BY0, SD, 0, H, PLA, .3); g.box(S0-4.4, S0+.4, SD-.2, SD+.5, 0, H, PLA, .2)
TS = 4.8; nz = 18
tiles('btile', (S0, BY0+.05, 0), (1, 0, 0), (0, 0, 1), 10, nz, TS, (0, 1, 0)); tiles('btile', (S0+.05, BY0, 0), (0, 1, 0), (0, 0, 1), 6, nz, TS+.6, (1, 0, 0), lambda i, j: j > 15); tiles('btile', (S0-4.05, BY0, 0), (0, 1, 0), (0, 0, 1), 6, nz, TS+.6, (-1, 0, 0), lambda i, j: j > 15)
tiles('btile', (BX0+.05, BY0, 0), (0, 1, 0), (0, 0, 1), 18, 5, BD/18, (1, 0, 0)); g.box(BX0, BX0+1.2, BY0, BY1, 5*BD/18, 5*BD/18+1.2, BRA, .2)
g.box(S0, S1, BY0, SD, .02, 1.5, WIN, .3); g.box(S0, S1+.6, SD-1, SD+1.2, 0, 2.6, VIO, .3); g.box(S1-.6, S1+.6, BY0, SD, 0, 2.6, VIO, .3)
# skirting: marble; the doorway: a burgundy frame
for a, b, c, d in ((BX0, BX1, BY1-1, BY1), (S1, BX1, BY0, BY0+1), (BX0, S0-4, BY0, BY0+1), (BX1-1, BX1, BY0, DA-2.6)): g.box(a, b, c, d, 0, 4, VIO, .25)
DR = mat('#6a1930', .42, kind='woodz', scale=8, c2='#4c0e20', bump=.2); DRY = mat('#6a1930', .42, kind='wood', scale=8, c2='#4c0e20', bump=.2)
g.box(BX1-1.6, BX1+8.5, DA-2.6, DA, 0, DZ+2.6, DR, .35); g.box(BX1-1.6, BX1+8.5, DB, BY1+.6, 0, DZ+2.6, DR, .2); g.box(BX1-1.6, BX1+8.5, DA, DB, DZ, DZ+2.6, DRY, .35); g.box(BX1-1, BX1+8.2, DA, DB, -1.3, .04, WOODY, .1)
# ───────── the window: arch, bars, sill, a deep reveal
g = Gp('bwin'); A = [(WY-WR, 26), (WY-WR, WZ+8)]+[(WY-WR*cos(t*PI/18), WZ+8+WR*sin(t*PI/18)) for t in range(1, 18)]+[(WY+WR, WZ+8), (WY+WR, 26)]; n = len(A)
g.add([(BX0, y, z) for y, z in A]+[(BX0-7, y, z) for y, z in A], [(i, n+i, n+i+1, i+1) for i in range(n-1)], PLA, smooth=False); g.tube([(BX0+.3, y, z) for y, z in A], .8, BRA, False, 2, 'poly'); g.tube([(BX0-4, WY, 26), (BX0-4, WY, 59)], .45, BRA); g.tube([(BX0-4, WY-WR, 42), (BX0-4, WY+WR, 42)], .45, BRA); g.box(BX0-7, BX0+1.8, WY-WR-2, WY+WR+2, 24.6, 26.05, VIO, .3)

# ───────── washstand, bowl, taps, mirror frame, lamp
V0, V1 = -204., -154.; Y = BY0; bx = -182.
g = Gp('bvan'); g.box(V0, V1, Y+.5, Y+21, 16.4, 18.2, WOOD, .5); g.box(V0+1, V1-1, Y+.5, Y+20, 4.5, 11.8, WOOD, .6)
for a in (V0, V1-1.6): g.box(a, a+1.6, Y+.5, Y+20.5, 4, 17, WOODZ, .3)
g.box(-179.3, -178.7, Y+19.8, Y+20.25, 5, 11.4, BLK, 0)
for x in (-191, -167): g.box(x-3, x+3, Y+20.4, Y+21, 9.6, 10.2, BRA, .2)
g.lathe(bx, Y+11.5, [(3.4, 18.2), (7.5, 19.6), (9, 22.2), (9.4, 25), (8.8, 25.2), (8.2, 23), (6, 20.8), (.5, 20.4)], STONE, 44, .82); g.torus(bx, Y+11.5, 20.7, .9, .3, BRA)
g.tube([(bx+3.5, Y+.5, 30.2), (bx+3.5, Y+6, 30.2), (bx+3.5, Y+8.6, 29.4), (bx+3.5, Y+9, 27.8)], .75, BRA)
for x in (bx-3.5, bx+3.5): g.torus(x, Y+1, 30.2, .9, .7, BRA, 'y', 20)
g.limb([(bx-3.5, Y+1, 30.2), (bx-3.5, Y+3.5, 30.2), (bx-3.5, Y+3.7, 32.8)], .55, BRA)
g.box(-202.6, -191.4, Y+6, Y+14, 18.2, 18.8, WIN, .2)
for x, y, h, c in ((-200, 10, 5.5, '#4a0d19'), (-196.4, 9, 4.2, '#d9a6a4')): g.lathe(x, Y+y, [(1.5, 18.8), (1.5, 18.8+h*.75), (.5, 18.8+h*.85), (.5, 18.8+h)], mat(c, .25), 18)
def candle(g, x, y, z, r=1.1, h=3): g.cyl(x, y, z, z+h, r, mat('#f7e6db', .5), n=18)
CAND = [(-193.4, Y+10.5, 18.8, 1, 2.4), (-160, Y+14, 18.2, 1.3, 4), (-252, -264, 0, 1.5, 5), (-256, -266.6, 0, 1.5, 3)]
for c in CAND[:2]: candle(g, *c)
MX0, MX1, MZ0, MZ1 = -201., -157., 35., 64.; g = Gp('bmir')
for a, b, c, d in ((MX0-1, MX1+1, MZ0-1, MZ0), (MX0-1, MX1+1, MZ1, MZ1+1), (MX0-1, MX0, MZ0, MZ1), (MX1, MX1+1, MZ0, MZ1)): g.box(a, b, Y+.9, Y+2, c, d, BRA, .3)
g.box(MX0, MX1, Y+.9, Y+1.4, MZ0, MZ1, BLK, 0)
LX, LY, LZ = -163., Y+13, 58.; g = Gp('blamp'); RAT = mat('#8f4a38', .8); prof = [(6.6, -5), (7, -2), (6.7, 2), (5, 6), (2, 8.8)]
g.tube([(LX, LY, LZ+9), (LX, LY, H)], .3, BLK)
for k in range(24):
    a = k*PI/12; g.tube([(LX+r*cos(a+(-.12 if i % 2 else .12)), LY+r*sin(a+(-.12 if i % 2 else .12)), LZ+z) for i, (r, z) in enumerate(prof)], .24, RAT, False, 4)
for r, z in ((6.6, -5), (7, -2.5), (7, 0), (6.6, 2.4), (5.7, 4.7), (4.2, 6.8), (2, 8.8)): g.torus(LX, LY, LZ+z, r, .32, RAT)

# ───────── shower: taps, rose, hand shower, shelf, the frame of the glass
g = Gp('bshow'); q = lambda x: x
for a in ((S1-.5, S1+.5, SD-.5, SD+.5, 2.4, 66), (S1-.5, S1+.5, BY0, SD, 65, 66), (S1-.5, S1+.5, BY0+.4, BY0+1.4, 2.4, 65)): g.box(*a, BRA, .15)
g.tube([(-234, Y+.6, 58), (-234, Y+7, 60), (-234, Y+13, 59)], .8, BRA); g.lathe(-234, Y+13.5, [(6, 56.6), (6, 57.3), (1, 58.6)], BRA)
for x, z, r in ((-226, 31, 2.6), (-241, 33, 1.5)): g.torus(x, Y+1.4, z, r*.5, r*.5, BRA, 'y', 24)
g.tube([(-241, Y+1, 33), (-241, Y+4, 34)], .7, BRA); g.limb([(-241, Y+4.4, 33), (-241.2, Y+4.6, 43)], .8, BRA); g.tube([(-241, Y+4, 33), (-239.5, Y+4.5, 20), (-242.5, Y+4.5, 14.5), (-245.5, Y+4, 20), (-243.5, Y+1.5, 31)], .4, BRA)
g.box(-257.4, -248, Y+1, Y+9, 22, 23, VIO, .3)
for x, h, c in ((-250, 6, '#7a1c2c'), (-253, 4.6, '#d9a6a4')): g.lathe(x, Y+5, [(1.2, 23), (1.3, 23+h*.7), (.5, 23+h*.8), (.5, 23+h)], mat(c, .2), 16)

# ───────── the tub with its tray and foam
tx, ty, RXT, RYT = -296., WY, 25., 13.
def tub(g, prof, m, lid=False):
    V = []; F = []; n = 48
    for r, z in prof:
        for i in range(n): a = 2*PI*i/n; c, s = cos(a), sin(a); V.append((tx+(RXT+r)*math.copysign(abs(c)**.8, c), ty+(RYT+r)*math.copysign(abs(s)**.8, s), z+(2.4*abs(c)**3 if z > 14 and not lid else 0)))
    for j in range(len(prof)-1):
        for i in range(n): F.append((j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i))
    F.append(tuple((len(prof)-1)*n+i for i in range(n))); g.add(V, F, m)
g = Gp('btub'); TUB = mat('#741a2e', .1); tub(g, [(-5, .4), (-3.4, 1.2), (-1.6, 8), (-.2, 15), (.9, 17.6), (.7, 18.4), (-.4, 18.5), (-1.4, 17.6), (-2.6, 9), (-5, 4)], TUB)
g.tube([(-319, ty+19, 0), (-319, ty+19, 26), (-318, ty+16, 30), (-316, ty+12, 29), (-315.6, ty+11, 26)], .8, BRA); g.torus(-319, ty+19, .4, 1.4, .5, BRA); g.tube([(-316.5, ty+19, 17), (-321.5, ty+19, 17)], .6, BRA)
TR = -303.; g.box(TR-2.75, TR+2.75, ty-17, ty+17, 19.8, 20.6, WOODY, .3); candle(g, TR, ty-6, 20.6, 1, 2.6); CAND.append((TR, ty-6, 20.6, 1, 2.6)); g.box(TR-1.9, TR+2, ty+3, ty+8.5, 20.6, 21.6, mat('#2a3f63', .7), .2)

g = Gp('bfoam'); FO = mat('#fff4f2', .3, emit=.05, kind='noise', scale=1.5, c2='#f6e4e2', bump=.05); WL = 14.4
for i in range(210):
    a = rng.uniform(0, 2*PI); k = math.sqrt(rng.random()); x = tx+(RXT-4.2)*k*cos(a); y = ty+(RYT-4.2)*k*sin(a)
    if x > tx-2 and rng.random() < .74: continue
    rr = rng.uniform(.8, 2.1); _se(g, x, y, WL+rr*.25+max(0, (tx-x)/9), rr, rr, rr, FO, 1, 1, 13, 8)

# ───────── corner behind the shower: toilet, paper, a basket of magazines
g = Gp('btoi'); TL = mat('#8b2f42', .1); g.box(-308, -292, Y+.4, Y+6.4, 14, 32, TL, 1.6); g.box(-308.6, -291.4, Y+.2, Y+6.8, 32, 33.4, TL, .6); g.lathe(-300, Y+14, [(4, 0), (4.6, 1), (5.2, 8), (7, 13), (7.4, 14.4), (6, 14.5), (5, 11), (1, 9)], TL, 40, 1.25); g.torus(-300, Y+6.7, 27, 1, .4, BRA, 'y', 20)
g.box(-304, -296, Y+5.5, Y+8, 11.5, 14.6, TL, .8)
g.torus(-272, Y+1.6, 20, .7, .5, BRA, 'y', 16); g.tube([(-272, Y+1.4, 20), (-272, Y+4.4, 20), (-267.6, Y+4.4, 20)], .35, BRA); g.sub(-269.6, Y+4.4, 20, ry=PI/2).lathe(0, 0, [(.7, -1.9), (2, -1.9), (2, 1.9), (.7, 1.9)], mat('#f4ece6', .9), 26); g.box(-271.5, -267.7, Y+6, Y+6.25, 13.4, 20, mat('#f4ece6', .9), .05)
g.lathe(-281, Y+7, [(3.6, 0), (4.2, .6), (4.6, 7), (4.2, 7), (3.8, 1)], mat('#7d4a35', .85, kind='knit', scale=5, c2='#5e3526'), 26)
for i, (c, r) in enumerate((('#d9a6a4', -.2), ('#2f5f7a', .05), ('#c9964a', .28))): g.sub(-281+(i-1)*1.4, Y+7, 1.6, ry=r).box(-.35, .35, -2.6, 2.6, 0, 9, mat(c, .6), .1)
g = Gp('blid', -300, Y+7.4, 15); g.se(0, 6.6, .45, 7.7, 9, .7, WOODY, .35, 1); 

# ───────── north wall: towel ladder, bench, portrait and lamps over the tub
NY = BY1; g = Gp('blad')
for x in (-190, -172): g.limb([(x, NY-7, 1), (x, NY-2.2, 52)], .8, BRA)
lad = lambda z: NY-7+4.8*(z-1)/51
for z in (10, 20, 30, 40, 49): g.limb([(-190, lad(z), z), (-172, lad(z), z)], .55, BRA)
for z0, z1, x0, x1, c in ((21, 31, -188, -180.5, TOW), (27, 41, -181, -173.5, TOW2)):
    y = lad(z1-1); g.box(x0, x1, y-1.7, y-.7, z0-4, z1, c, .5); g.box(x0, x1, y+.7, y+1.6, z0+3, z1, c, .5); g.box(x0, x1, y-1.7, y+1.6, z1-.5, z1+.8, c, .6)
g = Gp('bbench'); BB0, BB1 = -230., -202.; g.box(BB0, BB1, NY-14, NY-1.6, 9.5, 11.6, WOOD, .6)
for a in (BB0+1, BB1-2.8):
    for b in (NY-13.2, NY-4.2): g.box(a, a+1.8, b, b+1.8, 0, 9.5, WOODZ, .2)
for i, c in enumerate((TOW2, TOW, TOW2)): g.se(-209, NY-8, 13.1+i*2.5, 5.6, 4.8, 1.3, c, .4, .35)
g.lathe(-223, NY-8, [(4, 11.6), (4.6, 12.6), (4.8, 17.6), (4.3, 17.6), (4, 13)], mat('#8a5236', .85, kind='knit', scale=5, c2='#643624'), 26)
for i, (x, y, z, c) in enumerate(((-224.6, -9, 17, '#ff9ec4'), (-221.6, -9.4, 17.1, '#b79bff'), (-223, -6.4, 17.3, '#7fd9cf'), (-222.6, -8.6, 19, '#ffd27a'))): g.ball(x, NY+y, z, 1.75, mat(c, .75, kind='noise', scale=3, c2=shade(c, -.12), bump=.4), 16)
g = Gp('bart'); AX = tx; g.box(AX-9, AX+9, NY-1.3, NY-.1, 34, 58, BRA, .4); g.box(AX-8, AX+8, NY-1.6, NY-1.2, 35, 57, mat('#c98f92', .8), 0)
DB_, DE_, TAN, EW = mat('#5a2a1c', .8), mat('#3d1a12', .8), mat('#b8763c', .8), mat('#fff4ec', .6); p = g.sub(AX, NY, 0)
p.se(0, -2, 43.4, 2.5, .35, 5, DB_); p.se(0, -2.1, 48.4, 2.7, .4, 2.7, DB_); p.se(0, -2.4, 46.7, 1.45, .35, 1.2, TAN); p.se(0, -2.7, 47.4, .6, .25, .45, BLK)
for s in (-1, 1): p.se(s*3, -2.2, 46.5, .95, .3, 2.7, DE_); p.ball(s*1.05, -2.5, 49, .5, EW, 14); p.ball(s, -2.95, 48.95, .3, BLK, 12); p.se(s*2.1, -2.75, 41.7, 1, .3, .75, DB_)
p.se(0, -2.5, 51.3, 3, .4, 1.6, mat('#f7dfe2', .7)); p.limb([(-2.7, -2.7, 50.2), (0, -2.8, 50.5), (2.7, -2.7, 50.2)], .35, mat('#8d2c40', .7)); p.se(0, -2.2, 38.6, 6.2, .5, 3.1, mat('#f3e3dc', .5), .5, .6); p.limb([(-6.1, -2.5, 41.3), (0, -2.6, 41.1), (6.1, -2.5, 41.3)], .42, EW)
for x, z, r in ((-4.4, 42.3, .9), (-3, 42.6, .7), (3.6, 42.5, 1), (5, 42.1, .7), (4.6, 45.2, .5), (5.4, 47.5, .35)): p.ball(x, -2.5, z, r, mat('#ffffff', .3), 12)
SCO = [(AX-18, NY, 46, 0, -1), (AX+18, NY, 46, 0, -1), (-196, NY, 48, 0, -1), (BX1, -286, 48, -1, 0)]
g = Gp('bsco')
for x, y, z, dx, dy in SCO: g.torus(x+dx*.6, y+dy*.6, z, .9, .8, BRA, 'y' if dy else 'x', 20); g.tube([(x, y, z), (x+dx*3, y+dy*3, z-1.4), (x+dx*4, y+dy*4, z+.5)], .5, BRA)
# robes on the wall by the door
g = Gp('brobe')
for y, c in ((-270, '#8d2c40'), (-263, '#ead2cc')):
    m = TERRY(c); g.limb([(BX1-.4, y, 47), (BX1-2.6, y, 47), (BX1-3, y, 48.6)], .45, BRA); g.se(BX1-2.6, y, 43, 1.7, 2.8, 4.2, m, .8, .7); g.se(BX1-2.5, y, 30, 1.9, 3.6, 13.5, m, .45, .6); g.se(BX1-3.6, y, 34, 1.1, 4, .9, m, .5, .5)
# plants
LF = [mat(c, .5, kind='noise', scale=2, c2=shade(c, -.2), bump=.2) for c in ('#3f8a52', '#357545', '#4c9a5e')]; POT = mat('#6d1c2c', .4)
def blade(g, p, d, L, w, m, holes=False):
    p = Vector(p); d = Vector(d).normalized(); s = d.cross(Vector((0, 0, 1))).normalized(); up = s.cross(d); V = []; F = []; n = 9 if holes else 4
    for i in range(n+1):
        t = i/n; k = w*sin(PI*min(1, t*.93+.07))**.75*(1-.25*t)*(.66 if holes and i % 3 == 2 and .15 < t < .92 else 1); c = p+d*L*t-Vector((0, 0, 1))*L*.35*t*t
        for q in (-1, 0, 1): V.append(tuple(c+s*k*q-up*(abs(q)*k*.18)))
    F = [(i*3+q, i*3+q+1, i*3+q+4, i*3+q+3) for i in range(n) for q in (0, 1)]; b = len(V); g.add(V+V, F+[tuple(b+j for j in f[::-1]) for f in F], m)
def ok(x, y, bad): return all(not (a < x < b and c < y < d) for a, b, c, d in bad)
def palm(n, x, y, z, R, nf, h, bad):
    g = Gp(n); g.lathe(x, y, [(4.4, 0), (5.6, 1), (5.9, 7.6), (5.4, 10), (4.9, 10), (4.9, 8.6), (.5, 8.6)], POT, 34); a = 0
    for f in range(nf):
        a += 2.4; e = rng.uniform(.6, 1)
        for _ in range(60):
            if ok(x+cos(a)*(R*e+4), y+sin(a)*(R*e+4), bad) and ok(x+cos(a)*R*e*.6, y+sin(a)*R*e*.6, bad): break
            a += .21
        P = [(x+cos(a)*R*e*t, y+sin(a)*R*e*t, z+h*(1.25-e*.35)*(t*1.7-t*t*1.15)) for t in [i/8 for i in range(9)]]; g.tube(P, .22, LF[1], False, 4)
        for i in range(2, 9):
            for s in (-1, 1): blade(g, P[i], (cos(a+s*.95), sin(a+s*.95), .1), 4.6*(1.15-i/13), .5, LF[f % 3])
def monstera(n, x, y, sc, bad):
    g = Gp(n); g.lathe(x, y, [(4.4*sc, 0), (6*sc, 1), (6.6*sc, 9*sc), (6*sc, 9.4*sc), (5.6*sc, 8.6*sc), (.5, 8.6*sc)], POT, 34); a = .4
    for f in range(12):
        a += 2.4; h = rng.uniform(16, 34)*sc; R = rng.uniform(4, 9)*sc
        for _ in range(60):
            if ok(x+cos(a)*(R+10*sc), y+sin(a)*(R+10*sc), bad) and ok(x+cos(a)*(R+5*sc), y+sin(a)*(R+5*sc), bad): break
            a += .21
        e = (x+cos(a)*R, y+sin(a)*R, h); g.tube([(x, y, 8*sc), (x+cos(a)*R*.4, y+sin(a)*R*.4, h*.7), e], .4, LF[1], False, 4); blade(g, e, (cos(a), sin(a), .15), 10*sc, 4.6*sc, LF[f % 3], True)
palm('bpalm', -147, -304, 8.6, 13, 11, 15, [(-400, 400, -400, BY0+1.5), (BX1-1.5, 400, -400, 400), (V0-2, V1+1.5, -400, Y+22)])
monstera('bmon', -252, -238, .86, [(-400, 400, BY1-1.5, 400), (BB0-1.5, BB1, -400, 400), (-400, tx+RXT+3.5, -400, 400), (-280, -245, -262, -247)])
# rug, stool with towels, candles on the floor
g = Gp('brug', -222, -262); g.lathe(0, 0, [(17, .1), (17.6, .6), (17, 1.2)], TERRY('#7a2438'), 56, .62); g.lathe(0, 0, [(12, 1.1), (12.2, 1.45), (11.8, 1.5)], TERRY('#c98a90'), 56, .62)
SXT, SYT = -263., -250.; g = Gp('bstool'); g.cyl(SXT, SYT, 13, 14.4, 5, WOOD); [g.limb([(SXT+3.2*cos(a), SYT+3.2*sin(a), 13), (SXT+4.4*cos(a), SYT+4.4*sin(a), .6)], .6, WOODZ) for a in (.5, 2.6, 4.7)]
for i, c in enumerate((TOW, TOW2, TOW)): g.se(SXT, SYT, 15.3+i*1.7, 3.7, 2.8, .9, c, .4, .35)
for c in CAND[2:4]: candle(g, *c)

# ═════════ the stairs: twelve steps up, a landing with a round window, twelve steps back, a door that is not ready yet
ST = mat('#8a5432', .4, kind='woodx', scale=8, c2='#633920', bump=.22); RI = mat('#6a3f26', .5, kind='woodx', scale=8, c2='#4c2a18', bump=.2); RUN = fabric('#7d1f38', .9); RUN2 = fabric('#c9a45a', .9); PAN = mat('#5a3423', .42, kind='woodz', scale=9, c2='#43251a', bump=.25); RAIL = mat('#7d4c2f', .35, kind='wood', scale=8, c2='#5e3520', bump=.2)
g = Gp('sstep'); F0, F1 = 173.2, 203.6; B0_, B1_ = 207.2, 235.6; YS, RS = -88., 6.
def step(x0, x1, y, z, up, c, w=8.6):                                     # up = +1: climbing away from the poker room
    a, b = (y-1, y+RS) if up > 0 else (y-RS, y+1); g.box(x0, x1, a, b, z-1.3, z, ST, .35); r = (y, y+.7) if up > 0 else (y-.7, y); g.box(x0, x1, *r, z-4, z-1.2, RI, .1)
    g.box(c-w, c+w, a-.12, b, z-.1, z+.3, RUN, .12); f = (y-1.2, y-1) if up > 0 else (y+1, y+1.2); g.box(c-w, c+w, *f, z-1.4, z+.3, RUN, .08); q = (y-.22, y) if up > 0 else (y, y+.22); g.box(c-w, c+w, *q, z-4, z-1.3, RUN, .06)
    for s in (-1, 1): g.box(c+s*(w-1)-.35, c+s*(w-1)+.35, a-.1, b, z+.28, z+.36, RUN2, .02)
for i in range(12): step(SX0+.1, F1+1.6, YS+i*RS, 4*(i+1), 1, (F0+F1)/2)
for i in range(12): step(F1+2, SX1-.1, YS+12*RS-i*RS, 48+4*(i+1), -1, (B0_+B1_)/2)
DK = mat('#1c100b', .95); g.add([(x, y, z) for x in (SX0, F1+2) for y, z in ((YS-1, -3.4), (YS+72, 44.6))], [(0, 1, 3, 2)], DK, False); g.add([(x, y, z) for x in (F1+1.5, SX1) for y, z in ((YS+73, 46.4), (YS-1.4, 95.7-4.6))], [(0, 2, 3, 1)], DK, False); g.box(SX0, SX1, SY0-6, SY1, -1.9, -.4, DK, 0)
g.box(SX0+.2, SX1-.2, YS+12*RS, SY1-.2, 46.6, 48, ST, .3); g.box(TX, SX1-.2, TY+.2, SY0+1, TZ-1.5, TZ, ST, .3); g.box(SX0, SX1, SY0-9, SY0+1.2, -1.3, .07, RI, .05)
g.box((F0+F1)/2-8.6, (B0_+B1_)/2+8.6, YS+12*RS+5, YS+12*RS+21, 48-.1, 48.3, RUN, .12)
# sloping boards along the walls, the panelled side under the upper flight
def slope(x0, x1, ya, za, yb, zb, h, m): g.add([(x, y, z) for x in (x0, x1) for y, z in ((ya, za), (yb, zb), (yb, zb+h), (ya, za+h))], [(0, 1, 2, 3)[::-1], (4, 5, 6, 7), (0, 4, 7, 3)[::-1], (1, 2, 6, 5)[::-1], (3, 7, 6, 2)[::-1], (0, 1, 5, 4)], m, False)
slope(SX0, F0+.6, YS, 0, YS+72, 48, 9, RI); slope(SX1-1, SX1, YS+72, 48, YS, 96, 9, RI); g.box(SX0, SX1, SY1-1, SY1, 48, 54, RI, .3); g.box(SX0, SX0+1, YS+72, SY1, 48, 54, RI, .3); g.box(SX1-1, SX1, YS+72, SY1, 48, 54, RI, .3)
slope(F1, B0_+.2, YS+72, 44, YS, 92, 5.6, RI)
for i in range(12):                                                     # boards from the floor up to the upper flight
    y = YS+i*6; top = 92-(y+6-YS)/6*4+3
    if 24 <= y-YS < 48: top = max(top, 0)
    g.box(F1+1, F1+2.4, y+.15, y+5.85, 0, max(48.5, top), PAN, .3)
g = Gp('srail')
for i in range(12): z = 48+4*(i+1); y = YS+72-i*6-3; g.cyl(F1+1.7, y, z-1, z+15, .5, BRA, n=12)
P0, P1 = (F1+1.7, YS+72.5, 48+17), (F1+1.7, YS-.5, 96+19.4); g.limb([P0, P1], 1.05, RAIL)
for x, y, z in ((F1+1.7, YS+73.6, 48), (F1+1.7, YS-1.2, 96)): g.box(x-1.5, x+1.5, y-1.5, y+1.5, z-6 if z > 50 else z, z+21, RAIL, .5); g.ball(x, y, z+22.6, 1.9, BRA, 18)
for y in range(-2, 0): pass
g.limb([(TX+.6, SY0+.4, TZ+18), (TX+.6, SY0-.4, TZ+18)], .2, BRA)
g.limb([(SX0+3, YS+2, 4+17), (SX0+3, YS+71, 48+18)], 1, RAIL)
for t in (.08, .5, .92): y, z = YS+2+69*t, 21+45*t; g.tube([(SX0, y, z-3), (SX0+3, y, z-3), (SX0+3, y, z-.6)], .4, BRA)
# pictures going up, a round window, a plant, the lamp, the closed door with paint pots
g = Gp('spics')
for y, z, w, h, c in ((-70, 50, 6.5, 8, '#8fb4c9'), (-50, 63, 6.5, 8, '#d9a86a'), (-30, 76, 6.5, 8, '#c98a9c')): g.box(SX0, SX0+1.4, y-w, y+w, z-h, z+h, mat('#c9a24a', .3, .9), .4); g.box(SX0+1.2, SX0+1.6, y-w+1, y+w-1, z-h+1, z+h-1, mat(c, .8), 0)
g = Gp('swin'); g.torus(RX, SY1-.6, RZ, RR+.6, 1.2, mat('#7d4c2f', .35), 'y', 72); g.torus(RX, SY1+3, RZ, RR, .5, mat('#4a2a1a', .5), 'y', 48); g.tube([(RX-RR, SY1+3, RZ), (RX+RR, SY1+3, RZ)], .5, mat('#4a2a1a', .5)); g.tube([(RX, SY1+3, RZ-RR), (RX, SY1+3, RZ+RR)], .5, mat('#4a2a1a', .5))
N_ = 40; g.add([(RX+RR*cos(i/N_*2*PI), y, RZ+RR*sin(i/N_*2*PI)) for y in (SY1, SY1+7) for i in range(N_)], [(i, (i+1) % N_, N_+(i+1) % N_, N_+i) for i in range(N_)], mat('#5a3423', .6), False)
palm('splant', 224, 1, 56.6, 9.5, 8, 14, [(-400, SX0+16, -400, 400), (SX1-1, 400, -400, 400), (-400, 400, SY1-1, 400), (-400, 400, -400, -13)])
for o in COL.objects:
    if o.get('layer') == 'splant': o.matrix_world = Matrix.Translation((0, 0, 48*U)) @ o.matrix_world if min((o.matrix_world @ Vector(c)).z for c in o.bound_box) < 40*U else o.matrix_world
g = Gp('sdoor'); D0, D1 = TX+4.5, SX1-3.5; DW = mat('#7a4a2b', .45, kind='woodz', scale=8, c2='#5c3419', bump=.3); n = 5
for i in range(n): a = D0+(D1-D0)*i/n; g.box(a+.12, a+(D1-D0)/n-.12, TY+.4, TY+1.8, TZ+.4, TZ+46, DW, .4)
for z in (10, 36): g.box(D0+.8, D1-.8, TY+1.6, TY+2.6, TZ+z-2.6, TZ+z+2.6, mat('#64391f', .45, kind='woodx', scale=8, c2='#4a2813'), .5)
g.ball(D0+2.6, TY+3, TZ+21, 1.2, BRA, 18)
for a, b, c, d in ((D0-2.4, D0, 0, 49), (D1, D1+2.4, 0, 49), (D0-2.4, D1+2.4, 46.4, 49)): g.box(a, b, TY, TY+2.4, TZ+c, TZ+d, RI, .35)
g = Gp('sprops')
for x, y, c in ((TX+5, TY+13, '#7d1f38'), (TX+11.4, TY+9.6, '#e9c15c')): g.lathe(x, y, [(2.6, TZ), (2.9, TZ+5.4), (3.1, TZ+5.6), (2.7, TZ+5.6), (2.5, TZ+4.4), (.2, TZ+4.4)], mat('#b9bdc6', .3, .8), 26); g.lathe(x, y, [(2.5, TZ+4.3), (.1, TZ+4.5)], mat(c, .15), 22); g.torus(x, y, TZ+5.5, 3.05, .3, mat(c, .2), 'z', 30)
g.limb([(TX+5.8, TY+14.4, TZ+4.6), (TX+3, TY+11, TZ+11.5)], .5, WOODZ)
WLX, WLY, WLZ = TX+2.6, TY+9, TZ+33; YE = mat('#e0952c', .5); g.limb([(TX, WLY, WLZ+11.5), (TX+2.8, WLY, WLZ+12.2)], .3, BLK); g.torus(WLX, WLY, WLZ+10.6, 1, .25, BLK, 'x', 16); g.cyl(WLX, WLY, WLZ+3.4, WLZ+9.6, 1.05, YE, n=18); g.tube([(WLX, WLY, WLZ+9.4), (TX+1, WLY+1.4, WLZ+4), (TX+.8, WLY+3, WLZ-14), (TX+1.6, WLY+4.4, TZ+.4), (TX+3, WLY+9, TZ+.3)], .24, BLK)
for k in range(6): a = k*PI/3; g.tube([(WLX+1.1*cos(a), WLY+1.1*sin(a), WLZ+3.6), (WLX+2.3*cos(a), WLY+2.3*sin(a), WLZ+1.4), (WLX+2.3*cos(a), WLY+2.3*sin(a), WLZ-1.8), (WLX+.7*cos(a), WLY+.7*sin(a), WLZ-3.8)], .14, BLK, False, 4)
g.torus(WLX, WLY, WLZ, 2.35, .14, BLK, 'z', 24)
# the lamp over the well: three glass balls on cords, the glass is drawn live
BUL = [(204, -4, 116, 4.6), (196, -14, 104, 3.6), (212, -20, 126, 3.8)]; g = Gp('slamp')
for x, y, z, r in BUL: g.tube([(x, y, z+r), (x, y, SH)], .22, BLK); g.cyl(x, y, z+r*.8, z+r+1.6, 1.3, BRA, n=20)

# ───────── light, in groups that the game switches and tints on its own. Each zone has its own meaning for the six channels of the format
P = lambda x, y, z: (x*U, y*U, z*U)
def strip(x0, y0, x1, y1, z, e, w=1.2, to=(0, 0, 1)):                  # a long thin lamp
    l = light('AREA', P((x0+x1)/2, (y0+y1)/2, z), e, '#ffffff', max(abs(x1-x0), abs(y1-y0))*U if abs(x1-x0) > abs(y1-y0) else w*U, size_y=w*U if abs(x1-x0) > abs(y1-y0) else abs(y1-y0)*U); d = Vector(to); l.rotation_euler = (math.atan2(math.hypot(d.x, d.y), -d.z), 0, math.atan2(d.x, -d.y) if d.x or d.y else 0); return l
def slabl(x, y, z, sx, sy, e, c='#ffffff', to=(0, 0, -1)):
    l = light('AREA', P(x, y, z), e, c, sx*U, size_y=sy*U); d = Vector(to)
    if to == (0, 0, 1): l.rotation_euler = (PI, 0, 0)
    elif to != (0, 0, -1): l.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    return l
def glowbox(x0, x1, y0, y1, z0, z1, e):                                  # a strip that glows by itself; it is only there while its group is baked
    me = bpy.data.meshes.new('glow'); me.from_pydata([(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); m = bpy.data.materials.new('glow'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Emission Color'].default_value = (1, 1, 1, 1); b.inputs['Emission Strength'].default_value = e; me.materials.append(m); o = bpy.data.objects.new('glow', me); COL.objects.link(o); o.matrix_world = WORLD; return o
bc = ((BX0+BX1)/2, (BY0+BY1)/2)
LG = {'base': [slabl(*bc, 88, 170, 66, 15, '#ffd9cb'), slabl(BX0-9, WY, 44, 32, 34, 5.5, '#93a0ff', (1, 0, -.12)), slabl(BX1+5, (DA+DB)/2, 34, 20, 50, 2.6, '#c79bff', (-1, 0, 0)),
               slabl(204, -40, 146, 50, 90, 10, '#ffe0bd'), slabl(190, SY1+10, RZ, 24, 24, 3.2, '#8fb4ff', (0, -1, -.2)), slabl(189, SY0-8, 34, 30, 50, 4.5, '#ffcf9a', (0, 1, 0))],
      'lamp': [light('POINT', P(LX, LY, LZ), 9, '#ffffff', .07), light('SPOT', P(LX, LY, LZ-3), 11, '#ffffff', .08, spot=2.2, target=P(LX, LY-.1, 0))]+[light('POINT', P(x, y, z), 7.5, '#ffffff', r*U*.9) for x, y, z, r in BUL],
      'neon': [glowbox(BX0+1, BX1-1, BY1-1.6, BY1-1, 86, 86.8, 5), glowbox(BX0+1, BX0+1.6, BY0+1, BY1-1, 86, 86.8, 5), glowbox(BX1-1.6, BX1-1, BY0+1, BY1-1, 86, 86.8, 5), glowbox(S1+1, BX1-1, BY0+1, BY0+1.6, 86, 86.8, 5), glowbox(BX0+1, S0-5, BY0+1, BY0+1.6, 86, 86.8, 5),
               glowbox(MX0-1.5, MX1+1.5, Y+.5, Y+1, MZ0-1.7, MZ0-1.1, 6), glowbox(MX0-1.5, MX1+1.5, Y+.5, Y+1, MZ1+1.1, MZ1+1.7, 6), glowbox(MX0-1.7, MX0-1.1, Y+.5, Y+1, MZ0-1.5, MZ1+1.5, 6), glowbox(MX1+1.1, MX1+1.7, Y+.5, Y+1, MZ0-1.5, MZ1+1.5, 6), glowbox(V0+4, V1-4, Y+8.4, Y+9, 3.7, 4.1, 10)]
              +[glowbox(tx+RXT*.72*cos(a)-1.3, tx+RXT*.72*cos(a)+1.3, ty+RYT*.6*sin(a)-1.3, ty+RYT*.6*sin(a)+1.3, .2, .8, 2.4) for a in [k*PI/9 for k in range(18)]]+[slabl((F0+F1)/2, YS+i*RS-.5, 4*(i+1)-1.5, 29, .8, .2) for i in range(12)]+[slabl((B0_+B1_)/2, YS+72-i*RS+.5, 48+4*(i+1)-1.5, 27, .8, .2) for i in range(12)],
      'tree': [light('POINT', P(x, y, z+h+1.6), .55, '#ffffff', .02) for x, y, z, r, h in CAND],
      'fire': [light('POINT', P(x+dx*4, y+dy*4, z+8.6), 2.5, '#ffffff', .06) for x, y, z, dx, dy in SCO]+[light('POINT', P(WLX, WLY, WLZ), 5, '#ffffff', .05)],
      'pend': [light('SPOT', P(-234, Y+19, 88), 20, '#ffffff', .05, spot=1.15, target=P(-234, Y+6, 20)), light('SPOT', P(tx+2, ty-3, 87), 13, '#ffffff', .06, spot=1.05, target=P(tx, ty, 14))]}
GR = list(LG)
S = setup(1280, 720, 40, '#6a5a9a', .05); S.view_settings.exposure = 1.35
obs = [o for o in COL.objects if 'layer' in o]
if MODE == 'preview':
    cam = bpy.data.cameras.new('cam'); cam.sensor_width = 36; cam.clip_start = .01; co = bpy.data.objects.new('cam', cam); COL.objects.link(co); S.camera = co
    tint = {'lamp': '#ffc08a', 'neon': '#ff7f86', 'tree': '#ff9a50', 'fire': '#ffc09a', 'pend': '#ffcdb0'}
    for g_, c in tint.items():
        for l in LG[g_]:
            if l.type == 'LIGHT': l.data.color = lin(c)
            else: l.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (*lin(c), 1)
    for v in sys.argv[3:]:
        if v.startswith('--'): continue
        nm, a = v.split('='); a = [float(t) for t in a.split(',')]; co.location = P(*a[:3]); co.rotation_euler = (Vector(a[3:6])-Vector(a[:3])).to_track_quat('-Z', 'Y').to_euler(); cam.angle = math.radians(a[6]); S.render.film_transparent = False; S.render.filepath = OUT+'/'+nm+'.png'; S.render.resolution_x, S.render.resolution_y = 800, 450; S.cycles.samples = 20; bpy.ops.render.render(write_still=True)
    sys.exit()
# what bake.py needs to know: things that stay separate meshes, longest edge, the grids of light probes, the colour that the walls throw back
ALONE = {'blid', 'blamp', 'sdoor'}; LIM = 6; NAME, FILE, OUTJS = 'BATHFPS', 'bath_fps.py', 'bath-data.js'
ZONES = {'b': {'lo': [BX0+6, BY0+6, 7], 'st': [12, 12.5, 14], 'n': [16, 7, 6]}, 's': {'lo': [SX0+5, TY+6, 8], 'st': [10.8, 12, 15], 'n': [6, 10, 10]}}
BOUNCE = {'b': '#71303f', 's': '#1d4d44', 'bfloor': '#8a5560', 'bceil': '#4b1b2b', 'sceil': '#2b2230'}
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bake.py')).read(), 'bake.py', 'exec'))
