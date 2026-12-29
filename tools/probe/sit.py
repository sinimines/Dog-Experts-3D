# sitting down and getting up, on every seat in the house: does a foot that stands slip, is anybody up in the air away from the seat, who goes through what. python3 sit.py [names…]
from base import *
JS=r"""
window.SEATS=()=>{const P=DX.guests.places,KEEP={hookah:1,eat:3,tea:2,work:2,gym:1},L=[];for(const d of ['home','poker','hookah','eat','tea','work','gym'])P[d].forEach((s,i)=>{if(s.legs==='sit'&&s.from&&KEEP[d]!==i)L.push([d,i])});return L};
/* the groups of the other floors are hidden while the player is at home: show them for the measurement */
const shown=f=>{const L=DX.guests.C.floors.list,v=L.map(z=>z.g.visible);L.forEach(z=>{z.g.visible=true});const o=f();L.forEach((z,k)=>{z.g.visible=v[k]});return o};
/* follows p from the moment when they begin to sit down (way 0) or to get up (way 1) until they are done: every .05 s the feet, the hips and every part of the body */
window.WATCH=(p,s,way,out)=>{const C=DX.guests.C,r=p.root.position,V=p.feet[0].position.clone();let was=null,R=null,n=0;
 const near=()=>shown(()=>PROBE.roomList().filter(q=>{const g=q.at();if(!g)return false;const b=g.boundingBox.clone().applyMatrix4(q.m);return b.min.x<s.x+34&&b.max.x>s.x-34&&b.min.y<s.y+34&&b.max.y>s.y-34&&b.min.z<60}));
 const foot=()=>p.feet.map(f=>{f.updateWorldMatrix(true,false);const o=[];for(const v of [[0,0,-1.15],[0,-1.6,-1.05]]){V.set(...v).applyMatrix4(f.matrixWorld);o.push(V.x,V.y,V.z)}return o});
 while(p.gl&&n++<200){DX.step(.05);out.t[way]+=.05;const F=foot(),h=F.map(f=>Math.min(f[2],f[5])-C.floorZ(f[3],f[4])),q=p.gl&&p.gl.q,seat=Math.hypot(r.x-s.x,r.y-s.y),u=p.gl?+(p.gl.t/p.gl.d).toFixed(2):1;
  /* toes that stay on the floor from one picture to the next must stay where they are */
  if(was&&p.gl&&!p.gl.turn)F.forEach((f,j)=>{if(h[j]<.06&&was.h[j]<.06){const d=Math.hypot(f[3]-was.F[j][3],f[4]-was.F[j][4]);if(d>out.slip){out.slip=d;out.at=(way?'встає ':'сідає ')+u}}});was={F,h};
  /* both feet off the floor: how high, while the hips are not over the seat yet; and how deep in the floor */
  const lo=Math.min(...h);out.deep=Math.max(out.deep,-lo);if(lo>.6&&seat>(q?q.e:3)+1.2)out.air=Math.max(out.air,lo);
  R=R||near();if(DX.N.chair&&s===DX.HOME.Ashlyn)R=near();for(const [x,y,d,at] of [...PROBE.room(p,R),...PROBE.self(p)]){const k=(way?'встає ':'сідає ')+x+' × '+y,e=out.hits[k]||(out.hits[k]={n:0,d:0,b:x+y});e.n++;if(d>e.d){e.d=d;e.at=at;e.u=u}}}
 if(p.gl)out.bad+=' застряг'};
/* what touches while somebody just sits there (long hair on the back of a chair) is not about sitting down */
window.REST=(p,out)=>{for(let i=0;i<20;i++)DX.step(.05);const o=out.rest;for(let i=0;i<5;i++){for(const [x,y,d] of shown(()=>[...PROBE.room(p,PROBE.roomList()),...PROBE.self(p)]))o[x+y]=Math.max(o[x+y]||0,d);DX.step(.3)}};
const NEW=()=>({slip:0,air:0,deep:0,t:[0,0],hits:{},rest:{},bad:''}),DONE=o=>{for(const k in o.hits)if((o.rest[o.hits[k].b]||0)>=o.hits[k].d)delete o.hits[k];return o},wait=(f,s=60)=>{for(let i=0;i<s*20;i++){if(f())return true;DX.step(.05)}return false};
/* one guest on one seat: put near the spot next to it, sits down, gets up, is gone */
window.SITS=(n,d,i)=>{const G=DX.guests,C=G.C,s=G.places[d][i],out=NEW();DX.me.x=s.y>400?s.x+(s.x>10?-40:40):-110;DX.me.y=s.y>400?800:-265;DX.me.ride=()=>{};C.floors.up.coffee.next=1e9;
 G.invite(n,d,true);const a=G.A[n],p=a.p,dx=s.from[0]-s.x,dy=s.from[1]-s.y,l=Math.hypot(dx,dy);a.slot=i;a.seat=s;a.arrive=0;p.root.visible=true;p.place(s.from[0]+dx/l*4,s.from[1]+dy/l*4,C.floorZ(...s.from),Math.atan2(-dx,dy));
 if(!wait(()=>p.gl,30))out.bad=' не сідає';else{WATCH(p,s,0,out);REST(p,out);G.bye(n);if(!wait(()=>p.gl,30))out.bad+=' не встає';else{WATCH(p,s,1,out);DX.step(.05)}}
 if(G.A[n]===a){C.scene.remove(p.root);delete DX.P[n];delete G.A[n]}p.trail=p.way=null;p.gl=null;p.at=null;p.setPose('rest','');return DONE(out)};
/* the seats of those who live here: called away and sent home again; Olya goes to her sofa and back to the chase by herself */
window.LIVES=n=>{const G=DX.guests,p=DX.P[n],out=NEW();DX.me.x=110;DX.me.y=-225;DX.me.ride=()=>{};
 if(n==='Teresa'){p.s='home';p.t=0;p.way=p.trail=null;if(!wait(()=>p.gl))return {...out,bad:' не сідає'};WATCH(p,p.gl.b.clone(),0,out);REST(p,out);if(!wait(()=>p.gl,90))return {...out,bad:' не встає'};WATCH(p,p.gl.a.clone(),1,out);return DONE(out)}
 const s=DX.HOME[n];REST(p,out);G.invite(n,'home',true);if(!wait(()=>p.gl))return {...out,bad:' не встає'};WATCH(p,s,1,out);wait(()=>G.A[n].mode==='there'&&!p.gl);G.bye(n);wait(()=>!G.A[n]&&p.gl);if(!p.gl)return {...out,bad:' не сідає'};WATCH(p,s,0,out);return DONE(out)};"""
b,pg=open_(); g=pg.evaluate; g(JS+';void 0'); g("ST(8);{const G=DX.guests,a=G.A.April;if(a){G.C.scene.remove(a.p.root);delete DX.P.April;delete G.A.April}}")   # April has her tea from the beginning: her place is measured like the others
res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); names=[n for n in g("Object.keys(DX.guests.cards)") if n not in res]; names=sys.argv[1:] or names
tot=collections.defaultdict(lambda:[0,0,set()]); worst=[0,0,0]; bad=0
def show(tag,n,o):
    global bad
    worst[:]=[max(a,c) for a,c in zip(worst,(o['slip'],o['air'],o['deep']))]; bad+=bool(o['bad']); big={q:e for q,e in o['hits'].items() if e['d']>=.8}
    print(f"{tag} {n}: сідає {o['t'][0]:.1f} с, встає {o['t'][1]:.1f} с, стопа ковзає {o['slip']:.2f} ({o.get('at','')}), у повітрі {o['air']:.1f}, у підлозі {o['deep']:.1f}{o['bad']}",'|',', '.join(f"{q} {e['d']}×{e['n']} u{e['u']} {e['at']}" for q,e in sorted(big.items(),key=lambda x:-x[1]['d']*x[1]['n'])[:5]),flush=True)
    for q,e in big.items(): x=tot[q]; x[0]=max(x[0],e['d']); x[1]+=e['n']; x[2].add(tag)
for n in ('Ashlyn','Ave','Teresa'): show(n,'',g("n=>LIVES(n)",n))
for k,(d,i) in enumerate(g("SEATS()")): n=names[k%len(names)]; show(d+str(i),n,g("([n,d,i])=>SITS(n,d,i)",[n,d,i]))
print('найгірше: ковзання',round(worst[0],2),'у повітрі',round(worst[1],1),'у підлозі',round(worst[2],1),'| не вийшло',bad,'| кадрів із перетином від 0.8:',sum(x[1] for x in tot.values()),pg.errs[:3])
for q,x in sorted(tot.items(),key=lambda x:-x[1][0]*x[1][1])[:40]: print(x[0],x[1],q,sorted(x[2])[:8])
b.close()
