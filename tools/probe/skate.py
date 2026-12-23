from base import *
b,pg=open_(); g=pg.evaluate; g("ST(3);DX.me.x=100;DX.me.y=-225")
r=g(r"""()=>{const p=DX.P.Ave,R=PROBE.roomList().filter(r=>!r.hose),out={};let n=0;const h=DX.hits.find(h=>h.name==='Ролики');h.e[1]();let t=0;while(p.legs!=='low'&&t++<900)DX.step(.05);
const snap=()=>{n++;for(const [a,b,d,at] of [...PROBE.room(p,R),...PROBE.self(p)]){const k=p.legs+' '+a+' × '+b,e=out[k]||(out[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at;e.pos=p.root.position.toArray().map(v=>+v.toFixed(2)).join();e.bank=+p.bank?.toFixed?.(2)}}for(const q of ['Lisa','Teresa','Daimon','Ashlyn','pup','gsd'])for(const [a,b,d,at] of PROBE.pair(p,DX.P[q])){const k=a+' × '+q+':'+b,e=out[k]||(out[k]={n:0,d:0});e.n++;if(d>e.d){e.d=d;e.at=at}}};
for(let i=0;i<700;i++){DX.step(.05);snap()}const f=DX.hits.find(h=>h.who===p);f.f()[1]();t=0;while(p.legs!=='sit'&&t++<700){DX.step(.05);snap()}return {n,out}}""")
print(r['n']); [print(k,e) for k,e in sorted(r['out'].items(),key=lambda x:-x[1]['d'])]; print(pg.errs[:3]); b.close()
