from base import *
b,pg=open_(); g=pg.evaluate; g("ST(5);DX.me.x=-110;DX.me.y=-265")
r=g(r"""()=>{const RR=PROBE.roomList().filter(r=>!r.hose),out={};const names=Object.keys(DX.guests.cards).filter(n=>!['Ashlyn','Teresa','Ave','Lisa','Daimon'].includes(n));
const sample=n=>names.filter((_,i)=>i%Math.ceil(names.length/8)===n%8);
let k=0;for(let round=0;round<3;round++){const L=names.slice(round*4,round*4+4);for(const n of L)DX.guests.invite(n,'hookah',true);
 let t=0;while(t++<900){DX.step(.05);for(const n of L){const p=DX.P[n];if(!p||!p.gl||!p.root.visible)continue;const G=p.gl,u=Math.max(0,(G.t-G.w)/G.d);for(const [a,b,d,at] of [...PROBE.room(p,RR),...PROBE.self(p)]){if(!/^hc|сам/.test(b))continue;const kk=n+' '+(G.up?'сідає':'встає')+' '+a+' × '+b,e=out[kk]||(out[kk]={d:0,us:[]});e.us.push(+u.toFixed(2)+':'+d.toFixed(1));if(d>e.d){e.d=d;e.at=at;e.from=G.a.toArray().map(v=>+v.toFixed(1)).join();e.to=G.b.toArray().map(v=>+v.toFixed(1)).join();e.w=+G.w.toFixed(2)}}}
 if(L.every(n=>DX.guests.A[n]&&DX.guests.A[n].mode==='there')&&t>40)break}
 for(const n of L)DX.guests.bye(n);t=0;while(t++<700&&Object.keys(DX.guests.A).length){DX.step(.05);for(const n of L){const p=DX.P[n];if(!p||!p.gl||!p.root.visible)continue;const G=p.gl,u=Math.max(0,(G.t-G.w)/G.d);for(const [a,b,d,at] of [...PROBE.room(p,RR),...PROBE.self(p)]){if(!/^hc|сам/.test(b))continue;const kk=n+' '+(G.up?'сідає':'встає')+' '+a+' × '+b,e=out[kk]||(out[kk]={d:0,us:[]});e.us.push(+u.toFixed(2)+':'+d.toFixed(1));if(d>e.d){e.d=d;e.at=at;e.from=G.a.toArray().map(v=>+v.toFixed(1)).join();e.to=G.b.toArray().map(v=>+v.toFixed(1)).join();e.w=+G.w.toFixed(2)}}}}}
return out}""")
for k,e in sorted(r.items(),key=lambda x:-x[1]['d']): print(round(e['d'],1),k,e['at'],e['from'],'→',e['to'],'w',e['w'],e['us'][:9])
print(pg.errs[:3]); b.close()
