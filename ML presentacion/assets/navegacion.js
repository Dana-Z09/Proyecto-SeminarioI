// Navegación por diapositivas y comunicación con index.html.


// Activa una diapositiva local y actualiza el contador y el gráfico
function show(){slides.forEach((s,i)=>s.classList.toggle('active',i===current));el('speaker').textContent=window.ML_EXPOSITORA.label;el('counter').textContent=`${current+PART_OFFSET+1} / ${PART_OFFSET+slides.length}`;el('progress').style.width=(current+1)/slides.length*100+'%';el('prev').disabled=current===0;el('next').disabled=current===slides.length-1;el('notes').textContent=NOTES[current+PART_OFFSET+1]||'';el('deck').scrollTop=0;requestAnimationFrame(()=>draw(current+PART_OFFSET));if(window!==window.parent)window.parent.postMessage({kind:'ml-state',slide:current+PART_OFFSET+1},'*');}

// Pasa a otra diapositiva y notifica a index.html al cruzar de expositora
function go(d){let target=current+d;if(target<0||target>=slides.length){if(window!==window.parent)window.parent.postMessage({kind:'ml-boundary',delta:d},'*');return;}current=target;show()}

// Muestra u oculta el guion hablado
function toggleNotes(){el('notes').hidden=!el('notes').hidden}document.addEventListener('keydown',e=>{if(['SELECT','INPUT','BUTTON'].includes(e.target.tagName))return;if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();go(1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(-1)}if(e.key.toLowerCase()==='n')toggleNotes();if(e.key==='Home'){current=0;show()}if(e.key==='End'){current=slides.length-1;show()}});window.addEventListener('message',event=>{if(event.source!==window.parent)return;const msg=event.data||{};if(msg.kind==='ml-goto'&&Number.isInteger(msg.local)){current=Math.max(0,Math.min(slides.length-1,msg.local));show()}if(msg.kind==='ml-nav'&&Number.isInteger(msg.delta))go(msg.delta);if(msg.kind==='ml-notes')toggleNotes()});
show();
