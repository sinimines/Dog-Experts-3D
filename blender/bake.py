"""The light of a new room, shared by scripts like bath_fps.py (they run this file after building their things).
Needs from them: CH (flat surfaces that get a light map), obs, LG (lamps in six groups), ZONES, OUT, NAME, FILE.
Same file format as room_fps.py, plus: the normals of bevelled boxes are kept, everything that never moves is one mesh per zone."""
import numpy as np, zlib, base64, time, bmesh, cv2
from mathutils.bvhtree import BVHTree
dg = bpy.context.evaluated_depsgraph_get(); keys = {m: k for k, m in MATS.items()}; pal = []; pidx = {}
def pid(m):
    if m not in pidx: pidx[m] = len(pal); pal.append(keys[m])
    return pidx[m]
CN = list(CH); nodes = {}
for o in obs: n = o['layer']; nodes.setdefault(n if n.endswith('shell') or n in ALONE else n[0]+'static', []).append(o)
built = {}
for n, L in nodes.items():
    bm = bmesh.new(); lay = bm.faces.layers.int.new('mi'); lch = bm.faces.layers.int.new('ch'); ln = bm.loops.layers.float_vector.new('nr')
    for o in L:
        e = o.evaluated_get(dg); me = e.to_mesh(); mp = [pid(m) for m in o.data.materials]; t = bmesh.new(); t.from_mesh(me); M = Matrix.Scale(1/U, 4) @ o.matrix_world; R3 = M.to_3x3().inverted().transposed(); q = t.loops.layers.float_vector.new('nr'); CNR = me.corner_normals
        k = 0
        for f in t.faces:
            for l in f.loops: l[q] = (R3 @ CNR[k].vector).normalized(); k += 1
        t.transform(M); tm = bpy.data.meshes.new('t'); f0 = len(bm.faces); t.to_mesh(tm); t.free(); bm.from_mesh(tm); bpy.data.meshes.remove(tm); bm.faces.ensure_lookup_table(); c = CN.index(o['ch']) if 'ch' in o else -1
        for f in bm.faces[f0:]: f[lay] = mp[min(f.material_index, len(mp)-1)]; f[lch] = c; f.material_index = 0
        e.to_mesh_clear()
    bmesh.ops.triangulate(bm, faces=bm.faces)
    if not n.endswith('shell'):                                  # light is kept per vertex: long edges need points in between
        for _ in range(5):
            ed = [e for e in bm.edges if e.calc_length() > LIM]
            if not ed: break
            bmesh.ops.subdivide_edges(bm, edges=ed, cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    me = bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(n, me); ob.matrix_world = WORLD; built[n] = ob
print({n: len(o.data.vertices) for n, o in built.items()}, 'total', sum(len(o.data.vertices) for o in built.values()), 'palette', len(pal), flush=True)
for o in obs: bpy.data.objects.remove(o)
bm_ = []                                                         # plain matte copies: only the bounced colour matters for the light
for k in pal:
    m = bpy.data.materials.new('b'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c1, c2 = lin(k[0]), lin(k[7] or k[0]); b.inputs['Base Color'].default_value = (*[min(.8, (x+y)/2) for x, y in zip(c1, c2)], 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; bm_.append(m)
for n, ob in built.items():
    COL.objects.link(ob); me = ob.data
    for m in bm_: me.materials.append(m)
    mi = np.empty(len(me.polygons), int); me.attributes['mi'].data.foreach_get('value', mi); ob['n'] = n; me.polygons.foreach_set('material_index', mi)
# the light map: one clean rectangle per surface, packed in rows
AT = {}; x = y = 5; row = 0; AW = 640
for w in sorted(CN, key=lambda c: -CH[c][4]):
    L, T = CH[w][3:5]
    if x+L+5 > AW: x = 5; y += row+5; row = 0
    AT[w] = (x, y); x += L+5; row = max(row, T)
AH = int(y+row+5); PXL = .8 if FAST else 2.6; IW, IH = int(AW*PXL), int(AH*PXL); pv, pf, puv, pm = [], [], [], []
for w in CN:
    for poly in CH[w][5]:
        P_ = [at_(w, a, b, .06 if w.endswith('floor') else .02) for a, b in poly]; uv = [((AT[w][0]+a)/AW, (AT[w][1]+b)/AH) for a, b in poly]
        if (Vector(P_[1])-Vector(P_[0])).cross(Vector(P_[2])-Vector(P_[0])).dot(Vector(inward(w))) < 0: P_, uv = P_[::-1], uv[::-1]
        k = len(pv); pv += P_; pf.append(tuple(range(k, k+len(P_)))); puv += uv; pm.append(CN.index(w))
me = bpy.data.meshes.new('proxy'); me.from_pydata(pv, [], pf); uv = me.uv_layers.new(); uv.data.foreach_set('uv', np.array(puv, 'f').ravel()); me.update(); px = bpy.data.objects.new('proxy', me); px.matrix_world = WORLD; COL.objects.link(px)
im = bpy.data.images.new('lm', IW, IH, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
for w in CN:
    m = bpy.data.materials.new('p'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin(BOUNCE.get(w, BOUNCE[w[0]])), 1); b.inputs['Specular IOR Level'].default_value = 0; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t; me.materials.append(m)
me.polygons.foreach_set('material_index', pm)
S.cycles.bake_type = 'DIFFUSE'; S.render.bake.use_pass_color = False; S.render.bake.use_pass_direct = True; S.render.bake.use_pass_indirect = True; S.render.bake.margin = 6; S.cycles.use_denoising = False; S.cycles.max_bounces = 5; S.cycles.diffuse_bounces = 4
def sel(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
# light probes: little octahedra on a grid, one vertex per axis direction
PR = {}
for z_, g_ in ZONES.items():
    pvv, pff = [], []
    for kz in range(g_['n'][2]):
        for ky in range(g_['n'][1]):
            for kx in range(g_['n'][0]):
                c = [g_['lo'][t]+g_['st'][t]*k for t, k in enumerate((kx, ky, kz))]; n = len(pvv)
                for ax in range(3):
                    for sg in (1, -1): pvv.append(tuple(c[t]+(.25*sg if t == ax else 0) for t in range(3)))
                for X in (0, 1):
                    for Y_ in (2, 3):
                        for Z in (4, 5): f = (n+X, n+Y_, n+Z); pff.append(f if (X+Y_+Z) % 2 == 0 else f[::-1])
    me = bpy.data.meshes.new('probes'); me.from_pydata(pvv, [], pff); me.polygons.foreach_set('use_smooth', [True]*len(pff)); me.materials.append(bm_[0]); o = bpy.data.objects.new('probes'+z_, me); o.matrix_world = WORLD; COL.objects.link(o); o.hide_render = True; PR[z_] = o
def bake_verts(o, smp):
    S.cycles.samples = smp; me = o.data; at = me.color_attributes.get('L') or me.color_attributes.new('L', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = at; sel(o); bpy.ops.object.bake(type='DIFFUSE')
    c = np.empty(len(me.loops)*4, 'f'); me.color_attributes['L'].data.foreach_get('color', c); c = np.minimum(np.nan_to_num(c.reshape(-1, 4)[:, :3]), 8); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
    acc = np.zeros((len(me.vertices), 3)); cnt = np.zeros(len(me.vertices)); np.add.at(acc, vi, c); np.add.at(cnt, vi, 1); return acc/np.maximum(cnt, 1)[:, None]
LM, VL, PV = {}, {n: {} for n in built}, {}
for grp in GR:
    CK = OUT+'/raw-'+grp+'.npz'                                  # every light group is kept on disk, so an interrupted bake goes on where it stopped
    if os.path.exists(CK):
        ck = np.load(CK)
        if all('v_'+n in ck.files and len(ck['v_'+n]) == len(o.data.vertices) for n, o in built.items() if not n.endswith('shell')) and ck['map'].shape[:2] == (IH, IW):
            LM[grp] = ck['map']; PV[grp] = {z_: ck['probes'+z_] for z_ in ZONES}
            for n in built:
                if not n.endswith('shell'): VL[n][grp] = ck['v_'+n]
            print(grp, 'from disk', flush=True); continue
    for k, L in LG.items():
        for l in L: l.hide_render = k != grp
    S.world.node_tree.nodes['Background'].inputs[1].default_value = .05 if grp == 'base' else 0
    t0 = time.time(); S.cycles.samples = 24 if FAST else (128 if grp == 'base' else 96); S.render.bake.target = 'IMAGE_TEXTURES'
    for n, o in built.items(): o.hide_render = n.endswith('shell')
    sel(px); bpy.ops.object.bake(type='DIFFUSE'); a = np.empty(IW*IH*4, 'f'); im.pixels.foreach_get(a); LM[grp] = a.reshape(IH, IW, 4)[..., :3].copy(); print(grp, 'map', round(time.time()-t0), flush=True)
    S.render.bake.target = 'VERTEX_COLORS'; VS = 12 if FAST else (80 if grp == 'base' else 56); PV[grp] = {}
    for z_, o in PR.items(): o.hide_render = False; PV[grp][z_] = bake_verts(o, VS*2); o.hide_render = True
    for n, o in built.items():
        if not n.endswith('shell'): VL[n][grp] = bake_verts(o, VS)
    np.savez(CK, map=LM[grp], **{'probes'+z_: PV[grp][z_] for z_ in ZONES}, **{'v_'+n: VL[n][grp].astype('f4') for n in built if not n.endswith('shell')}); print(grp, 'verts', round(time.time()-t0), flush=True)
# points that are buried in other things borrow their light from their neighbours, then a little smoothing
_V, _F = [], []
for n, o in built.items(): b_ = len(_V); _V += [v.co.copy() for v in o.data.vertices]; _F += [tuple(b_+k for k in p.vertices) for p in o.data.polygons]
BV = BVHTree.FromPolygons(_V, _F)
def clean(n, o):
    me = o.data; nv = len(me.vertices); bad = np.zeros(nv, bool); nn = np.empty(nv*3, 'f'); me.vertex_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3); ed = np.empty(len(me.edges)*2, int); me.edges.foreach_get('vertices', ed); ed = ed.reshape(-1, 2)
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
print('buried points', {n: clean(n, o) for n, o in built.items() if not n.endswith('shell')}, flush=True)
EXP = 2**1.35; ENC = lambda a: np.clip(np.sqrt(np.clip(a*EXP, 0, 4)/4)*255+.5, 0, 255).astype('u1')      # gamma 2, range 0…4
blob = bytearray(); meta = []
for n, o in built.items():
    me = o.data; V = np.empty(len(me.vertices)*3, 'f'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); N = np.empty(len(me.loops)*3, 'f'); me.attributes['nr'].data.foreach_get('vector', N); N = N.reshape(-1, 3); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-6)[:, None]
    mi = np.empty(len(me.polygons), int); me.polygons.foreach_get('material_index', mi); lm = np.repeat(mi, 3); pos = V[vi]; nq = np.clip(np.round(N*127), -127, 127).astype('i1')
    if n.endswith('shell'):
        ch = np.empty(len(me.polygons), int); me.attributes['ch'].data.foreach_get('value', ch); ch = np.repeat(ch, 3); uv = np.zeros((len(vi), 2))
        for i, w in enumerate(CN):
            m = ch == i
            if not m.any(): continue
            q, u, v = (np.array(t) for t in CH[w][:3]); L, T = CH[w][3:5]; a = np.clip((pos[m]-q)@u, .4, L-.4); z = np.clip((pos[m]-q)@v, .4, T-.4); uv[m] = np.stack([(AT[w][0]+a)/AW, (AT[w][1]+z)/AH], 1)
        ex = np.concatenate([np.round(uv*65535).astype('u2').view('u1').reshape(len(vi), 4), np.zeros((len(vi), 4), 'u1')], 1)
    else: ex = np.concatenate([ENC(VL[n]['base']), ENC(np.stack([VL[n][k].mean(1) for k in ('pend', 'lamp', 'neon', 'tree', 'fire')], 1))], 1)[vi]
    lo, hi = V.min(0), V.max(0); sc = np.maximum(hi-lo, 1e-6); pq = np.round((pos-lo)/sc*65535).astype('u2')
    rec = np.concatenate([pq.view('u1').reshape(len(vi), 6), nq.view('u1'), lm.astype('u2').view('u1').reshape(-1, 2), ex], 1); u, inv = np.unique(rec, axis=0, return_inverse=True); inv = inv.ravel()
    first = np.full(len(u), len(inv)); np.minimum.at(first, inv, np.arange(len(inv))); order = np.argsort(first); rank = np.empty(len(u), int); rank[order] = np.arange(len(u)); u = u[order]; ix = rank[inv].astype('u4')
    meta.append({'n': n, 'v': len(u), 'i': len(ix), 'lo': [round(float(x), 4) for x in lo], 'sc': [round(float(x), 4) for x in sc]}); blob += u.T.tobytes(); dx_ = np.diff(ix.astype('i8'), prepend=0); blob += dx_.astype('i4').view('u1').reshape(-1, 4).T.tobytes()
def denoise(a):                                                  # Intel Open Image Denoise (pip install oidn tbb); a plain filter if it is missing
    try: import oidn
    except Exception as e: print('no oidn', e); a = cv2.bilateralFilter(a, 7, .035, 2.2); return cv2.bilateralFilter(a, 7, .025, 2.2)
    out = np.zeros_like(a, 'f'); T_, O_ = 512, 32; HH, WW = a.shape[:2]; bad = 0
    for y in range(0, HH, T_):
        for x in range(0, WW, T_):
            y0, x0, y1, x1 = max(0, y-O_), max(0, x-O_), min(HH, y+T_+O_), min(WW, x+T_+O_); src = np.ascontiguousarray(a[y0:y1, x0:x1], 'f').copy(); good = None
            for _ in range(4):                                   # now and then a tile comes back black: look at every one and try again
                res = np.zeros_like(src); d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RT')
                oidn.SetSharedFilterImage(f, 'color', src, oidn.FORMAT_FLOAT3, src.shape[1], src.shape[0]); oidn.SetSharedFilterImage(f, 'output', res, oidn.FORMAT_FLOAT3, src.shape[1], src.shape[0]); oidn.CommitFilter(f); oidn.ExecuteFilter(f); oidn.ReleaseFilter(f); oidn.ReleaseDevice(d)
                sm = lambda q: cv2.resize(q, (16, 16), interpolation=cv2.INTER_AREA)
                if np.isfinite(res).all() and np.abs(sm(res)-sm(src)).max() < .03+.25*float(src.max()): good = res; break
            if good is None: bad += 1; good = cv2.bilateralFilter(src, 7, .035, 2.2)
            h_, w_ = min(T_, HH-y), min(T_, WW-x); out[y:y+h_, x:x+w_] = good[y-y0:y-y0+h_, x-x0:x-x0+w_]
    print('denoised', out.mean(), a.mean(), 'tiles done the plain way:', bad); return out
def enc(a, name): a = np.nan_to_num(a).astype('f'); a = denoise(np.sqrt(np.clip(a*EXP, 0, 4)/4).astype('f')); r = np.random.default_rng(1); a = np.clip(a*255+r.random(a.shape), 0, 255).astype('u1'); cv2.imwrite(OUT+'/'+name+'.webp', a[::-1, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 94]); return 'data:image/webp;base64,'+base64.b64encode(open(OUT+'/'+name+'.webp', 'rb').read()).decode()
lms = [enc(LM['base'], 'lm0'), enc(np.stack([LM[k].mean(2) for k in ('lamp', 'neon', 'tree')], 2), 'lm1'), enc(np.stack([LM['fire'].mean(2), LM['pend'].mean(2), LM['pend'].mean(2)*0], 2), 'lm2')]
pb = {z_: np.concatenate([ENC(PV['base'][z_]), ENC(np.stack([PV[k][z_].mean(1) for k in ('pend', 'lamp', 'neon', 'tree', 'fire')], 1))], 1) for z_ in ZONES}
js = '/* written by blender/'+FILE+': geometry and baked light */\nwindow.'+NAME+'='+json.dumps({'pal': [[k[0], k[7] or k[0], k[1], k[2], k[3], k[4], k[5], k[6], k[9]] for k in pal], 'nodes': meta, 'lm0': lms[0], 'lm1': lms[1], 'lm2': lms[2], 'probes': {z_: {**g_, 'd': base64.b64encode(zlib.compress(pb[z_].T.tobytes(), 9)).decode()} for z_, g_ in ZONES.items()}, 'bin': base64.b64encode(zlib.compress(bytes(blob), 9)).decode()}, separators=(',', ':'))+';\n'
open(OUT+'/'+OUTJS, 'w').write(js); print('verts', sum(m['v'] for m in meta), 'tris', sum(m['i'] for m in meta)//3, 'MB', len(js)/1e6)
