# Poly Haven glTF -> our style: fewer triangles, no textures, each face gets one of a few palette groups
import bpy, bmesh, sys, json, base64, os
import numpy as np
from mathutils import Vector
TRIS = {'mid_century_lounge_chair':7000,'Ottoman_01':2500,'throw_pillows_01':4000,'potted_plant_04':5000,'boombox':7000,'cassette_player':3500,'Ukulele_01':3500,'tea_set_01':6000}
K = {'mid_century_lounge_chair':3,'Ottoman_01':2,'throw_pillows_01':3,'potted_plant_04':4,'boombox':4,'cassette_player':4,'Ukulele_01':3,'tea_set_01':2}
out = {}
for name, target in TRIS.items():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=f'/tmp/ph/dl/{name}/{name}.gltf')
    P=[];N=[];C=[];F=[]
    obs=[o for o in bpy.context.scene.objects if o.type=='MESH']
    total=sum(len(p.vertices)-2 for o in obs for p in o.data.polygons)
    ratio=min(1,target/total)
    for o in obs:
        if ratio<1:
            m=o.modifiers.new('d','DECIMATE'); m.ratio=ratio
        me=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        me.calc_loop_triangles()
        imgs=[]
        for mt in o.data.materials:
            img=None
            if mt and mt.use_nodes:
                b=next((n for n in mt.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
                if b and b.inputs['Base Color'].is_linked:
                    stack=[b.inputs['Base Color'].links[0].from_node]
                    while stack:
                        n=stack.pop()
                        if n.type=='TEX_IMAGE' and n.image: img=n.image; break
                        stack += [l.from_node for i in n.inputs for l in i.links]
            if img is not None:
                w,h=img.size; a=np.empty(w*h*4,'f'); img.pixels.foreach_get(a); imgs.append(a.reshape(h,w,4)[...,:3])
            else: imgs.append(None)
        uv=me.uv_layers.active.data
        part={}
        if name=='mid_century_lounge_chair':          # its parts are separate pieces: cushions, wooden shell, metal foot
            key=lambda i: tuple(round(v,4) for v in me.vertices[i].co); par={}
            def find(a):
                while par.setdefault(a,a)!=a: par[a]=par[par[a]]; a=par[a]
                return a
            for t in me.loop_triangles:
                a,b,c=(find(key(i)) for i in t.vertices); par[b]=a; par[find(c)]=a
            box={}
            for t in me.loop_triangles:
                for i in t.vertices: box.setdefault(find(key(i)),[]).append(me.vertices[i].co)
            for r,v in box.items():
                v=np.array(v); lo,hi=v.min(0),v.max(0)
                part[r]=2 if hi[2]<.32 else 1 if (hi[1]>.64 and hi[2]>1.1) or (lo[2]<.27 and hi[2]>.6) else 0
            print('parts',[(int(part[r]),len(v)//3) for r,v in box.items()])
        M=o.matrix_world; R=M.to_3x3().inverted().transposed()
        cn=me.corner_normals
        for t in me.loop_triangles:
            a=imgs[t.material_index] if t.material_index<len(imgs) else None
            u=[uv[i].uv for i in t.loops]
            if a is None: col=np.array([.5,.5,.5])
            else:
                s=[]
                for wt in ((1/3,1/3,1/3),(.6,.2,.2),(.2,.6,.2),(.2,.2,.6)):
                    x=sum(u[i].x*wt[i] for i in range(3))%1; y=sum(u[i].y*wt[i] for i in range(3))%1
                    s.append(a[min(a.shape[0]-1,int(y*a.shape[0])),min(a.shape[1]-1,int(x*a.shape[1]))])
                col=np.median(s,0)
            C.append(col)
            if part: F.append(part[find(key(t.vertices[0]))])
            for i,li in enumerate(t.loops):
                P.append(M@me.vertices[t.vertices[i]].co); n=(R@Vector(cn[li].vector)).normalized(); N.append(n)
    P=np.array(P); N=np.array(N); C=np.array(C)
    k=K[name]; lum=C@[.3,.6,.1]; cen=np.array([C[np.argsort(lum)[int((i+.5)/k*len(C))]] for i in range(k)])
    for _ in range(40):
        g=((C[:,None]-cen[None])**2).sum(2).argmin(1)
        for i in range(k):
            if (g==i).any(): cen[i]=C[g==i].mean(0)
    order=np.argsort(cen@[.3,.6,.1]); rank=np.argsort(order); g=rank[g]; cen=cen[order]     # groups go dark -> light
    if F: g=np.array(F)
    lo=P.min(0); hi=P.max(0); P-= [(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]]; size=hi-lo
    sc=size.max()
    rec=np.concatenate([np.round(P/sc*32000).astype(int), np.round(N*127).astype(int), np.repeat(g,3)[:,None]],1)
    u,inv=np.unique(rec,axis=0,return_inverse=True)
    assert len(u)<65536,(name,len(u))
    b=lambda a:base64.b64encode(a.tobytes()).decode()
    out[name]={'s':[round(float(v),4) for v in size],'k':float(sc),'p':b(u[:,:3].astype('<i2')),'n':b(u[:,3:6].astype('i1')),'g':b(u[:,6].astype('u1')),'i':b(inv.ravel().astype('<u2'))}
    print(name,total,'->',len(C),'tris','size',np.round(size,2),'groups',[(int((g==i).sum()), '#%02x%02x%02x'%tuple((np.clip(cen[i],0,1)*255).astype(int))) for i in range(k)])
js='/* models from polyhaven.com (CC0), made lighter and recoloured for the game by tools/models.py */\nexport default '+json.dumps(out,separators=(',',':'))+';\n'
open('/tmp/ph/models-data.js','w').write(js); print(len(js)/1e6,'MB')
