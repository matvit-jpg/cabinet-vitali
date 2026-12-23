# Recalcul indépendant du calculateur de loyer plafonné (Python/Decimal contre calcul.js).
# Usage : python3 scripts/verif-calculateur-loyer.py public/calculateur-loyer
# Attendu : dernière ligne « ... écarts 0 ... ». Nécessite python3 et node.
import json,re,subprocess,random,datetime as D,os,sys,tempfile
os.chdir(sys.argv[1] if len(sys.argv)>1 else 'public/calculateur-loyer')
TMP=os.path.join(tempfile.mkdtemp(),'c.json')
from decimal import Decimal as X,ROUND_HALF_UP
I=json.loads(re.search(r'const IDX=(\{.*\});',open('indices.js').read())[1]); d=D.date
def add(a,k):
    m=a.month-1+k; return d(a.year+m//12,m%12+1,a.day)
random.seed(11); C=[]
def cas(l,a,b,i='ILC',lg=False): C.append(dict(loyer=l,debut=str(a),renouvellement=str(b),long=lg,indice=i))
for _ in range(9000):
    a=d(random.randint(2003,2017),random.randint(1,12),random.randint(1,28))
    b=add(a,random.choice([108,108,109,111,114,120,130,140,143,144,145,150,107]))+D.timedelta(random.choice([0,0,0,1,-1,14,20]))
    cas(random.randint(100000,40000000)/100,a,b,random.choice(['ILC','ILAT']),random.random()<.1)
for i in ('ILC','ILAT'):                       # un cas par jour pendant douze ans
    b=d(2014,9,1)
    while b<D.date.today()+D.timedelta(150):
        if b.day<29: cas(30000,add(b,-108),b,i)
        b+=D.timedelta(1)
json.dump(C,open(TMP,'w'))
R=json.loads(subprocess.check_output(['node','-e',"const P=require('./calcul.js'),I=require('./indices.js');console.log(JSON.stringify(JSON.parse(require('fs').readFileSync(process.argv[1])).map(e=>P.calculer(e,I))))",TMP]))
n=bad=0; et={}; var=0
for e,r in zip(C,R):
    a,b=map(D.date.fromisoformat,(e['debut'],e['renouvellement'])); k=r['etat']+('/'+r['code'] if 'code' in r else ''); et[k]=et.get(k,0)+1
    if b<d(2014,9,1): ok=k=='erreur/loi2014'
    elif not e['long'] and b<add(a,108): ok=k==('erreur/veille' if b==add(a,108)-D.timedelta(1) else 'erreur/anticipe')
    else:
        exc=e['long'] or b>add(a,144); v={}; y,q=2005,1
        for z in I[e['indice']]['v']:
            v[f'{y}-Q{q}']=X(str(z)); q+=1
            if q>4: y,q=y+1,1
        P={p:D.date.fromisoformat(I['INSEE_AVANT'].get(p,t)) for p,t in I['JO'][e['indice']].items()}
        f=max(p for p in P if P[p]<=b); t=0
        while add(a,3*(t+1))<=b: t+=1
        s=int(f[:4])*4+int(f[6])-1-t; g=f'{s//4}-Q{s%4+1}'
        if b>=d(2028,3,10): ok=(r['etat']=='ecarte' and 'plafond' not in r) if exc else k=='erreur/lointain'
        elif g not in v: ok=(r['etat']=='ecarte' and 'plafond' not in r) if exc else k=='erreur/serie'
        else:
            p=(X(str(e['loyer']))*v[f]/v[g]).quantize(X('.01'),ROUND_HALF_UP)
            ok=X(str(r.get('plafond')))==p and (r['etat']=='ecarte')==exc and r['fin']==f and r['base']==g; n+=1; var+='variante' in r
    if not ok: bad+=1; print(e,r) if bad<6 else 0
print('cas',len(C),'montants comparés',n,'écarts',bad,'variantes',var,et)
