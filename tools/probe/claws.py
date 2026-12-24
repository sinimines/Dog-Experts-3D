"""The cat on the curtains, both places: does he go through anything on the way there, on the cloth and back? Then the needle."""
from base import *
b,pg=open_(); g=pg.evaluate; g("ST(3);Object.assign(DX.me,{x:60,y:-230});DX.st.curt=1;ST(2)")
for place in (1,2):
    r=g("""()=>{const c=DX.P.cat,K=DX.claws,out={},P=DX.P;const R=PROBE.roomList().filter(r=>!r.hose&&!/^curtain/.test(r.n));let n=0,k=0;K.tease();while(!K.on&&k++<900)DX.step(.05);
      while(K.on&&k++<4000){DX.step(.025);if(k%2)continue;n++;const m=DX.N.curtainR,rows=PROBE.room(c,R);for(const q of ['Teresa','Ave'])for(const [a,b,d,at] of PROBE.pair(c,P[q]))rows.push([a,q+':'+b,d,at]);
        if(c.jump&&c.on==='sofa'){const G=m.geometry.clone();for(const [a,b,d,at] of PROBE.sheet(c,G,m.matrixWorld))rows.push([a,'штора',d,at])}
        for(const [a,b,d,at] of rows){const key=a+' × '+b+' | '+(c.jump?c.jump.i:'-');const e=out[key]||(out[key]={d:0,n:0});e.n++;if(d>e.d){e.d=d;e.at=at}}}return {n,out,X:K.torn&&K.torn.X}}""")
    print('місце',r['X'],'кадрів',r['n'])
    for k,e in sorted(r['out'].items(),key=lambda x:-x[1]['d']): print(' ',e['d'],e['n'],k,e['at'])
    print(' ',g("()=>{DX.claws.sew();ST(6);return [DX.claws.torn,!!DX.claws.sewing,Object.keys(DX.claws.skins),DX.N.curtainR.children.length,DX.P.cat.on]}"))
print(pg.errs[:3]); b.close()
