/* لمسات الواجهة: بطاقات اللاعبين (أفاتار + اسم + دائرة اختيار) و«صح» الكبيرة لما أحد يجاوب صح */
(function(){
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/* كل زر اسم لاعب (.pbtn فيه data-p أو data-ip) يصير بطاقة لاعب؛ وأزرار الكلمات تاخذ نفس الستايل بدون أفاتار */
function dress(b,k){
  if(b.dataset.ui)return;b.dataset.ui=1;b.style.setProperty('--i',k);
  const name=b.textContent.trim();
  const who=b.hasAttribute('data-p')||b.hasAttribute('data-ip');
  b.innerHTML=(who?`<span class="av" style="--h:${hue(name)}">${name.replace(/^ال(?=..)/,'').charAt(0).replace(/[<>&"]/g,'')}</span>`:'')+
    `<span class="pn">${b.innerHTML}</span><span class="rd">${TICK}</span>`;
  if(who)b.classList.add('pl');
  if(b.classList.contains('dead'))b.querySelector('.pn').insertAdjacentHTML('beforeend','<small>خرج من اللعبة</small>');
}
function scan(root){if(root.nodeType!==1)return;
  const g=root.matches&&root.matches('.pgrid,.guess')?[root]:[...root.querySelectorAll('.pgrid,.guess')];
  g.forEach(grid=>[...grid.querySelectorAll('.pbtn')].forEach(dress))}
function start(){scan(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);

/* «صح!» الكبيرة: ميدالية ذهبية تنرسم فيها علامة صح، مع شرار يطلع حواليها.
   quick=true نسخة أسرع وأصغر للألعاب السريعة (لا تقولها) */
let cur=null;
window.okBurst=function(sub='',opt={}){
  const quick=!!opt.quick;if(cur)cur.remove();
  const el=document.createElement('div');el.className='okfx'+(quick?' quick':'');
  let sp='';for(let i=0;i<14;i++)sp+=`<i style="--a:${i*360/14+(i%2?8:0)}deg;--d:${i%2?.9:1.15}"></i>`;
  el.innerHTML=`<div class="okhalo"></div><div class="okmed"><div class="okspark">${sp}</div>
    <svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="okg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffcf5c"/><stop offset="1" stop-color="#c47a12"/></linearGradient>
    <radialGradient id="okf" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#2fd38a"/><stop offset=".7" stop-color="#0d7a53"/><stop offset="1" stop-color="#064a35"/></radialGradient></defs>
    <circle class="okfill" cx="60" cy="60" r="50"/><circle class="okring" cx="60" cy="60" r="53"/><path class="oktick" d="M37 62l15.5 15.5L84 45"/></svg></div>
    <b class="oktxt">صح!</b>${sub?`<small class="oksub">${sub}</small>`:''}`;
  document.body.appendChild(el);cur=el;
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();if(cur===el)cur=null},380)},quick?650:1250);
};
})();
