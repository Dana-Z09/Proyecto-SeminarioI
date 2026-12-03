import json,re,os,html,base64,math
from bs4 import BeautifulSoup
from pathlib import Path
from plotly.offline import get_plotlyjs
EDA=json.load(open('/mnt/data/EDA_Proyecto_ML(1).ipynb'))['cells']
MOD=json.load(open('/mnt/data/Modelos_Proyecto_ML(3).ipynb'))['cells']

def otext(c):
 return '\n'.join(''.join(o.get('text',[]) or o.get('data',{}).get('text/plain',[])) for o in c.get('outputs',[]))

def get_table(nb,i,index=0):
 arr=[]
 for o in nb[i].get('outputs',[]):
  ht=''.join(o.get('data',{}).get('text/html',[]))
  soup=BeautifulSoup(ht,'html.parser')
  for tb in soup.find_all('table'):
   rows=[[x.get_text(' ',strip=True) for x in tr.select('th,td')] for tr in tb.select('tbody tr')]
   heads=[x.get_text(' ',strip=True) for x in tb.select('thead tr:last-child th')]
   if rows:arr.append((heads,rows))
 return arr[index]

def num(v):
 if v is None:return None
 s=re.sub(r'[^0-9.,+-]','',str(v)).replace(',','')
 return float(s) if s not in ('','+','-') else None

heads,revrows=get_table(EDA,78)
_,actrows=get_table(EDA,81)
monthly=[]
for r,a in zip(revrows,actrows):
 if r[1]!=a[1]:raise Exception('month mismatch')
 if not ('2010-' in r[1] or '2011-' in r[1]) or r[1].endswith('-12'):continue
 monthly.append({'month':r[1],'revenue':num(r[2]),'invoices':num(a[2]),'clients':num(a[3])})
# Extract sensitivity chart exactly: traces data embedded as JSON in the Plotly.newPlot call
h=''.join(EDA[232]['outputs'][0]['data']['text/html'])
p=h.index('Plotly.newPlot('); i=h.index('[',p); traces,_=json.JSONDecoder().raw_decode(h[i:]);
assert len(traces)>=6
sensitivity=[]
for j,exp in enumerate(['S1 - 1/1','S2 - 2/1','S3 - 3/1','S4 - 2/2']):
 sensitivity.append({'scenario':exp,'short':exp.split(' - ')[1], 'history':[1,2,3,2][j], 'horizon':[1,1,1,2][j], 'prevalence':[.3740,.3444,.3222,.5260][j],
  'LR':{'roc':traces[0]['y'][j],'ap':traces[2]['y'][j],'lift':traces[4]['y'][j]},
  'RF':{'roc':traces[1]['y'][j],'ap':traces[3]['y'][j],'lift':traces[5]['y'][j]}})
_,modelrows=get_table(MOD,97)
algos=[]
for r in modelrows:
 algos.append({'name':r[1],'f1':num(r[2]),'precision':num(r[4]),'recall':num(r[5]),'roc':num(r[6]),'ap':num(r[7])})
_,testrows=get_table(MOD,138)
test_metrics=[]
for r in testrows:
 test_metrics.append({'name':r[1],'accuracy':num(r[2]),'f1':num(r[3]),'precision':num(r[4]),'recall':num(r[5]),'roc':num(r[6]),'ap':num(r[7])})
_,pimp_rows=get_table(MOD,157)
importance=[{'name':r[1],'apdrop':num(r[2]),'sd':num(r[3])} for r in pimp_rows]
_,prof_rows=get_table(MOD,161)
profiles=[{'name':r[1], 'count':int(num(r[2])), 'observed':num(r[3]),'predicted':num(r[4]),'f1':num(r[5]),'precision':num(r[6]),'recall':num(r[7]),'fp':int(num(r[8])),'fn':int(num(r[9])),'fpr':num(r[10]),'fnr':num(r[11])} for r in prof_rows]
_,season_rows=get_table(MOD,25,1)
quarters=[{'label':r[0],'n':int(num(r[1])),'rate':num(r[3])} for r in season_rows]
_,month_perf_rows=get_table(MOD,145)
monthly_test=[{'month':r[1],'name':r[2],'n':int(num(r[3])),'prev':num(r[4]),'f1':num(r[6]),'precision':num(r[7]),'recall':num(r[8]),'roc':num(r[9]),'ap':num(r[10])} for r in month_perf_rows]
_,monthcal_rows=get_table(MOD,149,1)
cal_month=[{'month':r[1], 'split':r[2], 'n':int(num(r[3])),'actual':num(r[4]),'predicted':num(r[5])} for r in monthcal_rows]
_,cm_rows=get_table(MOD,143)
confusions=[{'name':r[1],'tp':int(num(r[2])),'fn':int(num(r[3])),'fp':int(num(r[4])),'tn':int(num(r[5]))} for r in cm_rows]
D={'monthly':monthly,'sensitivity':sensitivity,'algorithms':algos,'test_metrics':test_metrics,'importance':importance,'profiles':profiles,'quarters':quarters,'monthly_test':monthly_test,'calibration_month':cal_month,'confusions':confusions}
print('DATA validated', {k:len(v) for k,v in D.items()}); print('sensitivity',sensitivity);print('quarters',quarters)

# Read the actual approved script; preserve full speaker prose as presenter notes.
script=Path('/mnt/data/Pasted markdown(7).md').read_text(encoding='utf-8')
parts=re.split(r'(?m)^### Diapositiva (\d+)\. ([^\n]+)\n',script)
notes={}
for ix in range(1,len(parts),3):
 n=int(parts[ix]);txt=parts[ix+2].split('\n---',1)[0]
 txt=re.split(r'(?m)^## EXPOSITORA',txt)[0].strip()
 paragraphs=[p.strip() for p in re.split(r'\n\s*\n',txt) if p.strip()]
 if paragraphs and re.fullmatch(r'\*[^*]+\*',paragraphs[0]):paragraphs=paragraphs[1:]
 if n==12:
  paragraphs=[p.replace('Además, identificamos limitaciones de independencia y posibles mejoras en las ventanas temporales, que deberían estudiarse sobre nuevos períodos.','Además, la dependencia entre observaciones, las consultas exploratorias previas del conjunto de prueba y la sensibilidad a las ventanas temporales evidenciaron la necesidad de evaluar el modelo sobre nuevos períodos independientes.') for p in paragraphs]
 notes[n]='\n\n'.join(paragraphs)
print('notes',list(notes))
Path('/mnt/data/ml_datos_extraidos.json').write_text(json.dumps(D,ensure_ascii=False,indent=2),encoding='utf8')
# Main HTML template read separately
ht=Path('/mnt/data/ml_plantilla.html').read_text(encoding='utf8')
ht=ht.replace('/*__PLOTLYJS__*/',get_plotlyjs())
ht=ht.replace('/*__MODEL_DATA__*/',json.dumps(D,ensure_ascii=False,separators=(',',':')))
ht=ht.replace('/*__SPEAKER_NOTES__*/',json.dumps(notes,ensure_ascii=False,separators=(',',':')))
Path('/mnt/data/Presentacion_ML_Interactiva.html').write_text(ht,encoding='utf8')
print('WROTE',os.path.getsize('/mnt/data/Presentacion_ML_Interactiva.html'),'bytes')
