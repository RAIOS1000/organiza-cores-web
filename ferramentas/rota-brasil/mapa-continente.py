# Gera src/continente.js: contorno dos países (Natural Earth 1:50m, domínio público) na mesma projeção de brasil.js. python3 mapa-continente.py paises.geojson
import json,sys,math
sys.setrecursionlimit(99999)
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
P='ARG URY CHL PRY BOL PER ECU COL VEN GUY SUR BRA FRA FLK'.split();out={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in P:continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    for q in ps:
        lo,la=q[0][0][:2]
        if not(-83<lo<-33 and -57<la<14):continue
        r=[pr(*c[:2]) for c in q[0]];xs=[a for a,_ in r];ys=[b for _,b in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<60:continue
        h=len(r)//2;z=simp(r[:h+1],1.2)[:-1]+simp(r[h:],1.2)
        if len(z)>3:s+='M'+'L'.join(f'{a:.0f} {b:.0f}' for a,b in z[:-1])+'z'
    out['GUF' if a=='FRA' else a]=s
C={'puerto-iguazu':(-54.57,-25.6),'buenos-aires':(-58.38,-34.6),'mendoza':(-68.84,-32.89),'bariloche':(-71.3,-41.13),'ushuaia':(-68.3,-54.8),
'montevideo':(-56.19,-34.9),'colonia':(-57.84,-34.47),'punta-del-este':(-54.95,-34.96),'santiago':(-70.65,-33.44),'valparaiso':(-71.62,-33.05),'atacama':(-68.2,-22.91),'puerto-natales':(-72.5,-51.73),
'assuncao':(-57.63,-25.28),'encarnacion':(-55.87,-27.33),'la-paz':(-68.13,-16.5),'uyuni':(-66.83,-20.46),'copacabana':(-69.09,-16.17),'lima':(-77.04,-12.05),'cusco':(-71.97,-13.53),'machu-picchu':(-72.55,-13.16),'nazca':(-74.94,-14.83),
'quito':(-78.47,-.18),'banos':(-78.42,-1.4),'cuenca':(-79,-2.9),'galapagos':(-90.3,-.74),
'bogota':(-74.07,4.71),'cartagena':(-75.51,10.4),'medellin':(-75.57,6.24),'salento':(-75.57,4.64),
'caracas':(-66.9,10.49),'canaima':(-62.85,6.24),'georgetown':(-58.16,6.8),'kaieteur':(-59.48,5.17),'paramaribo':(-55.17,5.85)}
c={k:[round(v,1) for v in pr(*q)] for k,q in C.items()};c['galapagos']=[-181,150];c['salento']=[-39,24];c['ilha-de-pascoa']=[-170,900] # fica a 3.500 km da costa: aparece num quadrinho ao lado
# Europa: projeção própria, com o norte da África de vizinho
def pe(lo,la):return ((lo+10)*22,(56-la)*22*1.45)
E2={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in 'PRT ESP FRA AND GBR IRL BEL NLD LUX DEU CHE AUT ITA SMR VAT MCO LIE SVN HRV BIH MNE SRB KOS MKD ALB GRC BGR ROU HUN SVK CZE POL DNK NOR SWE FIN EST LVA LTU BLR UKR MDA RUS TUR CYP MLT ISL MAR DZA TUN LBY EGY SYR'.split():continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    for q in ps:
        lo,la=q[0][0][:2]
        if not(-25<lo<60 and 27<la<72) or lo<-11 and la<45:continue
        r=[pe(max(-25,min(48,c[0])),max(28,min(71.5,c[1]))) for c in q[0]];xs=[t for t,_ in r];ys=[t for _,t in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<60:continue
        h=len(r)//2;z=simp(r[:h+1],1.2)[:-1]+simp(r[h:],1.2)
        if len(z)>3:s+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in z[:-1])+'z'
    if s:E2[a]=s
CE={'lisboa':(-9.14,38.72),'porto':(-8.61,41.15),'barcelona':(2.17,41.39),'granada':(-3.6,37.18),'paris':(2.35,48.86),'mont-saint-michel':(-1.51,48.64),'roma':(12.5,41.9),'veneza':(12.33,45.44),'londres':(-.12,51.5),'stonehenge':(-1.83,51.18),'amsterda':(4.9,52.37),'kinderdijk':(4.3,51.35),'berlim':(13.4,52.52),'neuschwanstein':(10.75,47.56),'atenas':(23.73,37.98),'santorini':(25.43,36.39),'istambul':(28.98,41.01),'capadocia':(34.83,38.64),'geiranger':(7.2,62.1),'reykjavik':(-21.94,64.15)}
c.update({k:[round(v,1) for v in pe(*q)] for k,q in CE.items()})
# América do Norte e Central
def pn(lo,la):return ((lo+125)*20,(50-la)*20*1.2)
N2={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in 'CAN USA MEX GTM BLZ HND SLV NIC CRI PAN CUB JAM HTI DOM PRI BHS TTO COL VEN GUY'.split():continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    for q in ps:
        if a=='USA' and min(c[0] for c in q[0])<-126:continue # sem Alasca e Havaí
        r=[pn(max(-141,min(-52,c[0])),max(4,min(62,c[1]))) for c in q[0]];xs=[t for t,_ in r];ys=[t for _,t in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<60:continue
        h=len(r)//2;z=simp(r[:h+1],1.4)[:-1]+simp(r[h:],1.4)
        if len(z)>3:s+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in z[:-1])+'z'
    if s:N2[a]=s
CN={'cidade-do-mexico':(-99.13,19.43),'chichen-itza':(-88.57,20.68),'nova-york':(-74,40.71),'grand-canyon':(-112.1,36.06),'niagara':(-79.07,43.08),'quebec':(-71.21,46.81),'havana':(-82.36,23.14),'canal-do-panama':(-79.7,9.1)}
c.update({k:[round(v,1) for v in pn(*q)] for k,q in CN.items()})
# África
def pa(lo,la):return ((lo+20)*14,(38-la)*14*1.03)
AF='DZA AGO BEN BWA BFA BDI CMR CPV CAF TCD COM COG COD CIV DJI EGY GNQ ERI ETH GAB GMB GHA GIN GNB KEN LSO LBR LBY MDG MLI MWI MRT MAR MOZ NAM NER NGA RWA SAH SEN SLE SOM SOL ZAF SDS SDN SWZ TZA TGO TUN UGA ZMB ZWE ESP PRT ITA GRC TUR CYP SYR LBN ISR PSX JOR IRQ SAU YEM OMN ARE QAT KWT IRN'.split();A2={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in AF:continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    if a=='MAR': # o Saara Ocidental é território em disputa: o mapa mostra separado, como a ONU
        def corta(q,sul):
            o=[];L=27.667;dentro=lambda p:(p[1]<L)==sul
            for i,p in enumerate(q):
                r=q[i-1]
                if dentro(p)!=dentro(r):t=(L-r[1])/(p[1]-r[1]);o.append([r[0]+t*(p[0]-r[0]),L])
                if dentro(p):o.append(p)
            return [o+o[:1]] if len(o)>2 else None
        SUL=[z for z in (corta(q[0][:-1],1) for q in ps) if z];ps=[z for z in (corta(q[0][:-1],0) for q in ps) if z]
        for z in SUL:A2['ESH']=A2.get('ESH','')+'M'+'L'.join('%.0f %.0f'%pa(*t) for t in z[0][:-1])+'z'
    for q in ps:
        if min(c[1] for c in q[0])>42 or max(c[1] for c in q[0])<-36:continue
        r=[pa(max(-21,min(56,c[0])),max(-36,min(41,c[1]))) for c in q[0]];xs=[t for t,_ in r];ys=[t for _,t in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<40:continue
        h=len(r)//2;z=simp(r[:h+1],1)[:-1]+simp(r[h:],1)
        if len(z)>3:s+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in z[:-1])+'z'
    if s:A2[a]=s
CA={'gize':(31.13,29.98),'luxor':(32.64,25.7),'marrakech':(-7.99,31.63),'chefchaouen':(-5.26,35.17),'masai-mara':(35.1,-1.5),'kilimanjaro':(37.35,-3.07),'zanzibar':(39.2,-6.16),'cidade-do-cabo':(18.42,-33.92),'cataratas-vitoria':(25.86,-17.92)}
c.update({k:[round(v,1) for v in pa(*q)] for k,q in CA.items()})
# Ásia. O Japão vai com traço mais fino, porque o mapa dele aparece ampliado
def pj(lo,la):return ((lo-25)*14,(56-la)*14*1.15)
AS='TUR GEO ARM AZE SYR LBN ISR PSX JOR IRQ IRN SAU YEM OMN ARE QAT KWT BHR AFG PAK IND NPL BTN BGD LKA MDV MMR THA LAO KHM VNM MYS SGP IDN BRN PHL TLS CHN HKG MAC TWN MNG PRK KOR JPN KAZ KGZ TJK TKM UZB RUS EGY SDN ERI ETH DJI SOM CYP PNG KAS'.split();A3={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in AS:continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s='';fino=a in('JPN','KOR','SGP','HKG','MAC')
    for q in ps:
        if min(c[1] for c in q[0])>62 or max(c[1] for c in q[0])<-12 or max(c[0] for c in q[0])<25:continue
        if a=='JPN' and max(c[1] for c in q[0])<30:continue # ilhas pequenas do sul
        r=[pj(max(24,min(156,c[0])),max(-13,min(60,c[1]))) for c in q[0]];xs=[t for t,_ in r];ys=[t for _,t in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<(12 if fino else 40):continue
        t=.22 if fino else 1;h=len(r)//2;z=simp(r[:h+1],t)[:-1]+simp(r[h:],t);k=1 if fino else 0
        if len(z)>3:s+='M'+'L'.join(f'{x:.{k}f} {y:.{k}f}' for x,y in z[:-1])+'z'
    if s:A3['CHN' if a in('HKG','MAC') else a]=A3.get('CHN' if a in('HKG','MAC') else a,'')+s
# a muralha é comprida: o pino fica num trecho da dinastia Ming perto de Yulin, para não cair em cima de Pequim
CJ={'toquio':(139.7,35.7),'monte-fuji':(138.73,35.36),'quioto':(135.77,35.0),'grande-muralha':(109.7,38.35),'pequim':(116.4,39.9)}
c.update({k:[round(v,1) for v in pj(*q)] for k,q in CJ.items()})
# Ásia do sul (na mesma projeção da Ásia) e Oceania
c.update({k:[round(v,1) for v in pj(*q)] for k,q in {'taj-mahal':(78.04,27.17),'petra':(35.44,30.33),'angkor':(103.87,13.41)}.items()})
def po(lo,la):return ((lo-110)*14,(-la)*14*1.15)
O2={}
for f in d['features']:
    a=f['properties'].get('ADM0_A3') or f['properties']['adm0_a3']
    if a not in 'AUS NZL PNG IDN TLS SLB VUT NCL FJI'.split():continue
    g=f['geometry'];ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']];s=''
    for q in ps:
        if min(c_[1] for c_ in q[0])<-48 or max(c_[0] for c_ in q[0])<110 or min(c_[0] for c_ in q[0])<100:continue
        r=[po(*c_[:2]) for c_ in q[0]];xs=[t for t,_ in r];ys=[t for _,t in r]
        if (max(xs)-min(xs))*(max(ys)-min(ys))<30:continue
        h=len(r)//2;z=simp(r[:h+1],.6)[:-1]+simp(r[h:],.6)
        if len(z)>3:s+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in z[:-1])+'z'
    if s:O2[a]=s
c.update({k:[round(v,1) for v in po(*q)] for k,q in {'sydney':(151.21,-33.87),'rotorua':(176.25,-38.14)}.items()})
open('src/continente.js','w').write('// Feito por mapa-continente.py. Contornos simplificados dos países (Natural Earth) e posição das cidades, na projeção de brasil.js.\nexport const PAISES = '+json.dumps(out)+';\nexport const EUROPA = '+json.dumps(E2)+';\nexport const NORTE = '+json.dumps(N2)+';\nexport const AFRICA = '+json.dumps(A2)+';\nexport const ASIA = '+json.dumps(A3)+';\nexport const OCEANIA = '+json.dumps(O2)+';\nexport const LUGARES = '+json.dumps(c)+';\n')
print({k:len(v) for k,v in out.items()},c)
