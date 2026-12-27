# the parkour on the roof: from the mat to the moon in one go; after the name the level: 0 easy, 1 ordinary (also with nothing), 2 hard
from base import *
b,pg=open_(); g=pg.evaluate; g("ST(8)"); pg.add_script_tag(path=str(HERE/'roof.js')); level=int(sys.argv[1]) if len(sys.argv)>1 else 1
g("n=>{toRoof();DX.floors.roof.setLevel(n);at(0,'ready')}",level); cur=0; print('рівень',level)
for k in range(20):
    q=g("c=>bot(c,14)",cur); cur=q['cur']; print('шматок',cur,'висота',round(q['z']),'падінь',q['falls'],'час',round(q['t'],1),flush=True)
    if cur>=46: break
print('дійшли до місяця' if cur>=46 else 'НЕ дійшли', 'рекорди', g("DX.floors.roof.best"), pg.errs[:3]); b.close()
