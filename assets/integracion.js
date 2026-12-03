// Vista integrada: une las 3 partes sin duplicar código.
// Los offsets históricos conservan los índices que usan graficas.js y notas.js.
const parts = [
  "Expositora_1_Diapositivas_01-04.html",
  "Expositora_2_Diapositivas_05-08.html",
  "Expositora_3_Diapositivas_09-12.html",
];
const names = [
  "DATOS Y PROBLEMA",
  "EDA Y MODELOS",
  "RESULTADOS Y LIMITACIONES",
];
const counts = [12, 4, 5];
const offsets = [0, 4, 8];
const frame = document.getElementById("viewer");
let slide = 0,
  part = -1,
  pending = null;
const total = () => counts.reduce((a, b) => a + b, 0);
const start = (p) => counts.slice(0, p).reduce((a, b) => a + b, 0);
function locate(i) {
  let p = 0;
  while (p < counts.length - 1 && i >= start(p) + counts[p]) p++;
  return p;
}
function childMsg(message) {
  if (frame.contentWindow) frame.contentWindow.postMessage(message, "*");
}
function updateUI() {
  const p = locate(slide);
  document.getElementById("position").textContent =
    String(slide + 1).padStart(2, "0") + " / " + total();
  document.getElementById("topic").textContent = "";
  document.getElementById("person").textContent = "";
  document.getElementById("bar").style.width =
    ((slide + 1) / total()) * 100 + "%";
  document.getElementById("prev").disabled = slide === 0;
  document.getElementById("next").disabled = slide === total() - 1;
}
function go(i) {
  slide = Math.max(0, Math.min(total() - 1, i));
  const dest = locate(slide),
    local = slide - start(dest);
  updateUI();
  if (dest !== part) {
    part = dest;
    pending = local;
    frame.src = parts[dest];
  } else if (pending !== null) {
    pending = local;
  } else childMsg({ kind: "ml-goto", local });
}
function step(d) {
  go(slide + d);
}
frame.addEventListener("load", () => {
  const requested = pending === null ? slide - start(part) : pending;
  pending = null;
  childMsg({ kind: "ml-goto", local: requested });
});
window.addEventListener("message", (event) => {
  if (event.source !== frame.contentWindow) return;
  const msg = event.data || {};
  if (pending === null && msg.kind === "ml-state" && part >= 0) {
    const local = Number.isInteger(msg.local)
      ? msg.local
      : msg.slide - offsets[part] - 1;
    if (
      Number.isInteger(msg.count) &&
      msg.count > 0 &&
      Number.isInteger(msg.local)
    )
      counts[part] = msg.count;
    if (Number.isInteger(local) && local >= 0 && local < counts[part]) {
      slide = start(part) + local;
      updateUI();
    }
  }
  if (
    pending === null &&
    msg.kind === "ml-boundary" &&
    Number.isInteger(msg.delta)
  ) {
    step(msg.delta);
  }
});
document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) ||
        ((e.key === ' ' || e.key === 'Enter') && e.target.tagName === 'BUTTON')) return;

    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        step(1);
    }

    if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        step(-1);
    }

    if (e.key.toLowerCase() === 'n') childMsg({kind:'ml-notes'});
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(total()-1);
});

go(0);