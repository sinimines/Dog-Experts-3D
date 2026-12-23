from base import *
import random
b,pg=open_(); g=pg.evaluate; g("ST(3);DX.me.x=60;DX.me.y=-230")
names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res]
for seed in (4,5,6):
    random.Random(seed).shuffle(O)
    for n in O[:10]: g(f"DX.guests.invite('{n}','{'home' if seed!=6 else 'poker'}',true)")
    f="""([n])=>{const o={};for(let i=0;i<n;i++){ST(.15);const R=PROBE.roomList().filter(r=>!r.hose);for(const k in DX.P){const p=DX.P[k];if(!p.root.visible||!p.root.parent||p.root.position.x>-85)continue;for(const [a,b,d,at] of PROBE.room(p,R))if(d>=.8){const q=k+' '+a+' × '+b;o[q]=o[q]||[0,0,at,p.root.position.toArray().map(v=>v|0).join()];o[q][0]++;o[q][1]=Math.max(o[q][1],d)}}}return o}"""
    print(seed,'прихід',g(f,[230])); g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); print(seed,'вихід',g(f,[230]), g("Object.keys(DX.guests.A).length"))
print(pg.errs[:3]); b.close()
