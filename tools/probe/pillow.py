# the cushion: the puppy runs to the kitchen with it, Olya after him; quiet, with a full kitchen, with guests on the move
from base import *
import random, time
JS=r"""
window.REC={};window.TAGN={};
window.SNAP=(tag)=>{ TAGN[tag]=(TAGN[tag]||0)+1; const R=PROBE.roomList().filter(r=>!r.hose), C=Object.entries(DX.P).filter(([k,p])=>p&&p.root&&p.root.visible&&p.root.parent&&!p.away0&&Math.min(...['Teresa','pup'].map(n=>Math.hypot(DX.P[n].root.position.x-p.root.position.x,DX.P[n].root.position.y-p.root.position.y)))<40);
 const add=(who,a,b,d,at,p)=>{const k=[tag,who,a,b].join('|'),e=REC[k]||(REC[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at;e.st=(p.pose||p.state)+'/'+(p.legs??'')+(p.gl?' сідає':'')+(p.speed>1?' іде':'');e.pos=p.root.position.toArray().map(v=>+v.toFixed(1))}};
 for(const [k,p] of C){ if(k!=='Teresa'&&k!=='pup')continue; for(const [a,b,d,at] of PROBE.room(p,R))add(k,a,b,d,at,p); if(!p.S)for(const [a,b,d,at] of PROBE.self(p))add(k,a,b,d,at,p); }
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const [k,p]=C[i],[l,q]=C[j];if(![k,l].some(n=>n==='Teresa'||n==='pup'))continue;if(Math.hypot(p.root.position.x-q.root.position.x,p.root.position.y-q.root.position.y)>34)continue;for(const [a,b,d,at] of PROBE.pair(p,q))add(k,a,'('+l+') '+b,d,at,p)}
};"""
b,pg=open_(); g=pg.evaluate; g(JS); g("ST(12);DX.me.x=60;DX.me.y=-230"); rnd=random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 1)
def scene(tag):
    for _ in range(60):
        if g("DX.P.Teresa.s")!='chase' or not g("!!DX.guests.free('Teresa')"): break
        g("ST(1)")
    for _ in range(3): g("DX.pillow.pat();ST(.6)")
    t=0; on='?'; way=[]
    while on and t<90:
        g("([t,n])=>{for(let i=0;i<n;i++){ST(.1);SNAP(t)}}",[tag,5]); t+=.5; on=g("DX.pillow.on")
        if on and (not way or way[-1]!=on): way.append(on)
    print(tag,t,'c',*way,flush=True); g("ST(8)")
scene('спокійно')
O=[n for n in g("Object.keys(DX.guests.cards)") if n not in('Ashlyn','Teresa','Ave','Lisa','Daimon','April')]; rnd.shuffle(O)
for n in O[:3]: g(f"DX.guests.invite('{n}','tea',true)")
for n in O[3:8]: g(f"DX.guests.invite('{n}','eat',true)")
for n in O[8:14]: g(f"DX.guests.invite('{n}','home',true)")
g("ST(14)"); scene('гості заходять'); g("ST(20)"); scene('повна кухня'); g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); g("ST(4)"); scene('гості йдуть')
print('подушка',g("DX.N.cush0.position.toArray().map(v=>+v.toFixed(1)).join()"),'лишились:',g("ST(30),WHERE()"))
r=g("REC"); q=collections.defaultdict(lambda:[0,0,set(),None])
for k,e in r.items():
    if e['d']<.8: continue
    t,w,a,c=k.split('|'); x=q[(t,a,c)]; x[0]+=e['n']; x[2].add(w)
    if e['d']>x[1]: x[1]=e['d']; x[3]=(e['at'],e['st'],e['pos'])
# her hands and his mouth hold the cushion on purpose
print('кадрів із перетином від 0.8:',sum(x[0] for x in q.values()),pg.errs[:4])
for k,x in sorted(((k,x) for k,x in q.items() if not (k[2]=='cush0' and k[1] in('голова','долоня0','долоня1','рука0','рука1') and x[1]<=3.2)),key=lambda x:-x[1][0]*x[1][1])[:40]: print(x[1],x[0],*k,sorted(x[2])[:4],*x[3])
b.close()
