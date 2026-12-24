# Grava nas cidades a força que o rivais.cjs mediu: node rivais.cjs ... | python3 poe-rivais.py src/cidades/x.js
import re,sys
p=sys.argv[1];s=open(p).read()
for l in sys.stdin:
    a=l.split()
    if len(a)<2 or f"id: '{a[0]}'" not in s: continue
    i=s.index(f"id: '{a[0]}'");s=s[:i]+re.sub(r"rivais: [\d.]+","rivais: "+a[1].rstrip('0'),s[i:],count=1);print(l.strip())
open(p,'w').write(s)
