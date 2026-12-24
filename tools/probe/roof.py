# the parkour on the roof: from the mat to the moon in one go; a number after the name = the easy mode
from base import *
b,pg=open_(); g=pg.evaluate; g("ST(8)"); pg.add_script_tag(path=str(HERE/'roof.js')); easy=len(sys.argv)>1
g("e=>{toRoof();const r=DX.floors.roof;r.easy=e;r.width();at(0,'ready')}",easy); cur=0
for k in range(9):
    q=g("c=>bot(c,14)",cur); cur=q['cur']; print('шматок',cur,'висота',round(q['z']),'падінь',q['falls'],'час',round(q['t'],1),flush=True)
    if cur>=46: break
print('дійшли до місяця' if cur>=46 else 'НЕ дійшли', pg.errs[:3]); b.close()
