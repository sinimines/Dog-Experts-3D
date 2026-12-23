# the kitchen: tea, dinner cooked by Anastasiia, the dark with Dasha, everybody goes home; every part is measured
from base import *
import random, time
JS=r"""
window.REC={};window.TAGN={};
window.SNAP=(tag)=>{ TAGN[tag]=(TAGN[tag]||0)+1; const R=PROBE.roomList().filter(r=>!r.hose), C=Object.entries(DX.P).filter(([k,p])=>p&&p.root&&p.root.visible&&p.root.parent&&(p.root.position.x<-90||p.root.position.y<-240||k==='April'));
 const add=(who,a,b,d,at,p)=>{const k=[tag,who,a,b].join('|'),e=REC[k]||(REC[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at;e.st=(p.pose||p.state)+'/'+(p.legs??'')+(p.gl?' сідає':'')+(p.speed>1?' іде':'');e.pos=p.root.position.toArray().map(v=>+v.toFixed(1))}};
 for(const [k,p] of C){ for(const [a,b,d,at] of PROBE.room(p,R))add(k,a,b,d,at,p); if(!p.S)for(const [a,b,d,at] of PROBE.self(p))add(k,a,b,d,at,p); }
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [k,p]=C[i],[l,q]=C[j];if(Math.hypot(p.root.position.x-q.root.position.x,p.root.position.y-q.root.position.y)>34)continue;for(const [a,b,d,at] of PROBE.pair(p,q))add(k,a,'('+l+') '+b,d,at,p)}
};"""
b,pg=open_(); g=pg.evaluate; g(JS); g("ST(8);DX.me.x=60;DX.me.y=-230")
def series(tag,sec,step=.25):
    t=time.time(); g("([tag,n,st])=>{for(let i=0;i<n;i++){ST(st);SNAP(tag)}}",[tag,int(sec/step),step]); print(tag,round(time.time()-t,1),end='; ',flush=True)
names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res and n not in('April','Anastasiia')]; random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 4).shuffle(O)
for n in O[:4]: g(f"DX.guests.invite('{n}','tea',true)")
for n in O[4:9]: g(f"DX.guests.invite('{n}','home',true)")
series('прихід',34); print(g("WHERE()")); series('чай',14,.5); g("HIT('Борщ','f')")
for i in range(60):
    series('готує' if g("DX.kitchen.meal.s") in('idle','cook') else 'несе',1)
    if g("DX.kitchen.meal.s")=='served': break
series('ідуть обідати',22); print(g("WHERE()")); series('їдять',22,.5); series('розходяться',30); print(g("DX.kitchen.meal.s"),g("WHERE()"))
g("HIT('Еко-флоп')"); series('темрява',70,.35); print(g("[DX.blackout.s,DX.blackout.ph].join()"))
g("DX.blackout.s==='eco'&&DX.blackout.back()"); g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); series('ідуть додому',45); print('лишились:',g("WHERE()"))
r=g("REC"); q=collections.defaultdict(lambda:[0,0,set(),None])
for k,e in r.items():
    if e['d']<.8: continue
    t,w,a,c=k.split('|'); x=q[(t,a,c)]; x[0]+=e['n']; x[2].add(w)
    if e['d']>x[1]: x[1]=e['d']; x[3]=(e['at'],e['st'],e['pos'])
print('кадрів із перетином від 0.8:',sum(x[0] for x in q.values()),pg.errs[:4])
for k,x in sorted(q.items(),key=lambda x:-x[1][0]*x[1][1])[:40]: print(x[1],x[0],*k,sorted(x[2])[:4],*x[3])
b.close()
