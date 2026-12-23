# everybody comes in through the front door, reaches the kitchen, the poker table and the hookah, changes places and goes home
from base import *
import random
b,pg=open_(); g=pg.evaluate; g("ST(8);DX.me.x=60;DX.me.y=-225")
names=g("Object.keys(DX.guests.cards)"); res=('Ashlyn','Teresa','Ave','Lisa','Daimon'); O=[n for n in names if n not in res]; bad=0
W="""Object.values(DX.guests.A).filter(a=>a.mode!=='there').map(a=>a.n+' '+a.dest+a.slot+' '+a.mode+' at '+[a.p.root.position.x|0,a.p.root.position.y|0,a.p.root.position.z|0]+' trail '+JSON.stringify((a.p.trail||[]).slice(0,5).map(q=>q.map(v=>v|0)))+' stuck '+(a.p.stuck||0).toFixed(1)+' room '+DX.spaceAt(a.p.root.position.x,a.p.root.position.y).toFixed(1))"""
def go(tag,secs):
    global bad
    for t in range(secs):
        g("ST(1)")
        if not g(W): print(tag,'усі на місці за',t+1,'с',flush=True); return
    bad+=1; print(tag,'НЕ дійшли за',secs); [print('  ',x) for x in g(W)]
inv=lambda L,d:[g(f"DX.guests.invite('{n}','{d}',true)") for n in L]
n,start=[int(v) for v in (sys.argv[1:]+['4','0'][len(sys.argv)-1:])][:2]                    # how many rounds, from which seed
for seed in range(start,start+n):
    random.Random(seed).shuffle(O)
    inv(O[:5],'eat'); inv(O[5:8],'tea'); inv(O[8:10],'home'); go(f'{seed} на кухню',70)
    inv(O[:3],'poker'); inv(O[3:7],'hookah'); inv(O[7:10],'eat'); go(f'{seed} міняються',80)
    inv(res[:3],'tea'); inv(res[3:],'eat'); inv(O[:4],'tea'); inv(O[4:7],'eat'); go(f'{seed} усі на кухню',80)
    if seed%4==1: g("HIT('Двері на кухню')")
    g("for(const n of Object.keys(DX.guests.A))DX.guests.bye(n)"); go(f'{seed} додому',90)
print('проблем',bad,pg.errs[:3]); b.close()
