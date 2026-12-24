from base import *
b,pg=open_(); js=open(HERE/'poses.js').read()
names=sys.argv[1:] or pg.evaluate("Object.keys(DX.guests.cards)")
R=[]
import time
for n in names:
    t=time.time(); R+=pg.evaluate('('+js+')(["'+n+'"])'); print(n,round(time.time()-t,1),end='; ',flush=True)
json.dump(R,open('poses.json','w')); print(pg.errs[:3]); b.close()
g=collections.defaultdict(lambda:[0,set(),collections.Counter()])
for n,pose,k,d,at,i in R: e=g[k]; e[0]=max(e[0],d); e[1].add(n); e[2][pose]=max(e[2][pose],d)
for k,(d,ns,ps) in sorted(g.items(),key=lambda x:-x[1][0]*len(x[1][1])): print(f'{d:3.1f} {k:28s} людей {len(ns):2d} |',', '.join(f'{p} {v}' for p,v in ps.most_common(6)), '|', ','.join(sorted(ns)[:4]))
