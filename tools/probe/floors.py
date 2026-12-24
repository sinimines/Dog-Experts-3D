# the lift, the library with the coworking, the gym: ten guests and the residents ride up and down, sit, work and train; every part is measured. python3 floors.py [seed]
from base import *
import random, time
JS=r"""
window.REC={};window.TAGN={};
window.SNAP=(tag)=>{ TAGN[tag]=(TAGN[tag]||0)+1; const R=PROBE.roomList().filter(r=>!r.hose), C=Object.entries(DX.P).filter(([k,p])=>p&&p.root&&p.root.visible&&p.root.parent&&!p.S&&(p.root.position.y>400||p.root.position.x>132));
 const add=(who,a,b,d,at,p)=>{const k=[tag,who,a,b].join('|'),e=REC[k]||(REC[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at;e.st=(p.pose||p.state)+'/'+(p.legs??'')+(p.gl?' сідає':'')+(p.speed>1?' іде':'');e.pos=p.root.position.toArray().map(v=>+v.toFixed(1))}};
 for(const [k,p] of C){ for(const [a,b,d,at] of PROBE.room(p,R))add(k,a,b,d,at,p); for(const [a,b,d,at] of PROBE.self(p))add(k,a,b,d,at,p); }
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [k,p]=C[i],[l,q]=C[j];if(Math.hypot(p.root.position.x-q.root.position.x,p.root.position.y-q.root.position.y)>34)continue;for(const [a,b,d,at] of PROBE.pair(p,q))add(k,a,'('+l+') '+b,d,at,p)}
};
window.ALL=()=>Object.values(DX.guests.A).every(a=>a.mode==='there'&&!a.p.gl);"""
b,pg=open_(); g=pg.evaluate; g(JS); g("DX.floors.list.forEach(z=>z.g.visible=true);ST(8);DX.me.x=60;DX.me.y=-230")
def series(tag,sec,step=.25,until=None):
    t=time.time(); n=0
    while n<sec/step:
        # the groups of the other floors are hidden while the player is at home: show them for the measurement
        g("([tag,st])=>{for(let i=0;i<8;i++){ST(st);const v=DX.floors.list.map(z=>z.g.visible);DX.floors.list.forEach(z=>z.g.visible=true);SNAP(tag);DX.floors.list.forEach((z,i)=>z.g.visible=v[i])}}",[tag,step]); n+=8
        if until and g(until): break
    print(tag,round(n*step),'с гри,',round(time.time()-t),'с',flush=True)
names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res]; random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 4).shuffle(O)
inv=lambda L,d:[g(f"DX.guests.invite('{n}','{d}',true)") for n in L]
inv(O[:5],'work'); inv(O[5:10],'gym'); series('їдуть',200,.3,'ALL()'); inv(('Ashlyn','Ave'),'work'); inv(('Daimon',),'gym'); series('ще троє',90,.3,'ALL()'); print(g("WHERE()"))
series('працюють і тренуються',22,.35)
inv(O[5:9],'work'); inv(O[:4],'gym'); series('міняються',200,.3,'ALL()'); print(g("WHERE()")); series('на нових місцях',16,.35)
g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); series('ідуть додому',220,.3,"!Object.keys(DX.guests.A).length"); print('лишились:',g("WHERE()"))
r=g("REC"); q=collections.defaultdict(lambda:[0,0,set(),None]); tot=sum(g("TAGN").values())
for k,e in r.items():
    if e['d']<.8: continue
    t,w,a,c=k.split('|'); x=q[(t,a,c)]; x[0]+=e['n']; x[2].add(w)
    if e['d']>x[1]: x[1]=e['d']; x[3]=(e['at'],e['st'],e['pos'])
print('вимірів:',tot,'перетинів від 0.8:',sum(x[0] for x in q.values()),pg.errs[:4])
for k,x in sorted(q.items(),key=lambda x:-x[1][0]*x[1][1])[:45]: print(x[1],x[0],*k,sorted(x[2])[:4],*x[3])
b.close()
