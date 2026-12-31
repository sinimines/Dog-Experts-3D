# «Еко-флоп»: the light goes out, Dasha comes in through the front door, finds everybody and switches the station on
from base import *
b,pg=open_(); g=pg.evaluate; g("ST(8);for(const n of ['Julie','Fred'])DX.guests.invite(n,'tea',true);DX.guests.invite('Matthew','home',true);DX.guests.invite('Dean','home',true);ST(30);DX.me.x=10;DX.me.y=-150"); print(g("WHERE()"))
print(g("HIT('Еко-флоп')")); last=''
for i in range(170):
    g("ST(1)"); s=g("[DX.blackout.s,DX.blackout.ph||'',DX.blackout.goal||'',DX.guests.A.April?DX.guests.A.April.p.root.position.toArray().map(v=>Math.round(v)).join():'-',DX.st.power.toFixed(2)]")
    if [s[0],s[1],s[2]]!=last: print(i,*s,flush=True); last=[s[0],s[1],s[2]]
    if s[0]=='on' and i>10: break
g("ST(20)"); print('світло є; April:',g("DX.guests.A.April?'ще тут':'пішла'"),pg.errs[:3]); b.close()
