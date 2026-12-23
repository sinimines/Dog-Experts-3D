(names)=>{ const G=DX.guests, out=[], PI=Math.PI;
 const POSES=[['стоїть','rest','',null],['іде','rest','',null,'walk'],['ловить','catch','',null,'walk'],['стоїть+чашка','cup','','cup'],['стоїть пʼє','drink','','cup'],['танцює','party','',null],['сидить','rest','sit',null],['сидить+чашка','cup','sit','cup'],['сидить пʼє','drink','sit','cup'],['друкує','type','sit',null],['читає','read','sit','book'],['карти','cards','sit',null],['стіл','table','sit',null],['думає','think','sit',null],['радіє','party','sit',null],['кальян вдих','smoke','sit',null],['кальян','hose','sit',null],['лотос+стаканчик','rest','lotus','paper'],['пакує','pack','low',null],['ролики','rest','skate',null,'walk']];
 for(const n of names){ const p=G.person(n), save=[p.root.position.clone(),p.yaw]; p.root.updateMatrixWorld(true);
  for(const [label,pose,legs,item,walk] of POSES)if(!((legs==='lotus'&&n!=='Daimon')||(pose==='catch'&&n!=='Teresa')||(legs==='low'&&n!=='Lisa'&&n!=='Ave')||(legs==='skate'&&n!=='Ave')||(pose==='type'&&n!=='Ashlyn')||(pose==='read'&&n!=='Ave'))) for(const wave of [0,1]) for(const look of [null,'ліворуч','праворуч','вниз']){ if(wave&&(look||walk||pose==='party'||pose==='drink'||pose==='pack'))continue; if(look&&walk)continue;
   p.reach=[null,null]; p.hold(item); p.setPose(pose,legs); p.speed=walk?40:0; p.bank=0; p.waveT=wave?99:-1; p.place(0,0,0,0); p.mood=''; p.look=look?{x:look==='вниз'?0:look==='ліворуч'?-60:60,y:look==='вниз'?-24:-12,z:look==='вниз'?-4:20}:null;
   const S={}; for(let i=0;i<30;i++){p.poseT=pose==='drink'?(i%9)*.25:p.poseT; p.update(.08,i*.08+3); if(walk)p.step=i*.45;
    if(i>17&&(walk||pose==='party'||pose==='drink'||wave||i===29))for(const [a,b,d,at] of PROBE.self(p)){const k=a+' × '+b;if(!S[k]||S[k][0]<d)S[k]=[d,at,i]}}
   for(const k in S)out.push([n,label+(wave?' +махає':'')+(look?' дивиться '+look:''),k,...S[k]]);}
  p.hold(null);p.waveT=0;p.look=null;p.speed=0;p.setPose('rest','');p.place(save[0].x,save[0].y,save[0].z,save[1]); }
 return out }
