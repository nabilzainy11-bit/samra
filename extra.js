/* ===== شاشة البداية + الإعدادات + المتجر + ألعاب المتجر ===== */

/* ---------- الملكية ورمز المشرف ---------- */
const hashCode=s=>{let x=5381;for(const c of s.trim().toUpperCase())x=((x*33)^c.charCodeAt(0))>>>0;return x};
const ADMIN_H=2984447432;   // بصمة رمز المشرف (الرمز نفسه مو مكتوب هنا)
const ADMIN_OFF_H=2980659119;   // بصمة رمز إيقاف وضع المشرف
const isAdmin=()=>store.get('admin',false);
// الدفع موقّف مبدئيًا: كل الألعاب مجانية والمتجر مخفي. لإرجاع الدفع: خلّها false
const FREE_MODE=true;
function owns(id){return FREE_MODE||isAdmin()||store.get('owned',[]).includes(id)}
if(FREE_MODE)document.body.classList.add('free');
// في المتصفح العادي ما نقدر نسكّر الصفحة، فزر الخروج يطلع بس لما تكون اللعبة مفتوحة كبرنامج
if(location.protocol!=='file:'&&!matchMedia('(display-mode: standalone)').matches&&!matchMedia('(display-mode: fullscreen)').matches)document.body.classList.add('web');

/* ---------- شاشة البداية ---------- */
(function(){const L=$('#mnLan');[[6,80],[18,140],[30,60],[70,110],[83,50],[94,130]].forEach(([l,h],i)=>{const d=document.createElement('div');d.className='lantern';d.style.left=l+'%';d.style.animationDelay=(-i*.7)+'s';d.innerHTML=`<i style="height:${h}px"></i><b></b>`;L.appendChild(d)})})();
const fsOn=()=>!!document.fullscreenElement;
function toggleFs(){fsOn()?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
function renderQuick(){$('#mnMus').textContent=(MUS.on?'🎵':'🔈')+' الموسيقى';$('#mnMus').classList.toggle('off',!MUS.on);
  $('#mnSfx').textContent=(muted?'🔇':'🔊')+' المؤثرات';$('#mnSfx').classList.toggle('off',muted)}
function setMusic(on){MUS.on=on;store.set('music',on);if(on)musStart();musVol();renderQuick()}
function setSfx(on){muted=!on;store.set('muted',muted);$('#muteBtn').textContent=muted?'🔇 المؤثرات':'🔊 المؤثرات';renderQuick();if(on)sfx.click()}
$('#mnTut').onclick=()=>{sfx.click();openTut()};
$('#mnSet').onclick=openSettings;
$('#mnMus').onclick=()=>setMusic(!MUS.on);
$('#mnSfx').onclick=()=>setSfx(muted);
$('#mnFs').onclick=toggleFs;
window.QUICK=false;
$('#mnStory').onclick=()=>{sfx.click();QUICK=false;go('home')};
$('#mnFast').onclick=()=>{sfx.click();QUICK=true;go('games')};
$('#gBack').onclick=()=>{sfx.click();QUICK=false;go('menu')};
$('#gStore').onclick=()=>{sfx.click();go('store')};
$('#mnExit').onclick=()=>{sfx.click();
  openModal(`<div class="center"><div style="font-size:64px">🚪</div><h2 class="title">تبون تطلعون؟</h2><p class="sub">نتمنى إنكم استانستوا 🌙</p><div class="spacer"></div>
  <div class="row" style="justify-content:center"><button class="btn no" id="exYes">إي، اطلع</button><button class="btn primary" id="exNo">لا، نكمّل</button></div></div>`);
  $('#exNo').onclick=closeModal;
  $('#exYes').onclick=()=>{closeModal();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});window.close();
    setTimeout(()=>{if(!window.closed)toast('اضغط Alt + F4 عشان تقفل البرنامج')},400)}};

/* ---------- صفحة كل الألعاب (بدون انتقالات) ---------- */
const BASE_GAMES=[
  {id:'qa',name:'سؤال وجواب',icon:'🎯',start:'qaSetup',g:'linear-gradient(140deg,#16a093,#08332f)',desc:'فريقين يختارون ٦ فئات، وكل فريق ياخذ من جهته ٢٠٠ و٤٠٠ و٦٠٠.',tags:['فريقين','+٢٠٠ سؤال']},
  {id:'l',name:'خلية الحروف',icon:'🔠',start:'lSetup',g:'linear-gradient(140deg,#e0603a,#4a160a)',desc:'كل حرف سؤال، وكل جواب صح ياخذ خلية.. أول فريق يوصل بين طرفيه يفوز.',tags:['فريقين']},
  {id:'m',name:'المافيا',icon:'🕵️',start:'mSetup',g:'linear-gradient(140deg,#7a4fe0,#1f0e44)',desc:'أدوار سرّية، ليل ونهار، وتصويت.. اكشفوا المافيا قبل لا تسيطر.',tags:['٥ لاعبين أو أكثر']}];
function renderGames(){
  $('#gGrid').innerHTML=[...BASE_GAMES.map(g=>({...g,free:true})),...SHOP].map(g=>{const own=g.free||(!g.soon&&owns(g.id));
    const foot=g.soon?'<span class="stPrice"><small>بتنزل قريبًا</small></span><button class="btn sm" disabled>🔔 قريبًا</button>'
      :own?`<span class="stPrice"><small>${g.free?'مجانية':'مفتوحة'}</small></span><button class="btn primary">▶ العب</button>`
      :`<span class="stPrice">${fmt(g.price)} <small>ر.س</small></span><button class="btn primary">🔒 افتحها</button>`;
    return `<div class="stc ${g.soon?'soon':''}" data-gg="${g.id}" style="cursor:pointer"><div class="stArt" style="--g:${g.g}"><span>${g.icon}</span>${g.soon?'<b class="stBadge soon">قريبًا</b>':own?'':'<b class="stBadge">🔒 مقفلة</b>'}</div>
      <div class="stBody"><h3>${g.name}</h3><div class="stTags">${g.tags.map(t=>`<span>${t}</span>`).join('')}</div><p>${g.desc}</p><div class="stFoot">${foot}</div></div></div>`}).join('');
  $$('[data-gg]').forEach(c=>c.onclick=()=>{const b=BASE_GAMES.find(x=>x.id===c.dataset.gg);if(b){sfx.click();go(b.start)}else gameAct(c.dataset.gg)})}

/* ---------- الإعدادات ---------- */
function openSettings(){sfx.click();
  openModal(`<h2 class="title">⚙️ الإعدادات</h2><p class="sub">كل شي ينحفظ تلقائيًا</p>
  <div class="setl">
    <div class="setr"><b>🎵 الموسيقى</b><span class="toggle ${MUS.on?'on':''}" id="sMus"><i></i></span><input type="range" min="0" max="100" id="sMusV" value="${Math.round(MUSV*100)}"><span class="pct" id="sMusP"></span></div>
    <div class="setr"><b>🔊 المؤثرات الصوتية</b><span class="toggle ${muted?'':'on'}" id="sSfx"><i></i></span><input type="range" min="0" max="100" id="sSfxV" value="${Math.round(SFXV*100)}"><span class="pct" id="sSfxP"></span></div>
    <div class="setr"><b>⛶ ملء الشاشة</b><span class="toggle ${fsOn()?'on':''}" id="sFs"><i></i></span></div>
  </div>
  <div class="center"><button class="btn primary" id="sDone">تم ✓</button></div>`);
  const pct=()=>{$('#sMusP').textContent=ar($('#sMusV').value)+'٪';$('#sSfxP').textContent=ar($('#sSfxV').value)+'٪'};pct();
  $('#sMus').onclick=()=>{setMusic(!MUS.on);$('#sMus').classList.toggle('on',MUS.on)};
  $('#sSfx').onclick=()=>{setSfx(muted);$('#sSfx').classList.toggle('on',!muted)};
  $('#sFs').onclick=()=>{toggleFs();setTimeout(()=>{const t=$('#sFs');if(t)t.classList.toggle('on',fsOn())},400)};
  $('#sMusV').oninput=e=>{MUSV=e.target.value/100;store.set('musVol',MUSV);if(MUSV>0&&!MUS.on){setMusic(true);$('#sMus').classList.add('on')}musVol();pct()};
  $('#sSfxV').oninput=e=>{SFXV=e.target.value/100;store.set('sfxVol',SFXV);pct()};
  $('#sSfxV').onchange=()=>sfx.click();
  $('#sDone').onclick=closeModal}

/* ---------- المتجر ---------- */
const fmt=p=>ar(p.toFixed(2)).replace('.','٫');
function renderStore(){const adm=isAdmin(),bought=store.get('owned',[]);
  $('#stAdmin').innerHTML=adm?`<span>🔓 وضع المشرف مفعّل: كل الألعاب مفتوحة لك ببلاش عشان تجربها</span><button class="btn sm ghost" id="stAdmOff">إلغاء وضع المشرف</button>`:'';
  if(adm)$('#stAdmOff').onclick=()=>{store.set('admin',false);toast('رجعت الألعاب مقفلة 🔒');renderStore()};
  $('#stGrid').innerHTML=SHOP.map(g=>{const own=!g.soon&&owns(g.id);
    const foot=g.soon?'<span class="stPrice"><small>بتنزل قريبًا</small></span><button class="btn sm" disabled>🔔 قريبًا</button>'
      :own?`<span class="stPrice"><small>${bought.includes(g.id)?'مملوكة':'مفتوحة للمشرف'}</small></span><button class="btn primary" data-play="${g.id}">▶ العب</button>`
      :`<span class="stPrice">${fmt(g.price)} <small>ر.س</small></span><button class="btn primary" data-buy="${g.id}">🛒 اشترِ</button>`;
    return `<div class="stc ${g.soon?'soon':''}"><div class="stArt" style="--g:${g.g}"><span>${g.icon}</span>${g.soon?'<b class="stBadge soon">قريبًا</b>':own?'<b class="stBadge own">✓ مفتوحة</b>':'<b class="stBadge">🔒 مقفلة</b>'}</div>
      <div class="stBody"><h3>${g.name}</h3><div class="stTags">${g.tags.map(t=>`<span>${t}</span>`).join('')}</div><p>${g.desc}</p><div class="stFoot">${foot}</div></div></div>`}).join('');
  const paid=SHOP.filter(g=>!g.soon),full=paid.reduce((s,g)=>s+g.price,0),allOwn=paid.every(g=>owns(g.id));
  $('#stBundle').innerHTML=`<div class="stBun"><span class="e">🎁</span><div class="grow1"><h3>باقة كل الألعاب</h3><p>${paid.map(g=>g.icon+' '+g.name).join(' · ')} + كل لعبة جديدة تنزل مستقبلًا</p></div>${allOwn?'<b class="stBadge own" style="position:static;font-size:16px;padding:8px 16px">✓ عندكم كل الألعاب</b>':`<span class="stPrice">${fmt(BUNDLE.price)} <small>ر.س</small> <s>${fmt(full)}</s></span><button class="btn primary" data-buy="all">🛒 اشترِ الباقة</button>`}</div>`;
  $$('[data-play]').forEach(b=>b.onclick=()=>{sfx.click();go(SHOP.find(g=>g.id===b.dataset.play).start)});
  $$('[data-buy]').forEach(b=>b.onclick=()=>buy(b.dataset.buy))}
function buy(id){const g=SHOP.find(x=>x.id===id),all=id==='all';
  openModal(`<div class="center"><div style="font-size:72px">${all?'🎁':g.icon}</div><h2 class="title">${all?'باقة كل الألعاب':g.name}</h2>
  <p class="stPrice" style="margin:4px 0 16px">${fmt(all?BUNDLE.price:g.price)} <small>ر.س</small></p>
  <div class="panel"><b style="font-size:21px">🔒 الدفع بيتوفّر قريبًا</b><p class="sub" style="margin-top:6px">الأسعار الحين مبدئية، وأول ما يتفعّل الدفع تقدرون تشترون من هنا مباشرة.</p></div>
  <div class="spacer"></div><button class="btn primary" id="buyOk">تمام</button></div>`);
  $('#buyOk').onclick=closeModal}
function redeem(){const v=$('#stCodeIn').value,m=$('#stCodeMsg');if(!v.trim())return;
  if(hashCode(v)===ADMIN_H){store.set('admin',true);m.className='stMsg ok';m.textContent='✓ تم تفعيل وضع المشرف.. كل الألعاب صارت مفتوحة لك';$('#stCodeIn').value='';sfx.good();renderStore()}
  else if(hashCode(v)===ADMIN_OFF_H){store.set('admin',false);m.className='stMsg ok';m.textContent='🔒 تم إيقاف وضع المشرف.. الألعاب المدفوعة رجعت مقفلة';$('#stCodeIn').value='';sfx.click();renderStore()}
  else{m.className='stMsg no';m.textContent='✗ الكود غير صحيح';sfx.bad()}}
$('#stCodeBtn').onclick=redeem;$('#stCodeIn').addEventListener('keydown',e=>{if(e.key==='Enter')redeem()});

/* ---------- أدوات مشتركة ---------- */
function segRender(el,vals,cur,label,on){el.innerHTML=vals.map(v=>`<button class="${v===cur?'on':''}" data-v="${v}">${label(v)}</button>`).join('');
  [...el.children].forEach(b=>b.onclick=()=>{on(+b.dataset.v);sfx.click();segRender(el,vals,+b.dataset.v,label,on)})}
function scoreRow(names,sc,turn){return [0,1].map(t=>`<div class="team t${t} ${turn===t?'turn':''}"><span class="turnbadge" style="background:var(--t${t});color:#06201d">دورهم</span><span class="nm">${esc(names[t])}</span><span class="pts">${ar(sc[t])}</span></div>`).join('<div class="vs">ضد</div>')}
function teamWin(names,sc,again){const [a,b]=sc,tie=a===b,w=a>b?0:1;
  showWin({icon:tie?'🤝':'🏆',kicker:tie?'انتهت اللعبة':'والفائز هو..',title:tie?'تعادل!':esc(names[w]),
    body:`<div class="panel" style="width:min(520px,100%);margin:0 auto 20px"><div style="display:flex;justify-content:space-around;gap:16px;font-size:22px;font-weight:700"><span style="color:var(--t0)">${esc(names[0])}: ${ar(a)}</span><span style="color:var(--t1)">${esc(names[1])}: ${ar(b)}</span></div></div>`,again})}

/* ================= 🫣 الدخيل ================= */
let iPlayers=store.get('iplayers',null)||[...store.get('players',[])],iCat='mix',iN=1,IG=null;
function iRender(){
  $('#iChips').innerHTML=iPlayers.map((p,i)=>`<span class="pchip">${esc(p)}<button data-irm="${i}">✕</button></span>`).join('');
  $$('[data-irm]').forEach(b=>b.onclick=()=>{iPlayers.splice(+b.dataset.irm,1);store.set('iplayers',iPlayers);iRender()});
  $('#iCats').innerHTML=[{id:'mix',name:'عشوائي',icon:'🎲'},...INTR_CATS].map(c=>`<button data-icat="${c.id}" class="${iCat===c.id?'on':''}">${c.icon} ${c.name}</button>`).join('');
  $$('[data-icat]').forEach(b=>b.onclick=()=>{iCat=b.dataset.icat;sfx.click();iRender()});
  const n=iPlayers.length,max=Math.max(1,Math.floor((n-1)/3));iN=Math.min(Math.max(1,iN),max);$('#iCount').textContent=ar(iN);
  $('#iStart').disabled=n<4;$('#iHint').textContent=n<4?`تحتاجون ٤ لاعبين على الأقل (عندكم ${ar(n)})`:`${ar(n)} لاعبين · ${ar(iN)} دخيل`}
function iAdd(){const v=$('#iName').value.trim();if(!v)return;if(iPlayers.includes(v)){toast('الاسم موجود');return}
  iPlayers.push(v);store.set('iplayers',iPlayers);$('#iName').value='';sfx.click();iRender();$('#iName').focus()}
$('#iAdd').onclick=iAdd;$('#iName').addEventListener('keydown',e=>{if(e.key==='Enter')iAdd()});
$('#iMinus').onclick=()=>{iN--;iRender()};$('#iPlus').onclick=()=>{iN++;iRender()};
$('#iStart').onclick=()=>{const cat=iCat==='mix'?INTR_CATS[Math.floor(Math.random()*INTR_CATS.length)]:INTR_CATS.find(c=>c.id===iCat);
  const word=cat.w[Math.floor(Math.random()*cat.w.length)],intr=new Set(shuffle(iPlayers.map((_,i)=>i)).slice(0,iN));
  IG={cat,word,ps:iPlayers.map((n,i)=>({name:n,intr:intr.has(i)})),idx:0};go('iReveal');iRvStep()};
function iRvStep(){const p=IG.ps[IG.idx];
  $('#iRvProgress').textContent=`اللاعب ${ar(IG.idx+1)} من ${ar(IG.ps.length)}`;$('#iRvName').innerHTML=`مرّر الجهاز إلى <span style="color:var(--gold)">${esc(p.name)}</span>`;
  $('#iRvCard').classList.remove('flip');const back=$('#iRvBack');
  setTimeout(()=>{back.className='rface back '+(p.intr?'r-mafia':'r-detective');
    back.innerHTML=p.intr?`<div class="ri">🫣</div><h3>أنت الدخيل!</h3><p>ما تعرف الكلمة.. الفئة هي <b>${IG.cat.icon} ${IG.cat.name}</b>. اسمع كلامهم وحاول تعرفها بدون ما تنكشف!</p>`
      :`<div class="ri">${IG.cat.icon}</div><p>الكلمة السرية</p><h3>${IG.word}</h3><p>لا تقولها صريحة.. وانتبه من الدخيل!</p>`},300);
  $('#iRvBtn').textContent='اكشف الكلمة';
  $('#iRvBtn').onclick=()=>{$('#iRvCard').classList.add('flip');sfx.open();$('#iRvBtn').textContent='تمام، خبّها ومرّر ←';
    $('#iRvBtn').onclick=()=>{$('#iRvBtn').onclick=null;$('#iRvCard').classList.remove('flip');sfx.click();
      setTimeout(()=>{IG.idx++;if(IG.idx<IG.ps.length)iRvStep();else{go('iPlay');iAsk()}},450)}}}
function iPairs(){const o=shuffle([...IG.ps.keys()]);return o.map((a,k)=>[a,o[(k+1)%o.length]])}
function iAsk(){$('#iPhase').className='phase day';$('#iPhase').textContent=`${IG.cat.icon} الفئة: ${IG.cat.name}`;IG.pairs=iPairs();IG.pi=0;
  $('#iNarr').innerHTML='🗣️ <b>وقت الأسئلة!</b> كل واحد يسأل سؤال عن الكلمة.. بدون ما يفضحها';
  $('#iBody').innerHTML=timerHTML()+`<div class="tbcard" id="iPair" style="padding:22px 26px"></div><div class="mact"><button class="btn" id="iNext">السؤال التالي ←</button><button class="btn" id="iMore">+٣٠ ثانية</button><button class="btn primary" id="iVote">للتصويت 🗳️</button></div>`;
  const paint=()=>{const [a,b]=IG.pairs[IG.pi%IG.pairs.length];
    $('#iPair').innerHTML=`<p class="sub">السؤال ${ar(IG.pi+1)}</p><div style="font-family:THD;font-weight:700;font-size:clamp(28px,3.4vw,42px);line-height:1.6"><span style="color:var(--gold)">${esc(IG.ps[a].name)}</span> يسأل <span style="color:var(--t0)">${esc(IG.ps[b].name)}</span></div>`};
  paint();$('#iNext').onclick=()=>{IG.pi++;if(IG.pi%IG.pairs.length===0)IG.pairs=iPairs();sfx.click();paint()};
  startTimer(Math.max(120,IG.ps.length*30),()=>toast('خلص الوقت! يلا للتصويت 🗳️'));
  $('#iMore').onclick=()=>TM&&TM.add(30);$('#iVote').onclick=()=>{stopTimer();iVote()}}
function iVote(){$('#iPhase').textContent='🗳️ التصويت';$('#iNarr').innerHTML='🗳️ <b>مين الدخيل؟</b> صوّتوا، واختاروا اللي حصل على أكثر الأصوات';let sel=null;
  $('#iBody').innerHTML=`<div class="pgrid">${IG.ps.map((p,i)=>`<button class="pbtn" data-ip="${i}">${esc(p.name)}</button>`).join('')}</div><div class="mact"><button class="btn primary" id="iOk" disabled>اكشف ←</button></div>`;
  $$('[data-ip]').forEach(b=>b.onclick=()=>{$$('[data-ip]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.ip;$('#iOk').disabled=false;sfx.click()});
  $('#iOk').onclick=()=>iResult(sel)}
function iResult(i){const p=IG.ps[i],intrs=IG.ps.filter(x=>x.intr).map(x=>esc(x.name)).join(' و ');
  if(p.intr){sfx.good();$('#iPhase').textContent='🎯 مسكتوه!';
    const opts=shuffle([IG.word,...shuffle(IG.cat.w.filter(w=>w!==IG.word)).slice(0,5)]);
    $('#iNarr').innerHTML=`<span style="color:var(--gold)">${esc(p.name)}</span> هو الدخيل! 🫣<br><span style="font-size:.7em;color:var(--mute)">بس عنده فرصة أخيرة: لو خمّن الكلمة يفوز هو!</span>`;
    $('#iBody').innerHTML=`<div class="guess">${opts.map(w=>`<button class="pbtn" data-iw="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
    $$('[data-iw]').forEach(b=>b.onclick=()=>{const ok=b.dataset.iw===IG.word;
      iEnd(ok?'intr':'fam',ok?`${esc(p.name)} خمّن الكلمة صح! 😱 كانت «${IG.word}»`:`خمّن «${esc(b.dataset.iw)}».. والكلمة كانت «${IG.word}»`)})}
  else{sfx.bad();iEnd('intr',`${esc(p.name)} طلع بريء 😅 والدخيل كان ${intrs}.. والكلمة «${IG.word}»`)}}
function iEnd(w,body){showWin({icon:w==='fam'?'🏠':'🫣',kicker:'انتهت الجولة!',title:w==='fam'?'فازت العايلة!':'فاز الدخيل!',body:`<p class="sub" style="font-size:22px;margin-bottom:20px">${body}</p>`,again:()=>go('iSetup')})}

/* ================= 🎭 لا تقولها! (تمثيل صامت) ================= */
const TB={time:90,rounds:3,cats:null};let TG=null;
const tbPh=()=>typeof phIs==='function'&&phIs('t');
function tbSetupRender(){segRender($('#tbTime'),[60,90,120],TB.time,v=>ar(v)+' ثانية',v=>TB.time=v);segRender($('#tbRounds'),[2,3,4,5],TB.rounds,v=>ar(v),v=>TB.rounds=v);
  if(!TB.cats)TB.cats=store.get('tbCats',CHARADES.map(c=>c.id)).filter(id=>CHARADES.some(c=>c.id===id));if(!TB.cats.length)TB.cats=CHARADES.map(c=>c.id);
  $('#tbCats').innerHTML=CHARADES.map(c=>`<button class="cat ${TB.cats.includes(c.id)?'sel':''}" data-tc="${c.id}"><span class="ic">${c.icon}</span><span class="nm">${c.name}</span><small class="cn">${ar(c.t.length)} عنوان</small></button>`).join('');
  $('#tbCatN').textContent=`(${ar(TB.cats.length)} من ${ar(CHARADES.length)})`;
  $$('[data-tc]').forEach(b=>b.onclick=()=>{const id=b.dataset.tc;TB.cats=TB.cats.includes(id)?TB.cats.filter(x=>x!==id):[...TB.cats,id];
    if(!TB.cats.length){TB.cats=[id];toast('لازم فئة وحدة على الأقل')}store.set('tbCats',TB.cats);sfx.click();tbSetupRender()})}
const tbDeck=()=>shuffle(CHARADES.filter(c=>TB.cats.includes(c.id)).flatMap(c=>c.t.map(([t,e,k])=>({t,e,k,cat:c.name}))));
$('#tbStart').onclick=()=>{TG={names:[$('#tbT0').value.trim()||'الفريق الأول',$('#tbT1').value.trim()||'الفريق الثاني'],sc:[0,0],turn:0,done:[0,0],deck:tbDeck(),di:0,ai:[0,0],actor:null};go('tPlay');tbReady()};
function tbScores(){$('#tbScores').innerHTML=scoreRow(TG.names,TG.sc,TG.turn)}
/* بوضع الجوالات: الممثل يتغيّر كل دور بين لاعبين الفريق */
function tbActor(t){if(!tbPh())return null;const m=PH.ps.filter(p=>p.team===t);return m.length?m[TG.ai[t]%m.length]:null}
function tbReady(){tbScores();const t=TG.turn,a=TG.actor=tbActor(t);
  $('#tbBody').innerHTML=`<div class="chReady"><div class="chRound">الجولة ${ar(TG.done[t]+1)} من ${ar(TB.rounds)}</div>
    <div class="chMed c${t}">🎭</div><h2>الدور على <b class="c${t}">${esc(TG.names[t])}</b></h2>
    ${a?`<p class="chWho">الممثل: <b>${esc(a.name)}</b> · العنوان بيجيه على جواله</p>`:`<p class="chWho">اختاروا واحد يمثّل، ويوقف قدام فريقه بحيث يشوف الشاشة</p>`}
    <div class="chTips"><span>🤐 ممنوع الكلام</span><span>👀 «${esc(TG.names[1-t])}» يراقبون</span><span>⏳ ${ar(TB.time)} ثانية</span></div>
    <button class="btn primary chGo" id="tbGo">ابدأ الوقت ▶</button></div>`;
  $('#tbGo').onclick=tbTurn;
  if(tbPh())PH.ps.forEach(p=>phSend(p,p===a?{v:'msg',icon:'🎭',title:'دورك تمثّل!',text:'أول ما يبدأ الوقت يجيك العنوان هنا.. مثّله بيدك بدون ولا كلمة'}
    :p.team===t?{v:'msg',icon:'👀',title:'فريقك بيمثّل',text:(a?a.name:'الممثل')+' بيمثّل لكم.. خمّنوا بصوت عالي!'}
    :{v:'msg',icon:'🤐',title:'دور «'+TG.names[t]+'»',text:'راقبوا الممثل: لو تكلّم تنقص عليهم نقطة'}))}
function tbTurn(){TG.got=0;TG.list=[];const t=TG.turn;
  $('#tbBody').innerHTML=`<div class="xturn">يمثّل لـ <b class="c${t}">${esc(TG.names[t])}</b>${TG.actor?` · ${esc(TG.actor.name)}`:''}</div>`+timerHTML()+`<div id="tbCard"></div>
    <div class="tbact"><button class="btn ok" id="tbOk">✔ جابوها</button><button class="btn" id="tbSkip">⏭ تخطّي</button><button class="btn no" id="tbFoul">🤐 تكلّم!</button></div>`;
  $('#tbOk').onclick=()=>tbMark('ok');$('#tbSkip').onclick=()=>tbMark('skip');$('#tbFoul').onclick=()=>tbMark('foul');
  tbCard();startTimer(TB.time,tbEndTurn)}
function tbMark(k){if(!TG||!TG.cur||current!=='tPlay'||!$('#tbCard'))return;const t=TG.turn;
  if(k==='ok'){TG.sc[t]++;TG.got++;sfx.good();okBurst('',{quick:true})}
  else if(k==='foul'){TG.sc[t]--;TG.got--;sfx.bad();noBurst('تكلّم! ناقص نقطة',{quick:true})}else sfx.click();
  TG.list.push([k,TG.cur.t]);tbScores();tbCard()}
function tbCard(){if(TG.di>=TG.deck.length){TG.deck=tbDeck();TG.di=0}const c=TG.cur=TG.deck[TG.di++],a=TG.actor,type=c.k==='s'?'مسلسل':'فيلم';
  const face=`<div class="chFace"><span class="chType">${c.k==='s'?'📺':'🎬'} ${type} · ${esc(c.cat)}</span><div class="chT">${esc(c.t)}</div>${c.e?`<div class="chE">${esc(c.e)}</div>`:''}</div>`;
  $('#tbCard').innerHTML=a?`<div class="chCard ph"><div class="chCover"><i>📱</i><b>العنوان على جوال ${esc(a.name)}</b><small>مثّله بيدك.. ولا كلمة</small></div></div>`
    :`<div class="chCard" id="chHold">${face}<div class="chCover"><i>🎬</i><b>للممثل بس</b><small>اضغط مطوّلًا على البطاقة وشوف العنوان</small></div></div>`;
  const h=$('#chHold');if(h){const on=e=>{e.preventDefault();h.classList.add('show')},off=()=>h.classList.remove('show');
    h.onpointerdown=on;h.onpointerup=h.onpointerleave=h.onpointercancel=off;h.oncontextmenu=e=>e.preventDefault()}
  if(a){phSend(a,{v:'act',title:c.t,sub:c.e,type,kind:c.k,cat:c.cat});
    PH.onAct=(pp,id,val)=>{if(id==='act'&&TG.actor&&pp.pid===TG.actor.pid)tbMark(val?'ok':'skip')}}}
function tbEndTurn(){const t=TG.turn;TG.done[t]++;TG.ai[t]++;TG.cur=null;if(tbPh())PH.onAct=null;
  const ic={ok:'✔',skip:'⏭',foul:'🤐'};
  $('#tbBody').innerHTML=`<div class="chSum"><div class="chRound">خلص الوقت!</div><h2>«${esc(TG.names[t])}» جابوا</h2><div class="big">${ar(Math.max(0,TG.got))}</div>
    <div class="chList">${TG.list.map(([k,x])=>`<span class="${k}">${ic[k]} ${esc(x)}</span>`).join('')||'<span class="skip">ولا عنوان هالمرة</span>'}</div>
    <button class="btn primary" id="tbNext">كمّل ←</button></div>`;
  if(tbPh())PH.ps.forEach(p=>phSend(p,{v:'msg',icon:'⏳',title:'خلص الوقت!',text:`«${TG.names[t]}» جابوا ${ar(Math.max(0,TG.got))} — ${TG.names[0]} ${ar(TG.sc[0])} · ${TG.names[1]} ${ar(TG.sc[1])}`}));
  $('#tbNext').onclick=()=>{if(TG.done[0]>=TB.rounds&&TG.done[1]>=TB.rounds){teamWin(TG.names,TG.sc,()=>go('tSetup'));return}TG.turn=1-TG.turn;tbReady()}}

/* ================= ⚡ صح ولا خطأ ================= */
let FCN=15,FG=null;
function fSetupRender(){segRender($('#fCount'),[10,15,20],FCN,v=>ar(v)+' سؤال',v=>FCN=v)}
$('#fStart').onclick=()=>{FG={names:[$('#fT0').value.trim()||'الفريق الأول',$('#fT1').value.trim()||'الفريق الثاني'],sc:[0,0],qs:shuffle(TF_QS).slice(0,FCN),i:0};go('fPlay');fQ()};
function fScores(hl=-1){$('#fScores').innerHTML=scoreRow(FG.names,FG.sc,hl)}
function fQ(){FG.buzz=-1;fScores();const q=FG.qs[FG.i];
  $('#fBody').innerHTML=`<div class="tfq"><small>المعلومة ${ar(FG.i+1)} من ${ar(FG.qs.length)}</small>${q[0]}</div>
  <div class="buzz"><button class="bz t0" data-bz="0">${esc(FG.names[0])}<br><kbd>L</kbd></button><button class="bz t1" data-bz="1">${esc(FG.names[1])}<br><kbd>A</kbd></button></div>
  <div id="fRes" class="tfres"><span class="sub">مين الأسرع؟ اضغطوا زرّكم! ⚡</span><div class="tbact"><button class="btn sm ghost" id="fSkip">ما أحد يعرف ⏭</button></div></div>`;
  $$('[data-bz]').forEach(b=>b.onclick=()=>fBuzz(+b.dataset.bz));
  $('#fSkip').onclick=()=>{FG.buzz=2;$$('.bz').forEach(b=>b.classList.add('lose'));noBurst("ما أحد جاوب");fReveal(null,-1)}}
function fBuzz(t){if(!FG||FG.buzz!==-1||current!=='fPlay')return;FG.buzz=t;tone(880,.15,'square',.12);tone(1320,.2,'square',.1,.08);
  $$('.bz').forEach((b,k)=>b.classList.add(k===t?'hit':'lose'));fScores(t);
  $('#fRes').innerHTML=`<b style="color:var(--t${t})">${esc(FG.names[t])}</b> ضغطوا أول! وش جوابكم؟<div class="tbact"><button class="btn ok" data-fa="1">✔ صح</button><button class="btn no" data-fa="0">✖ خطأ</button></div>`;
  $$('[data-fa]').forEach(b=>b.onclick=()=>{const q=FG.qs[FG.i],right=(b.dataset.fa==='1')===q[1],gets=right?t:1-t;FG.sc[gets]++;right?(sfx.good(),okBurst(`نقطة لـ ${esc(FG.names[gets])}`)):(sfx.bad(),noBurst(`النقطة لـ ${esc(FG.names[gets])}`));fScores(gets);fReveal(right,gets)})}
function fReveal(right,gets){const q=FG.qs[FG.i];
  $('#fRes').innerHTML=`<div class="v" style="color:${q[1]?'var(--good)':'var(--bad)'}">${q[1]?'✔ صح':'✖ خطأ'}</div>${q[2]?`<p class="sub" style="font-size:19px">${q[2]}</p>`:''}
  ${gets<0?'':`<p>${right?'جواب صحيح! ':'غلط! '}النقطة لـ <b style="color:var(--t${gets})">${esc(FG.names[gets])}</b></p>`}
  <div class="tbact"><button class="btn primary" id="fNext">${FG.i<FG.qs.length-1?'المعلومة التالية ←':'النتيجة 🏆'}</button></div>`;
  $('#fNext').onclick=()=>{FG.i++;if(FG.i<FG.qs.length)fQ();else teamWin(FG.names,FG.sc,()=>go('fSetup'))}}
addEventListener('keydown',e=>{if(current!=='fPlay'||e.repeat||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.code==='KeyL')fBuzz(0);else if(e.code==='KeyA')fBuzz(1)});

/* ---------- ألعاب المتجر في الصفحة المتحركة + آخر صفحة ---------- */
const GX_COL={i:['#ffc0d8','#c2306e','#3d0c22','#ff9cc4'],t:['#bcd6ff','#2f6fd1','#0c1f45','#9cc4ff'],f:['#ffe6a3','#d49a16','#3f2a05','#ffd97a'],
  draw:['#b9f5e6','#20a083','#06352c','#8ff0d6'],auction:['#e2d4ff','#7c4fe0','#25104d','#c9b0ff']};
function gameAct(id){const g=SHOP.find(x=>x.id===id);if(g.soon){toast('🔔 '+g.name+' بتنزل قريبًا');return}
  if(owns(id)){sfx.click();go(g.start)}else buy(id)}
(function buildHomeGames(){const sc3=$('.sc3');
  sc3.insertAdjacentHTML('beforeend',`<div class="gxhead"><span>🛒 ألعاب إضافية<small>تنفتح من المتجر</small></span></div>`+
    SHOP.map((g,k)=>{const c=GX_COL[g.id];return `<article class="grow gx" data-gx="${g.id}" style="--c1:${c[0]};--c2:${c[1]};--c3:${c[2]};--h:${c[3]}">
      <div class="gnum">${ar(String(k+4).padStart(2,'0'))}</div>
      <div class="gtxt"><span class="tag">${g.tags[0]}</span><h2>${g.name}</h2><p>${g.desc}</p><div class="gbtns"></div></div>
      <div class="gart"><div class="orb"><i></i><i></i><span>${g.icon}</span><b class="lkb"></b></div></div></article>`}).join(''));
  $$('.gx').forEach(a=>a.addEventListener('click',e=>{if(e.target.closest('[data-gxa]'))gameAct(a.dataset.gx)}));
  $('#finGames').insertAdjacentHTML('beforeend',SHOP.map(g=>`<button class="fg" data-fgx="${g.id}"><i>${g.icon}</i><b>${g.name}</b><small></small></button>`).join(''));
  $$('[data-fgx]').forEach(b=>b.onclick=()=>gameAct(b.dataset.fgx))})();
function renderHomeGames(){
  $$('.gx').forEach(a=>{const g=SHOP.find(x=>x.id===a.dataset.gx),own=!g.soon&&owns(g.id);
    a.querySelector('.lkb').textContent=g.soon?'⏳ قريبًا':own?'':'🔒 مقفلة';a.querySelector('.lkb').style.display=own?'none':'';
    a.querySelector('.gbtns').innerHTML=g.soon?'<button class="btn" disabled>🔔 قريبًا</button>'
      :own?'<button class="btn primary" data-gxa>ابدأ اللعب ←</button>'
      :`<span class="gprice">${fmt(g.price)} <small>ر.س</small></span><button class="btn primary" data-gxa>🔒 افتحها</button>`});
  $$('[data-fgx]').forEach(b=>{const g=SHOP.find(x=>x.id===b.dataset.fgx),own=!g.soon&&owns(g.id);
    b.className='fg'+(g.soon?' soon':own?'':' lk');const s=b.querySelector('small');
    s.textContent=g.soon?'قريبًا':own?'':'🔒 '+fmt(g.price);s.style.display=own?'none':''})}
renderHomeGames();

/* ---------- ربط التنقل ---------- */
window.onGo=id=>{
  if(FREE_MODE&&id==='store'){setTimeout(()=>go('menu'),0);return}
  const need={iSetup:'i',iReveal:'i',iPlay:'i',tSetup:'t',tPlay:'t',fSetup:'f',fPlay:'f'}[id];
  if(need&&!owns(need)){setTimeout(()=>{go('store');toast('اللعبة مقفلة 🔒')},0);return}
  if(id==='home')renderHomeGames();if(id==='games')renderGames();if(id==='menu')renderQuick();if(id==='store')renderStore();if(id==='iSetup')iRender();if(id==='tSetup')tbSetupRender();if(id==='fSetup')fSetupRender()};

/* ---------- البداية ---------- */
go('menu');
