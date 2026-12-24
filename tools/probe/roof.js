/* Plays the parkour on the roof by the same keys as a person: bot(from piece, seconds). toRoof() rides there, at(i) stands on piece i. Used by roof.py */
window.bot=(from,maxT,easy,noise=0)=>{const r=DX.floors.roof,me=DX.me,B=r.B,by=i=>B.find(b=>b.i===i&&b.kind!=='cab'),key=(c,d)=>window.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,bubbles:true}));
const log=[],dt=1/30;let last=0,cur=from,falls=r.run.falls,t0=DX.T,stage='',stuck=0;const last_=46;const hold={};const set=(c,d)=>{if(!!hold[c]!==d){hold[c]=d;key(c,d)}};
while(DX.T-t0<maxT){const x=me.x-2000,y=me.y-2000;if(me.ride){set('KeyW',false);DX.step(dt);continue}
if(r.run.falls>falls){falls=r.run.falls;log.push(['fall',cur,+(DX.T-t0).toFixed(1)]);cur=r.run.check?r.run.check.i:0;}
const b=r.base;if(b&&b.i>=0&&!r.air){if(b.kind==='cab')cur=40.5;else if(b.i!==cur){cur=b.i;log.push([cur,+(DX.T-t0).toFixed(1)])}}
if(cur>=last_)break;
let tg,go=true,run=true;const P=r.S.pieces;const nx=cur===40.5?42:cur+1;
if(nx===39){/*check before cab? */}
let c=by(nx);if(!c){/* cab bottom */const bot=r.cabs.reduce((a,q)=>!a||q.z<a.z?q:a,null);const cand=r.cabs.filter(q=>q.z<r.S.CZ-30&&Math.sin(0)===0);c=bot;const f=(q)=>q.z;go=bot.z<r.S.CZ-49}
if(cur===40.5){go=b&&b.kind==='cab'&&b.z>r.S.CZ+CRR-7||r.air;}
if(c.kind==='bulb'){const L=r.lit(r.S.pieces.find(q=>q.b===c).p.c,r.t+.62),L2=r.lit(r.S.pieces.find(q=>q.b===c).p.c,r.t+.9);go=(L.on&&L2.on)||r.air}
if(c.kind==='bone'||(b&&b.kind==='bone')){const w=c.kind==='bone'?c:b,o=c.kind==='bone'?b:c;if(o){const a=Math.atan2(o.y-w.y,o.x-w.x);go=Math.abs(Math.cos(w.a-a))>.9||r.air}}
tg=[c.x,c.y];const d=Math.hypot(tg[0]-x,tg[1]-y);let ux=(tg[0]-x)/(d||1),uy=(tg[1]-y)/(d||1);
if(!go&&b){/* wait in the middle, a bit back */ux=0;uy=0;const bx=b.x-x,byy=b.y-y,l=Math.hypot(bx,byy);if(l>4){ux=bx/l;uy=byy/l}set('ShiftLeft',false)}else set('ShiftLeft',true);
if(r.air&&d<6){ux=uy=0}
if(ux||uy){me.yaw=Math.atan2(-ux,uy)+noise*(Math.random()-.5);set('KeyW',true)}else set('KeyW',false);
if(go&&!r.air&&b&&!r.sink){const v=Math.hypot(me.vx,me.vy);const ex=x+me.vx*dt*1.6,ey=y+me.vy*dt*1.6;if(v>10&&r.off(b,ex,ey)>1||r.off(b,x+ux*6,y+uy*6)>2&&v<8&&++stuck>8){stuck=0;key('Space',true);DX.step(dt);key('Space',false);continue}}
DX.step(dt)}
for(const c in hold)if(hold[c])key(c,false);return{log,cur,z:r.z,ph:r.run.ph,t:r.run.t,falls:r.run.falls,pos:[me.x-2000,me.y-2000],gold:[...r.found]}};
window.CRR=52;
window.toRoof=()=>{const f=DX.floors;f.roof.build();f.lift.f=2;f.lift.to=null;f.lift.until=DX.T+3;DX.me.x=2000-118;DX.me.y=2000-40-20;DX.me.yaw=0;for(let i=0;i<10;i++)DX.step(.05)};
window.at=(i,run='go')=>{const r=DX.floors.roof,b=r.B.find(q=>q.i===i),me=DX.me;me.ride=null;me.x=2000+b.x;me.y=2000+b.y;r.z=b.z;r.air=false;r.base=b;r.v=0;me.vx=me.vy=0;r.run.ph=run;r.run.step=i;if(b.kind==='check')r.run.check=b;me.z=37+b.z;DX.step(.02)};
