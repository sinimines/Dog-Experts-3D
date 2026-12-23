import json,sys,os
w=[a for a in sys.argv[1:] if not a.startswith('-')] or ['all']; r,T=json.load(open(f'live_{w[0]}.json'))
L=[(k.split('|'),e) for k,e in r.items()]
print(); print('записів',len(L))
for (t,who,a,b),e in sorted(L,key=lambda x:(-(x[1]['d']>=.8),x[0][0],-x[1]['d']*x[1]['n'])):
    if e['d']<.8 and '-v' not in sys.argv: continue
    print(f"{e['d']:3.1f} {e['n']:3d}/{T[t]:<3d} {t:16s} {who:10s} {a:10s} × {b:24s} {e['st']:24s} {e['at']}")
