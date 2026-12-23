
import json,collections,sys
r,T=json.load(open(f'live_{sys.argv[1]}.json')); lim=float(sys.argv[2]) if len(sys.argv)>2 else .8; g=collections.defaultdict(lambda:[0,0,set(),None])
tot=0
for k,e in r.items():
    t,w,a,b=k.split('|'); tot+=e['n']*(e['d']>=.8)
    if e['d']<lim: continue
    if b.startswith('сам:'): pass
    elif ':' in b: b='('+('тварина' if b.split(':')[0] in('gsd','pup','cat') else 'людина')+') '+b.split(':')[1]
    q=g[(t,e['st'].split('/')[1],a.rstrip('01'),b.rstrip('01') if b[0] in'с(' else b)]; q[1]+=e['n']; q[2].add(w)
    if e['d']>q[0]: q[0]=e['d']; q[3]=(e['at'],e['pos'],e['st'].split('/')[0])
print('усього кадро-перетинів ≥.8:',tot,'рядків',len(g))
for k,(d,n,w,at) in sorted(g.items(),key=lambda x:(-x[1][1]*x[1][0]))[:int(sys.argv[3]) if len(sys.argv)>3 else 70]: print(f"{d:3.1f} {n:4d} {k[0]:15s}{k[1]:14s}{k[2]:11s}× {k[3]:26s} {len(w)} {','.join(sorted(w)[:3])} {at}")
