from base import *
b,pg=open_(); g=pg.evaluate; g("ST(1);DX.me.x=60;DX.me.y=-230")
r=g("""()=>{const P=DX.P,T=P.Teresa,c=P.cat,R=PROBE.roomList().filter(r=>!r.hose),out={},paw=[];let k=0;const snap=()=>{const rows=PROBE.room(c,R);for(const n of ['Teresa','Ave'])for(const [a,b,d,at] of PROBE.pair(c,P[n]))rows.push([a,n+':'+b,d,at]);for(const [a,b,d,at] of rows){const key=a+' × '+b+' | '+c.on+' '+(c.jump?c.jump.i:'-');const e=out[key]||(out[key]={d:0,n:0});e.n++;if(d>e.d){e.d=+d.toFixed(2);e.at=at;e.r=c.root.position.toArray().map(v=>+v.toFixed(1));e.yaw=+c.yaw.toFixed(2);e.paws=c.rig.paws.map(p=>(p.air?'A':p.t>=0?'s':'')+p.w.toArray().map(v=>v.toFixed(1)))}}};
 T.t=99;for(let trip=0;trip<2;trip++){while(!c.jump&&k++<6000){DX.step(.05);if(T.s==='chase')T.t=99}while(c.jump){DX.step(.025);snap()}for(let i=0;i<30;i++){DX.step(.05);snap()}while(!c.jump&&k++<9000){DX.step(.05);if(T.s==='sit'&&T.t<23)T.t=23.9}while(c.jump){DX.step(.025);snap()}}return out}""")
for k,e in sorted(r.items(),key=lambda x:-x[1]['d']): print(e['d'],e['n'],k,e['at'],e['r'],e['yaw'],e['paws'])
print(pg.errs[:3]); b.close()
