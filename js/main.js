// Таймер до 12.02.2027, 00:00 (месяц в JS с нуля: 1 = февраль)
var TARGET = new Date(2027, 1, 12, 0, 0, 0);
var el = {d:document.getElementById('d'),h:document.getElementById('h'),m:document.getElementById('m'),s:document.getElementById('s')};
function pad(n){return String(n).padStart(2,'0')}
function tick(){
  var diff = TARGET - new Date();
  if (diff <= 0){ document.body.classList.add('expired'); return false; }
  var t = Math.floor(diff/1000);
  el.d.textContent = pad(Math.floor(t/86400));
  el.h.textContent = pad(Math.floor(t%86400/3600));
  el.m.textContent = pad(Math.floor(t%3600/60));
  el.s.textContent = pad(t%60);
  return true;
}
if (tick()){ var id = setInterval(function(){ if(!tick()) clearInterval(id); }, 1000); }
