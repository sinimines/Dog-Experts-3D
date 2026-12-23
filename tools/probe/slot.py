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
g("ST(3);DX.me.x=-110;DX.me.y=-265")

W="Object.values(DX.guests.A).map(a=>a.n+':'+a.dest+a.slot+':'+a.mode).join(' ')"
g("DX.guests.invite('Dean','home',true);DX.guests.invite('Dana','home',true);DX.guests.invite('Fred','home',true);DX.guests.invite('Rose','home',true)")
series('приходять',26,.3); print(g(W)); series('Dean грає',30,.25); print('виграшів',g("DX.slot.wins"))
g("DX.me.x=-88;DX.me.y=-243;DX.me.yaw=2.36"); series('гравчиня підходить',6,.2); print('Dean',g("DX.guests.A.Dean.p.root.position.toArray().map(v=>v|0)"),'clear',g("DX.guests.A.Dean.clear"))
g("DX.slot.force=[3,3,3];DX.slot.ask()"); series('спін',5,.1); print(g("DX.slot.wins+' done '+DX.slot.done+' '+"+W)); series('джекпот',14,.25); print(g(W)); series('розходяться',22,.3); print(g(W))
g("DX.me.x=60;DX.me.y=-230"); series('Dean знову грає',14,.25); print(g("DX.guests.A.Dean.p.root.position.toArray().map(v=>v|0)"))
print(g("ACT('Ролики','e')")); series('ролики поруч',26,.25)
g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); series('додому',30,.3); print('лишились:',g(W))
r=g("REC"); json.dump([r,g("TAGN")],open('live_slot.json','w')); print(pg.errs[:4]); b.close()
