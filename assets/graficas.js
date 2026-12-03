// Visualizaciones compartidas por todas las partes.
// Los datos viven en datos.js y el guion en notas.js.
const PART_OFFSET = window.ML_EXPOSITORA.offset;
if (window !== window.parent) document.documentElement.classList.add('embedded');
const C=['#35d6ba','#8aa9dc','#f3b75d'];
let current=0;
const slides=[...document.querySelectorAll('.slide')];
const el=id=>document.getElementById(id);
const fmt=x=>Number(x).toLocaleString('es-ES',{maximumFractionDigits:4});

// Configuración y dibujo de cualquier gráfica Plotly
function chart(id,traces,extra={}){const layout={paper_bgcolor:'transparent',plot_bgcolor:'transparent',font:{color:'#e6eef7',size:13},margin:{l:55,r:15,t:20,b:65},colorway:C,legend:{orientation:'h',y:-.25},xaxis:{gridcolor:'#2a4059',automargin:true},yaxis:{gridcolor:'#2a4059',automargin:true,rangemode:'tozero'},...extra};Plotly.react(id,traces,layout,{responsive:true,displaylogo:false,displayModeBar:false});}

// Construye una serie de barras
function bar(x,y,name,color=C[0]){return {type:'bar',x,y,name,marker:{color},hovertemplate:'%{x}: %{y:.4g}<extra>'+name+'</extra>'}}

// Destaca el selector activado
function active(b){if(!b)return;[...b.parentNode.querySelectorAll('button')].forEach(x=>x.classList.toggle('active',x===b))}

// Interacción de la serie de estacionalidad
function season(k,b){active(b);const labels={revenue:'Ingresos brutos (£)',invoices:'Facturas',clients:'Clientes activos'};chart('season',[{type:'scatter',mode:'lines+markers',x:D.monthly.map(r=>r.month),y:D.monthly.map(r=>r[k]),name:labels[k],line:{color:C[0],width:3},hovertemplate:'%{x}<br>%{y:,.0f}<extra></extra>'}],{yaxis:{title:labels[k],gridcolor:'#2a4059',rangemode:'tozero'}})}

// Comparación de algoritmos
function compare(k,b){active(b);if(k==='cv'){let a=D.algorithms.filter(r=>!r.name.toLowerCase().includes('dummy')&&!r.name.toLowerCase().includes('baseline'));chart('compare',[bar(a.map(r=>r.name),a.map(r=>r.ap),'AP CV')],{yaxis:{range:[0,0.7],gridcolor:'#2a4059'},margin:{l:45,r:10,t:15,b:110}})}else chart('compare',[bar(['Random Forest','Regresión logística'],[.6140,.6116],'AP validación')],{yaxis:{range:[0,.7],gridcolor:'#2a4059'}})}

// Resultados de prueba y desempeño por mes
function test(k,b){active(b);if(k==='monthly'){const names=[...new Set(D.monthly_test.map(r=>r.name))];chart('test',names.map((n,i)=>{let a=D.monthly_test.filter(r=>r.name===n);return {type:'scatter',mode:'lines+markers',x:a.map(r=>r.month),y:a.map(r=>r.ap),name:n,line:{color:C[i],width:3}}}),{yaxis:{range:[0,1],gridcolor:'#2a4059'}})}else{let keys=['ap','roc','recall','precision','accuracy','f1'];chart('test',D.test_metrics.slice(0,2).map((r,i)=>bar(['AP','ROC-AUC','Recall','Precisión','Exactitud','F1'],keys.map(k=>r[k]),r.name,C[i])),{barmode:'group',yaxis:{range:[0,1],gridcolor:'#2a4059'}})}}

// Matrices de confusión
function cm(){let r=D.confusions[+el('cmselect').value];chart('cm',[{type:'heatmap',z:[[r.tn,r.fp],[r.fn,r.tp]],x:['Pred. 0','Pred. 1'],y:['Real 0','Real 1'],colorscale:[[0,'#20364d'],[1,'#35d6ba']],showscale:false,hovertemplate:'%{y} · %{x}: %{z}<extra></extra>'}],{yaxis:{autorange:'reversed'},annotations:[[r.tn,r.fp],[r.fn,r.tp]].flatMap((row,i)=>row.map((v,j)=>({x:['Pred. 0','Pred. 1'][j],y:['Real 0','Real 1'][i],text:String(v),showarrow:false,font:{size:22,color:'#fff'}})))})}

// Pestañas de confiabilidad y limitaciones
function limits(k,b){active(b);el('limcontrols').innerHTML='';let t=el('limtext');if(k==='profile'){chart('limits',[bar(D.profiles.map(r=>r.name),D.profiles.map(r=>100*r.fnr),'Falsos negativos %'),bar(D.profiles.map(r=>r.name),D.profiles.map(r=>100*r.fpr),'Falsos positivos %',C[2])],{barmode:'group',yaxis:{range:[0,100],ticksuffix:'%',gridcolor:'#2a4059'}});t.innerHTML='<div class="big">60,55 %</div><p>Recompras reales no detectadas entre ocasionales.</p><div class="metric warn">92,85 %</div><p>Falsos positivos entre recurrentes que no recompraron.</p>'}else if(k==='cal'){chart('limits',[bar(['Observada','Probabilidad media'],[40.82,34.85],'Recompra (%)')],{yaxis:{range:[0,100],ticksuffix:'%',gridcolor:'#2a4059'}});t.innerHTML='<div class="big warn">−5,97 pp</div><p>Subestimación promedio de la probabilidad en prueba.</p>'}else if(k==='importance'){let a=[...D.importance].reverse();chart('limits',[{type:'bar',orientation:'h',y:a.map(r=>r.name),x:a.map(r=>r.apdrop),error_x:{type:'data',array:a.map(r=>r.sd)},marker:{color:C[0]},hovertemplate:'%{y}: %{x:.4f}<extra></extra>'}],{margin:{l:140,r:20,t:10,b:45},xaxis:{title:'Caída de AP por permutación',gridcolor:'#2a4059'}});t.innerHTML='<div class="metric accent">Días de compra</div><p>Mayor contribución predictiva por permutación.</p><div class="metric">Gasto histórico</div><p>Segunda característica más importante.</p>'}else{el('limcontrols').innerHTML='<select onchange="sens(this.value)"><option value="roc">ROC-AUC</option><option value="ap">Average Precision</option><option value="lift">AP / prevalencia</option></select>';sens('roc');t.innerHTML='<h2>Experimento posterior</h2><p>3/1: mayor ROC-AUC y AP/prevalencia.</p><p>2/1: mayor AP entre horizontes mensuales.</p><p class="warn">2/2 cambia el evento objetivo: prevalencia 52,60 % frente a 34,44 % en 2/1.</p><small>Historial / horizonte en meses. No justificó la elección inicial.</small>'}}

// Comparación de ventanas temporales
function sens(k){chart('limits',['LR','RF'].map((n,i)=>bar(D.sensitivity.map(r=>r.short),D.sensitivity.map(r=>r[n][k]),n,C[i])),{barmode:'group',yaxis:{range:[0,k==='lift'?2.1:1],gridcolor:'#2a4059'}})}

// Dibuja los gráficos de la diapositiva seleccionada
function draw(i){switch(i){case 1:chart('clean',[bar(['Originales','Válidas'],[1067371,788128],'Líneas')]);break;case 2:chart('spend',[bar(['Media','Mediana'],[2926.13,860.26],'£')]);break;case 3:chart('gaps',[{type:'pie',labels:['≤ 60 días','> 60 días'],values:[75.06,24.94],hole:.65,marker:{colors:C},textinfo:'percent',hovertemplate:'%{label}: %{value:.2f}%<extra></extra>'}],{margin:{l:0,r:0,t:0,b:35},legend:{orientation:'h',y:-.05}});break;case 4:season('revenue');chart('quarter',[bar(D.quarters.map(r=>r.label),D.quarters.map(r=>r.rate*100),'Recompra %')],{yaxis:{range:[0,50],ticksuffix:'%',gridcolor:'#2a4059'}});break;case 7:chart('features',[bar(['RFM','9 características'],[.5629,.5812],'AP')],{yaxis:{range:[0,.7],gridcolor:'#2a4059'}});compare('cv');break;case 8:test('all');cm();break;case 9:chart('top',[bar(['Regresión logística','Frecuencia'],[69.81,67.59],'Precision@20 %')],{yaxis:{range:[0,100],ticksuffix:'%',gridcolor:'#2a4059'}});chart('ci',[{type:'scatter',mode:'markers',x:[2.22],y:['Diferencia'],error_x:{type:'data',symmetric:false,array:[2.4],arrayminus:[2.03]},marker:{size:13,color:C[0]}}],{xaxis:{range:[-1,6],title:'Puntos porcentuales',zeroline:true,gridcolor:'#2a4059'},margin:{l:80,r:15,t:15,b:45}});break;case 10:limits('profile',el('limtabs').firstElementChild);break;}}
