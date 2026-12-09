/* لمسات الواجهة: بطاقات اللاعبين (أفاتار + اسم + دائرة اختيار) و«صح» الكبيرة لما أحد يجاوب صح */
(function(){
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/* كل زر اسم لاعب (.pbtn فيه data-p أو data-ip) يصير بطاقة لاعب؛ وأزرار الكلمات تاخذ نفس الستايل بدون أفاتار */
function dress(b,k){
  if(b.dataset.ui)return;b.dataset.ui=1;b.style.setProperty('--i',k);
  const name=b.textContent.trim();
  const who=b.hasAttribute('data-p')||b.hasAttribute('data-ip');
  b.innerHTML='<span class="pcx">'+(who?`<span class="av" style="--h:${hue(name)}">${name.replace(/^ال(?=..)/,'').charAt(0).replace(/[<>&"]/g,'')}</span>`:'')+
    `<span class="pn">${b.innerHTML}</span><span class="rd">${TICK}</span></span>`;
  if(who)b.classList.add('pl');
  if(b.classList.contains('dead'))b.querySelector('.pn').insertAdjacentHTML('beforeend','<small>خرج من اللعبة</small>');
}
function scan(root){if(root.nodeType!==1)return;
  const g=root.matches&&root.matches('.pgrid,.guess')?[root]:[...root.querySelectorAll('.pgrid,.guess')];
  g.forEach(grid=>{const bs=[...grid.querySelectorAll('.pbtn')];bs.forEach(dress);
    /* عدد الأعمدة عشان الصفوف تكون متوازنة وما تبقى بطاقة لحالها */
    const n=bs.length;grid.style.setProperty('--cc',[1,1,2,3,2,3,3,4,4,3,5,4,4][n]||5)})}
function start(){scan(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);

/* الإعلانات الكبيرة وسط الشاشة: ميدالية بإطار ذهبي ينرسم، والشكل اللي داخلها ينرسم بعده، وشرار يطلع حواليها.
   ok = صح (أخضر وعلامة صح) · no = خطأ (أحمر وإكس) · steal = سرقة (بنفسجي وقناع حرامي)
   quick=true نسخة أسرع وأصغر للألعاب السريعة */
const KIND={
  ok:{t:'صح!',c:['#2fd38a','#0d7a53','#064a35'],d:['M37 62l15.5 15.5L84 45']},
  no:{t:'خطأ',c:['#ff5f7e','#b3183c','#5c0a1f'],d:['M43 43l34 34','M77 43L43 77']},
  steal:{t:'سرقة!',c:['#a77bff','#5b2fc9','#260e63'],
    d:['M22 54c0-5 4-8.5 9-8.5h58c5 0 9 3.5 9 8.5v7c0 13-8.5 21-18.5 21-8 0-13.5-4.5-19.5-12.5-6 8-11.5 12.5-19.5 12.5C30.5 82 22 74 22 61z','M38 61.5c4-3.6 10-3.6 13.5.6M82 61.5c-4-3.6-10-3.6-13.5.6','M98 52l9-5M98 58l9 2']}
};
let cur=null;
function burst(kind,sub='',opt={}){
  const K=KIND[kind],quick=!!opt.quick;if(cur)cur.remove();
  const el=document.createElement('div');el.className=`okfx k-${kind}`+(quick?' quick':'');
  let sp='';if(kind!=='no')for(let i=0;i<14;i++)sp+=`<i style="--a:${i*360/14+(i%2?8:0)}deg;--d:${i%2?.9:1.15}"></i>`;
  el.innerHTML=`<div class="okhalo"></div><div class="okmed"><div class="okspark">${sp}</div>
    <svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="okg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffcf5c"/><stop offset="1" stop-color="#c47a12"/></linearGradient>
    <radialGradient id="okf-${kind}" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="${K.c[0]}"/><stop offset=".7" stop-color="${K.c[1]}"/><stop offset="1" stop-color="${K.c[2]}"/></radialGradient></defs>
    <circle class="okfill" cx="60" cy="60" r="50" fill="url(#okf-${kind})"/><circle class="okring" cx="60" cy="60" r="53"/>
    ${K.d.map((d,i)=>`<path class="oktick" pathLength="1" style="animation-delay:${(quick?.12:.3)+i*(quick?.1:.14)}s" d="${d}"/>`).join('')}</svg></div>
    <b class="oktxt">${opt.title||K.t}</b>${sub?`<small class="oksub">${sub}</small>`:''}`;
  document.body.appendChild(el);cur=el;
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();if(cur===el)cur=null},380)},quick?(kind==='ok'?750:1000):(kind==='ok'?1250:1500));
}
window.okBurst=(sub,opt)=>burst('ok',sub,opt);
window.noBurst=(sub,opt)=>burst('no',sub,opt);
window.stealBurst=(sub,opt)=>burst('steal',sub,opt);
})();
