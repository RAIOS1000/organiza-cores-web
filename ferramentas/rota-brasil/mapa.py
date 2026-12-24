# Gera src/brasil.js: contorno simplificado dos estados (dados públicos do IBGE via geojson). python3 mapa.py estados.json
import json,sys,math
d=json.load(open(sys.argv[1]));E=20
def pr(lo,la):return ((lo+74.2)*E,(5.5-la)*E*1.02)
def simp(p,t):
    if len(p)<3:return p
    (ax,ay),(bx,by)=p[0],p[-1];L=math.hypot(bx-ax,by-ay);m=0;k=0
    for i in range(1,len(p)-1):
        x,y=p[i];e=abs((x-ax)*(by-ay)-(y-ay)*(bx-ax))/L if L>1e-9 else math.hypot(x-ax,y-ay)
        if e>m:m,k=e,i
    if m<t:return [p[0],p[-1]]
    return simp(p[:k+1],t)[:-1]+simp(p[k:],t)
sys.setrecursionlimit(99999);out={}
for f in d['features']:
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    for q in ps:
        r=[pr(*c[:2]) for c in q[0]];xs=[a for a,_ in r];ys=[b for _,b in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<(6 if f['properties']['sigla']!='DF' else 1) or min(xs)>850:continue
        h=len(r)//2;z=simp(r[:h+1],1.1)[:-1]+simp(r[h:],1.1)
        s+='M'+'L'.join(f'{a:.0f} {b:.0f}' for a,b in z[:-1])+'z'
    out[f['properties']['sigla']]=s
C=dict(goiania=(-49.25,-16.68),campo_grande=(-54.62,-20.45),cuiaba=(-56.1,-15.6),palmas=(-48.33,-10.18),belem=(-48.5,-1.45),macapa=(-51.07,.03),manaus=(-60.02,-3.12),boa_vista=(-60.67,2.82),porto_velho=(-63.9,-8.76),rio_branco=(-67.81,-9.97),sao_luis=(-44.3,-2.53),teresina=(-42.8,-5.09),fortaleza=(-38.53,-3.72),natal=(-35.2,-5.79),joao_pessoa=(-34.86,-7.12),recife=(-34.9,-8.05),maceio=(-35.73,-9.66),aracaju=(-37.07,-10.91),salvador=(-38.5,-12.97),vitoria=(-40.31,-20.32),belo_horizonte=(-43.94,-19.92),rio_de_janeiro=(-43.2,-22.9),sao_paulo=(-46.63,-23.55),curitiba=(-49.27,-25.43),florianopolis=(-48.55,-27.6),porto_alegre=(-51.22,-30.03),brasilia=(-47.88,-15.79))
c={k:[round(v) for v in pr(*q)] for k,q in C.items()}
open('src/brasil.js','w').write('// Feito por mapa.py. Contornos simplificados dos estados e posição das capitais.\nexport const ESTADOS = '+json.dumps(out)+';\nexport const CAPITAIS = '+json.dumps(c)+';\n')
print(sum(map(len,out.values())),c['joao_pessoa'],c['porto_alegre'],[k for k in out if not out[k]])
