from base import *
import random
b,pg=open_(); g=pg.evaluate; g("ST(8);DX.me.x=-110;DX.me.y=-265")
names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res]; random.Random(4).shuffle(O)
W="""Object.values(DX.guests.A).filter(a=>a.mode!=='there').map(a=>a.n+' '+a.dest+a.slot+' '+a.mode+' at '+[a.p.root.position.x|0,a.p.root.position.y|0,a.p.root.position.z|0]+' trail '+JSON.stringify((a.p.trail||[]).map(q=>q.map(v=>v|0)))+' stuck '+(a.p.stuck||0).toFixed(1)+' aside '+(a.p.aside?[a.p.aside.x|0,a.p.aside.y|0]:'')+' hold '+(a.hold||0).toFixed(1)+' gl '+!!a.p.gl+' room '+DX.spaceAt(a.p.root.position.x,a.p.root.position.y).toFixed(1)+' gap '+DX.gap(a.p,a.p.root.position.x,a.p.root.position.y).toFixed(1))"""
def go(tag,secs):
    t=0
    while t<secs:
        g("ST(1)"); t+=1
        if not g(W): print(tag,'усі на місці за',t,'с'); return
    print(tag,'НЕ дійшли за',secs); [print('  ',x) for x in g(W)]
for seed in range(3):
    random.Random(seed).shuffle(O)
    for n in O[:10]: g(f"DX.guests.invite('{n}','home',true)")
    go('у гості',60)
    for n in O[:5]: g(f"DX.guests.invite('{n}','poker',true)")
    for n in O[5:9]: g(f"DX.guests.invite('{n}','hookah',true)")
    go('покер+кальян',70)
    for n in O[:4]: g(f"DX.guests.invite('{n}','hookah',true)")
    for n in O[5:10]: g(f"DX.guests.invite('{n}','home',true)")
    go('міняються',70)
    g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); go('додому',80)
for n in res: g(f"DX.guests.invite('{n}','poker',true)")
go('наші покер',70); g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); go('наші додому',70)
print(pg.errs[:3]); b.close()
