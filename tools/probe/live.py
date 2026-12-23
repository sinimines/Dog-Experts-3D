# the whole game: residents, animals, guests on every seat. Each quarter of a second every part is measured
from base import *
import random, time
JS=r"""
window.REC={};window.TAGN={};
window.SNAP=(tag)=>{ TAGN[tag]=(TAGN[tag]||0)+1; const R=PROBE.roomList(), C=Object.entries(DX.P).filter(([k,p])=>p&&p.root&&p.root.visible&&p.root.parent&&!p.away0);
 const add=(who,a,b,d,at,p)=>{const k=[tag,who,a,b].join('|'),e=REC[k]||(REC[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at;e.st=(p.pose||p.state)+'/'+(p.legs??'')+(p.gl?' сідає':'')+(p.speed>1?' іде':'')+(p.waveT>0?' махає':'');e.pos=p.root.position.toArray().map(v=>+v.toFixed(1));e.yaw=+p.yaw.toFixed(2)}};
 const H=new Set(Object.values(DX.hookah.hose).map(h=>h.mesh)); const RR=R.filter(r=>!r.hose);
 for(const [k,p] of C){ for(const [a,b,d,at] of PROBE.room(p,RR))add(k,a,b,d,at,p); if(!p.S)for(const [a,b,d,at] of PROBE.self(p))add(k,a,b,d,at,p); }
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [k,p]=C[i],[l,q]=C[j];if(Math.hypot(p.root.position.x-q.root.position.x,p.root.position.y-q.root.position.y)>34)continue;for(const [a,b,d,at] of PROBE.pair(p,q))add(k,a,l+':'+b,d,at,p)}
};
window.ACT=(name,key)=>{const h=DX.hits.find(h=>h.name===name&&(!h.when||h.when()));if(!h)return 'none';const a=typeof h[key]==='function'?h[key]():h[key];(Array.isArray(a[0])?a[0]:a)[1]();return 'ok'};
"""
b,pg=open_(); g=pg.evaluate; g(JS)
def series(tag,sec,step=.25):
    t=time.time(); g("([tag,n,st])=>{for(let i=0;i<n;i++){ST(st);SNAP(tag)}}",[tag,int(sec/step),step]); print(tag,round(time.time()-t,1),end='; ',flush=True)
g("ST(10);DX.me.x=-110;DX.me.y=-265")
which=sys.argv[1] if len(sys.argv)>1 else 'all'
if which in('all','home'):
    series('дім',50,.3)
    for n in ('Ashlyn','Teresa','Ave','Lisa','Daimon'):
        g(f"DX.P['{n}'].wave(3)"); g(f"DX.P['{n}'].eng=1e9"); 
    # everyone waves and looks at the player from both sides
    for x,y in ((0,-215),(60,-60),(-110,-120),(110,-215)):
        g(f"DX.me.x={x};DX.me.y={y};for(const n of ['Ashlyn','Teresa','Ave','Lisa','Daimon'])DX.P[n].wave(3)"); g("ST(1)"); series('махають',2.4)
    g("for(const n of ['Ashlyn','Teresa','Ave','Lisa','Daimon'])DX.P[n].eng=0;DX.me.x=-110;DX.me.y=-265;ST(3)")
    g("DX.P.Daimon.om=DX.T?0:0;DX.P.Ashlyn.drinkT=1e9"); series('ом і кава',5); g("DX.P.Daimon.om=0;DX.P.Ashlyn.drinkT=0")
    g("DX.P.Ashlyn.spin=1.4"); series('крутиться',2,.1)
    print(g("ACT('Ролики','e')")); series('ролики',40,.25)
if which in('all','guests'):
    names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res]; random.Random(4).shuffle(O)
    who=lambda: g("Object.values(DX.guests.A).map(a=>a.n+':'+a.dest+a.slot+':'+a.mode).join(' ')")
    for n in O[:10]: g(f"DX.guests.invite('{n}','home',true)")
    series('гості йдуть',40,.3); print(who()); series('гості на місцях',12,.5)
    g("for(const n in DX.P)if(DX.P[n].wave)DX.P[n].wave(9)"); g("ST(.6)"); series('гості махають',3,.5)
    for n in O[:5]: g(f"DX.guests.invite('{n}','poker',true)")
    for n in O[5:10]: g(f"DX.guests.invite('{n}','hookah',true)")
    series('пересідають',40,.3); print(who()); series('покер і кальян',12,.5)
    g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); series('гості виходять',45,.3); print('лишились:',who())
    for n in res: g(f"DX.guests.invite('{n}','hookah',true)")
    g("ST(25)"); series('наші на кальяні',12,.5)
    for n in res: g(f"DX.guests.invite('{n}','poker',true)")
    g("ST(35)"); print(who()); series('наші за покером',4,.5); g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); series('наші додому',45,.3); print('лишились:',who())
r=g("REC"); json.dump([r,g("TAGN")],open(f'live_{which}.json','w')); print(pg.errs[:4]); b.close()
import live_report
