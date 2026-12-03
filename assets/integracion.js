// Vista integrada: une las 3 partes sin duplicar código.
// Estos archivos deben permanecer JUNTOS en la misma carpeta.
const parts=['Expositora_1_Diapositivas_01-04.html','Expositora_2_Diapositivas_05-08.html','Expositora_3_Diapositivas_09-12.html'];
const names=['DATOS Y PROBLEMA','EDA Y MODELOS','RESULTADOS Y LIMITACIONES'];
const frame=document.getElementById('viewer');
let slide=0,part=-1,pending=null;
function childMsg(message){if(frame.contentWindow)frame.contentWindow.postMessage(message,'*')}
function updateUI(){document.getElementById('position').textContent=String(slide+1).padStart(2,'0')+' / 12';document.getElementById('topic').textContent='EXPOSITORA '+(Math.floor(slide/4)+1)+' · '+names[Math.floor(slide/4)];document.getElementById('person').textContent='EXPOSITORA '+(Math.floor(slide/4)+1)+' · '+(Math.floor(slide/4)*4+1)+'—'+(Math.floor(slide/4)*4+4);document.getElementById('bar').style.width=((slide+1)/12*100)+'%';document.getElementById('prev').disabled=slide===0;document.getElementById('next').disabled=slide===11;}
function go(i){slide=Math.max(0,Math.min(11,i));const dest=Math.floor(slide/4);updateUI();if(dest!==part){part=dest;pending=slide%4;frame.src=parts[dest];}else if(pending!==null){pending=slide%4;}else childMsg({kind:'ml-goto',local:slide%4});}
function step(d){go(slide+d)}
frame.addEventListener('load',()=>{const requested=pending===null?slide%4:pending;pending=null;childMsg({kind:'ml-goto',local:requested});});
window.addEventListener('message',event=>{if(event.source!==frame.contentWindow)return;const msg=event.data||{};
if(pending===null&&msg.kind==='ml-state'&&Number.isInteger(msg.slide)&&msg.slide>=1&&msg.slide<=12&&Math.floor((msg.slide-1)/4)===part){slide=msg.slide-1;updateUI()}
if(msg.kind==='ml-boundary'&&Number.isInteger(msg.delta)){step(msg.delta)}});
document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target.tagName))return;if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();step(1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}if(e.key.toLowerCase()==='n')childMsg({kind:'ml-notes'});if(e.key==='Home')go(0);if(e.key==='End')go(11)});
go(0);
