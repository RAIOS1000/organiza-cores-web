# Troca @pista e @atalhos do modelo pelos traçados escolhidos: python3 monta-cidades.py modelo.js saida.js cidade=n ...
import json,re,sys
esc=dict(a.split('=') for a in sys.argv[3:]);s=open(sys.argv[1]).read();j=lambda v:json.dumps(v,separators=(', ',': '))
def d(c): return json.load(open(f'/tmp/f/traca-{c}.json'))[esc[c]]
s=re.sub(r"@pista\(([\w-]+), ([\d.]+)\)",lambda m:f"pista: {{ largura: {m[2]}, pontos: {j(d(m[1])['pontos'])} }}",s)
s=re.sub(r"@atalhos\(([\w-]+), (\d), (\d), ([^,]+), ([^)]+)\)",lambda m:f"atalhos: [{{ nome: '{m[4]}', largura: 9, piso: 'pedra', pontos: {j(d(m[1])['atalhos'][int(m[2])])} }}, {{ nome: '{m[5]}', largura: 8, piso: 'terra', pontos: {j(d(m[1])['atalhos'][int(m[3])])} }}]",s)
open(sys.argv[2],'w').write(s)
