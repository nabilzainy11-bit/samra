/* ===== اللعب بالجوالات: الكمبيوتر هو المضيف، وكل لاعب يدخل بالباركود ===== */
// الجوالات ما توصل لعنوان هالجهاز، فالرابط دايم للصفحة اللي على النت (إلا وقت التجربة على localhost)
const PLAY_URL=location.hostname==='localhost'?location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'')+'play.html':'https://nabilzainy11-bit.github.io/samra-play/';
const PH={on:false,game:null,room:null,key:null,kraw:'',cli:null,ps:[],locked:false,onAct:null};
const PH_GAME={
  m:{name:'المافيا',icon:'🕵️',setup:'mSetup',min:5,screens:['mSetup','mReveal','mGame']},
  i:{name:'الدخيل',icon:'🫣',setup:'iSetup',min:4,screens:['iSetup','iReveal','iPlay']},
  f:{name:'صح ولا خطأ',icon:'⚡',setup:'fSetup',min:2,screens:['fSetup','fPlay']},
  t:{name:'لا تقولها!',icon:'🎭',setup:'tSetup',min:2,screens:['tSetup','tPlay']}};
const TEAMG=g=>g==='f'||g==='t';   // ألعاب الفريقين: كل لاعب يختار فريقه من جواله
const SETUP2G={mSetup:'m',iSetup:'i',fSetup:'f',tSetup:'t'};
let phSkip=false;
const phIs=g=>PH.on&&PH.game===g;
const phP=x=>PH.ps.find(p=>p.pid===x.pid)||{pid:x.pid};
const tName=t=>($(PH.game==='t'?(t?'#tbT1':'#tbT0'):(t?'#fT1':'#fT0')).value.trim()||(t?'الفريق الثاني':'الفريق الأول'));

/* ---------- اختيار: كمبيوتر ولا جوالات ---------- */
function phAsk(g){const G=PH_GAME[g];
  openModal(`<div class="center"><div style="font-size:60px">${G.icon}</div><h2 class="title">كيف تبون تلعبون ${G.name}؟</h2>
  <p class="sub">على هالجهاز بس، أو كل واحد يلعب بجواله</p><div class="spacer"></div>
  <div class="modeGrid"><button class="modeC" id="mdPc"><i>💻</i><b>على الكمبيوتر</b><small>جهاز واحد للكل</small></button>
  <button class="modeC" id="mdPh"><i>📱</i><b>بالجوالات</b><small>كل واحد يصوّر الباركود ويلعب بجواله</small></button></div></div>`);
  $('#mdPc').onclick=()=>{sfx.click();closeModal()};
  $('#mdPh').onclick=()=>{sfx.click();closeModal();phOpen(g)}}

/* ---------- فتح الغرفة ---------- */
async function phOpen(g){await phClose();PH.on=true;PH.game=g;PH.ps=[];PH.locked=false;PH.onAct=null;PH.room=SNET.rand(5);
  PH.kraw='';try{PH.key=await SNET.roomKey(PH.room)}catch{PH.key=null}
  PH.cli=new SNET.Client((t,m)=>phIn(m),ok=>{const d=$('#lbDot');d.classList.toggle('on',ok);$('#lbNet').textContent=ok?'متصل بالإنترنت ✓':'جاري الاتصال..'});
  PH.cli.subscribe(SNET.base(PH.room)+'up');
  phSkip=true;go('lobby');phSkip=false;lobbyRender();qrRender()}
const phUrl=()=>PLAY_URL+'?r='+PH.room+(PH.kraw?'#k='+PH.kraw:'');
function loadQr(){return window.qrcode?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://unpkg.com/qrcode-generator@1.4.4/qrcode.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{
  const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
$('#lbCopy').onclick=async()=>{sfx.click();toast(await copyText(phUrl())?'✓ انتسخ الرابط.. أرسله لهم بالواتساب':'ما قدرنا ننسخ، انسخوه يدويًا')};
async function qrRender(){$('#lbCode').textContent=PH.room;$('#lbUrl').textContent=phUrl();$('#lbSite').textContent=PLAY_URL.replace(/^https?:\/\//,'').replace(/\/$/,'');$('#lbCode2').textContent=PH.room;$('#lbQr').innerHTML='<div class="sub">جاري تجهيز الباركود..</div>';
  try{await loadQr();const q=qrcode(0,'M');q.addData(phUrl());q.make();$('#lbQr').innerHTML=q.createSvgTag({cellSize:8,margin:0,scalable:true})}
  catch{$('#lbQr').innerHTML='<div class="sub" style="padding:20px;text-align:center">ما قدرنا نحمّل الباركود.. تأكدوا من النت، أو افتحوا الرابط اللي تحت</div>'}}

/* ---------- الرسائل ---------- */
async function phSend(p,view){if(!PH.cli)return;if(PH.ps.includes(p))p.view=view;PH.cli.publish(SNET.base(PH.room)+'d/'+p.pid,await SNET.enc(PH.key,{view}))}
function phHome(p){
  if(TEAMG(PH.game)&&p.team==null)return {v:'pick',id:'team',instant:true,icon:'⚡',title:'اختر فريقك',opts:[[0,tName(0),'t0'],[1,tName(1),'t1']]};
  return {v:'msg',icon:'✅',title:'أهلًا '+p.name+'!',text:TEAMG(PH.game)?'أنت في فريق «'+tName(p.team)+'».. انتظر المقدّم يبدأ':'انتظر المقدّم يبدأ اللعبة'}}
async function phIn(m){let o;try{o=await SNET.dec(PH.key,m)}catch{return}if(!o||!o.pid)return;const p=PH.ps.find(x=>x.pid===o.pid);
  if(o.t==='hello'){if(p)phSend(p,p.view||phHome(p));else phSend({pid:o.pid},PH.locked?{v:'msg',icon:'⛔',title:'اللعبة بدأت',text:'انتظروا الجولة الجاية'}:{v:'join'});return}
  if(o.t==='join'){if(!p&&PH.locked){phSend({pid:o.pid},{v:'msg',icon:'⛔',title:'اللعبة بدأت',text:'انتظروا الجولة الجاية'});return}
    const base=String(o.name||'').trim().slice(0,18)||'لاعب';
    if(!p){let n=base,k=2;while(PH.ps.some(x=>x.name===n))n=base+' '+ar(k++);const np={pid:o.pid,name:n,team:null};PH.ps.push(np);sfx.click();phSend(np,phHome(np))}
    else phSend(p,p.view||phHome(p));
    lobbyRender();return}
  if(o.t==='act'&&p){if(o.id==='team'&&!PH.locked){p.team=o.val===1?1:0;phSend(p,phHome(p));lobbyRender();return}if(PH.onAct)PH.onAct(p,o.id,o.val)}}

/* ---------- الغرفة (اللوبي) ---------- */
function lobbyRender(){if(!PH.on)return;const G=PH_GAME[PH.game];$('#lbTitle').textContent=G.icon+' '+G.name+' · غرفة الجوالات';
  $('#lbTeams').innerHTML=TEAMG(PH.game)?[0,1].map(t=>`<span style="box-shadow:inset 0 0 0 2px var(--t${t})">${esc(tName(t))}: ${ar(PH.ps.filter(p=>p.team===t).length)}</span>`).join(''):'';
  $('#lbList').innerHTML=PH.ps.length?PH.ps.map((p,i)=>`<span class="lbp ${p.team!=null?'t'+p.team:''}">${esc(p.name)}<button data-kick="${i}" title="طرد">✕</button></span>`).join(''):'<span class="empty">لسّا ما دخل أحد.. صوّروا الباركود 📷</span>';
  $$('[data-kick]').forEach(b=>b.onclick=()=>{const p=PH.ps.splice(+b.dataset.kick,1)[0];phSend({pid:p.pid},{v:'msg',icon:'👋',title:'طلعت من الغرفة'});lobbyRender()});
  const n=PH.ps.length,ok=TEAMG(PH.game)?PH.ps.some(p=>p.team===0)&&PH.ps.some(p=>p.team===1):n>=G.min;
  $('#lbStart').disabled=!ok;
  $('#lbHint').textContent=ok?`${ar(n)} لاعبين جاهزين ✓`:TEAMG(PH.game)?'لازم يكون فيه لاعب واحد على الأقل في كل فريق':`تحتاجون ${ar(G.min)} لاعبين على الأقل (دخل ${ar(n)})`}
$('#lbStart').onclick=()=>{sfx.click();PH.locked=true;const g=PH.game,names=PH.ps.map(p=>p.name);
  if(g==='m'){players=names;mafiaN=Math.max(1,Math.round(names.length/4))}
  if(g==='i')iPlayers=names;
  PH.ps.forEach(p=>phSend(p,{v:'msg',icon:'⏳',title:'جاهزين!',text:'المقدّم يجهّز اللعبة..'}));
  phSkip=true;go(PH_GAME[g].setup);phSkip=false};
const toPc=()=>{const g=PH.game;phClose();phSkip=true;go(PH_GAME[g].setup);phSkip=false};
$('#lbPc').onclick=()=>{sfx.click();toPc()};
$('#lbClose').onclick=()=>{sfx.click();toPc()};
function phBanner(id){const s=$('#'+id);let b=s.querySelector('.phBanner');
  if(!b){b=document.createElement('div');b.className='phBanner';s.querySelector('.top').after(b)}
  b.innerHTML=`<span>📱 وضع الجوالات · ${ar(PH.ps.length)} لاعبين · غرفة ${PH.room}</span><button class="btn sm ghost">↩ رجوع للباركود</button>`;
  b.querySelector('button').onclick=()=>{PH.locked=false;PH.onAct=null;phSkip=true;go('lobby');phSkip=false;lobbyRender();PH.ps.forEach(p=>phSend(p,phHome(p)))}}
async function phClose(){if(!PH.cli){PH.on=false;return}const c=PH.cli,base=SNET.base(PH.room),key=PH.key,ps=PH.ps.slice();
  PH.cli=null;PH.on=false;PH.ps=[];PH.onAct=null;PH.locked=false;
  for(const p of ps)c.publish(base+'d/'+p.pid,await SNET.enc(key,{view:{v:'msg',icon:'🌙',title:'انتهت الجلسة',text:'شكرًا على اللعب!'}}));
  setTimeout(()=>c.close(),1500);
  players=store.get('players',[]);iPlayers=store.get('iplayers',null)||[...store.get('players',[])]}
window.phEnd=(icon,title)=>{if(!PH.on)return;PH.onAct=null;
  PH.ps.forEach(p=>phSend(p,{v:'msg',icon,title:'انتهت الجولة!',text:String(title).replace(/<[^>]+>/g,'')+' — طالعوا الشاشة'}))};

/* ---------- تصويت عام من الجوالات ---------- */
function phVote(o){const al=o.ps.map((p,i)=>[i,p]).filter(([,p])=>p.alive!==false),votes={};let fin=false;
  al.forEach(([i,p])=>phSend(phP(p),{v:'pick',id:'vote',icon:'🗳️',title:o.title,opts:al.filter(([j])=>j!==i).map(([j,q])=>[j,q.name]).concat([[-1,'ما أصوّت لأحد']]),btn:'صوّت'}));
  o.ps.filter(p=>p.alive===false).forEach(p=>phSend(phP(p),{v:'msg',icon:'👻',title:'أنت خارج اللعبة',text:'تابع التصويت بصمت 🤐'}));
  const finish=()=>{if(fin)return;fin=true;PH.onAct=null;const c={};Object.values(votes).forEach(v=>{if(v>=0)c[v]=(c[v]||0)+1});
    const ent=Object.entries(c).sort((a,b)=>b[1]-a[1]);const pick=ent.length&&(ent.length===1||ent[0][1]>ent[1][1])?+ent[0][0]:null;
    o.done(pick,ent.map(([i,n])=>`${o.ps[i].name}: ${ar(n)}`).join(' · '))};
  const paint=()=>{const n=Object.keys(votes).length;o.narr.innerHTML='🗳️ <b>التصويت من الجوالات</b> كل واحد يصوّت بجواله';
    o.body.innerHTML=`<div class="phStat"><span class="${n===al.length?'done':''}">صوّت ${ar(n)} من ${ar(al.length)}</span></div><div class="mact"><button class="btn primary" id="phRes" ${n?'':'disabled'}>اعرض النتيجة ←</button><button class="btn ghost" id="phMan">صوّتوا من الكمبيوتر بدالها</button></div>`;
    $('#phRes').onclick=finish;$('#phMan').onclick=()=>{fin=true;PH.onAct=null;o.manual()}};
  PH.onAct=(pp,id,val)=>{if(id!=='vote'||fin)return;const idx=o.ps.findIndex(x=>x.pid===pp.pid);if(idx<0||o.ps[idx].alive===false)return;
    votes[idx]=val;phSend(pp,{v:'msg',icon:'✅',title:'تم التصويت',text:'انتظر النتيجة على الشاشة'});paint();if(Object.keys(votes).length===al.length)setTimeout(finish,900)};
  paint()}

/* ================= 🕵️ المافيا بالجوالات ================= */
function phRole(mp,hint){const R=ROLES[mp.role],mates=mp.role==='mafia'?MG.ps.filter(x=>x.role==='mafia'&&x!==mp).map(x=>x.name).join('، '):'';
  return {v:'card',icon:R.ic,title:R.t,sub:'دورك',text:R.d+(mates?' — فريقك: '+mates:'')+(mp.chk?' — آخر تحقيق: '+mp.chk:''),theme:{mafia:'red',doctor:'green',detective:'blue',citizen:'gray'}[mp.role],hint}}
const _mStart=$('#mStart').onclick;
$('#mStart').onclick=()=>{_mStart();if(!phIs('m'))return;
  MG.ps.forEach(p=>{p.pid=(PH.ps.find(x=>x.name===p.name)||{}).pid});
  MG.ps.forEach(p=>phSend(phP(p),phRole(p,'دورك السرّي وصل! اضغط وشوفه بدون ما أحد يطالع')));
  go('mGame');nightStart()};
const _nightStart=nightStart;
nightStart=function(){_nightStart();if(!phIs('m'))return;
  MG.ps.forEach(p=>phSend(phP(p),p.alive?phRole(p,'🌙 جا الليل.. انتظر'):{v:'msg',icon:'👻',title:'أنت خارج اللعبة',text:'تابع بصمت 🤐'}));
  $('#mGo').onclick=phNight};
function phNight(){const al=MG.ps.filter(p=>p.alive),maf=al.filter(p=>p.role==='mafia'),doc=al.find(p=>p.role==='doctor'),det=al.find(p=>p.role==='detective');
  const opts=f=>MG.ps.map((p,i)=>[i,p]).filter(([,p])=>p.alive&&f(p)).map(([i,p])=>[i,p.name]);
  const need=['kill',...(opt.doctor?['save']:[]),...(opt.detective?['check']:[])],done=new Set();MG.kill=null;MG.save=null;
  maf.forEach(p=>phSend(phP(p),{v:'pick',id:'kill',icon:'🔪',title:'اختاروا ضحيتكم',text:maf.length>1?'أول واحد من فريقك يأكّد هو اللي يمشي':'',opts:opts(x=>x.role!=='mafia'),btn:'تأكيد'}));
  if(doc)phSend(phP(doc),{v:'pick',id:'save',icon:'🩺',title:'مين تبي تحمي الليلة؟',opts:opts(()=>true),btn:'احمِه'});
  if(det)phSend(phP(det),{v:'pick',id:'check',icon:'🔎',title:'عن مين تبي تسأل؟',opts:opts(x=>x!==det),btn:'اكشف'});
  al.filter(p=>p.role==='citizen').forEach(p=>phSend(phP(p),{v:'msg',icon:'😴',title:'نايم..',text:'غمّض عيونك وانتظر الصبح'}));
  // الأدوار اللي ماتت: نتظاهر إنها تختار عشان ما ينكشف شي على الشاشة
  if(opt.doctor&&!doc)setTimeout(()=>{done.add('save');paint();check()},4000+Math.random()*5000);
  if(opt.detective&&!det)setTimeout(()=>{done.add('check');paint();check()},4000+Math.random()*5000);
  let over=false;const check=()=>{if(!over&&need.every(k=>done.has(k))){over=true;PH.onAct=null;setTimeout(phMorning,1200)}};
  const paint=()=>{if(over||current!=='mGame')return;$('#mNarr').innerHTML='🌙 <b>الليل..</b> الأدوار يختارون من جوالاتهم';
    $('#mBody').innerHTML=`<div class="phStat"><span class="${done.size===need.length?'done':''}">⏳ الاختيارات: ${ar(done.size)} من ${ar(need.length)}</span></div><div class="mact"><button class="btn ghost" id="phMan">اختاروا من الكمبيوتر بدالها</button></div>`;
    $('#phMan').onclick=()=>{over=true;PH.onAct=null;stepMafia()}};
  PH.onAct=(pp,id,val)=>{const mp=MG.ps.find(x=>x.pid===pp.pid);if(!mp||!mp.alive||done.has(id))return;
    if(id==='kill'&&mp.role==='mafia'){MG.kill=val;maf.forEach(p=>phSend(phP(p),{v:'msg',icon:'🔪',title:'تم الاختيار',text:'الضحية: '+MG.ps[val].name+'.. نام الحين 😴'}))}
    else if(id==='save'&&mp.role==='doctor'){MG.save=val;phSend(pp,{v:'msg',icon:'🩺',title:'تمام',text:'بتحمي '+MG.ps[val].name+' الليلة.. نام الحين 😴'})}
    else if(id==='check'&&mp.role==='detective'){const m=MG.ps[val].role==='mafia';mp.chk=MG.ps[val].name+(m?' مافيا 🔪':' مو مافيا ✅');phSend(pp,{v:'card',icon:m?'🔪':'✅',sub:'نتيجة التحقيق',title:MG.ps[val].name,text:m?'هذا مافيا! 🤫 لا تفضح نفسك':'هذا مو مافيا',theme:m?'red':'green',hint:'نتيجة التحقيق جاهزة.. شوفها بسرّية'})}
    else return;done.add(id);paint();check()};
  paint()}
function phMorning(){const victim=MG.kill!==null&&MG.kill!==MG.save?MG.kill:-1;morning();
  MG.ps.forEach((p,i)=>phSend(phP(p),p.alive?phRole(p,'☀️ صار الصبح! طالعوا الشاشة'):i===victim?{v:'msg',icon:'💀',title:'للأسف.. طلعت من اللعبة',text:'المافيا اختارتك الليلة. تابع بصمت 🤐'}:{v:'msg',icon:'👻',title:'أنت خارج اللعبة',text:'تابع بصمت 🤐'}))}
const _vote=vote;
vote=function(){if(!phIs('m'))return _vote();
  phVote({ps:MG.ps,narr:$('#mNarr'),body:$('#mBody'),title:'مين تشك إنه مافيا؟',manual:_vote,done:(i,t)=>{const out=i;voteDone(i);
    if(t)$('#mNarr').insertAdjacentHTML('beforeend',`<div class="sub" style="font-size:18px;margin-top:6px">الأصوات: ${esc(t)}</div>`);
    if(current==='mGame')MG.ps.forEach((p,k)=>phSend(phP(p),p.alive?phRole(p,'انتهى التصويت.. طالعوا الشاشة'):k===out?{v:'msg',icon:'🗳️',title:'طلعت بالتصويت',text:'تابع بصمت 🤐'}:{v:'msg',icon:'👻',title:'أنت خارج اللعبة',text:'تابع بصمت 🤐'}))}})};

/* ================= 🫣 الدخيل بالجوالات ================= */
const _iStart=$('#iStart').onclick;
$('#iStart').onclick=()=>{_iStart();if(!phIs('i'))return;
  IG.ps.forEach(p=>{p.pid=(PH.ps.find(x=>x.name===p.name)||{}).pid});
  IG.ps.forEach(p=>phSend(phP(p),p.intr?{v:'card',icon:'🫣',sub:'الفئة: '+IG.cat.icon+' '+IG.cat.name,title:'أنت الدخيل!',text:'ما تعرف الكلمة.. اسمع كلامهم وحاول تعرفها بدون ما تنكشف!',theme:'red',hint:'كلمتك السرية وصلت! شوفها بدون ما أحد يطالع'}
    :{v:'card',icon:IG.cat.icon,sub:'الكلمة السرية',title:IG.word,text:'لا تقولها صريحة.. وانتبه من الدخيل!',theme:'blue',hint:'كلمتك السرية وصلت! شوفها بدون ما أحد يطالع'}));
  go('iPlay');iAsk()};
const _iVote=iVote;
iVote=function(){if(!phIs('i'))return _iVote();$('#iPhase').textContent='🗳️ التصويت';
  phVote({ps:IG.ps,narr:$('#iNarr'),body:$('#iBody'),title:'مين الدخيل؟',manual:_iVote,done:(i,t)=>{if(i===null){toast('تعادل! صوّتوا مرة ثانية 🗳️');iVote();return}iResult(i)}})};
const _iResult=iResult;
iResult=function(i){_iResult(i);if(!phIs('i')||current!=='iPlay')return;const p=IG.ps[i];if(!p.intr)return;
  const ws=$$('[data-iw]').map(b=>b.dataset.iw);
  phSend(phP(p),{v:'pick',id:'guess',icon:'🫣',title:'انكشفت! خمّن الكلمة',text:'لو خمّنتها صح تفوز أنت',opts:ws.map(w=>[w,w]),btn:'هذا تخميني'});
  IG.ps.filter(x=>x!==p).forEach(x=>phSend(phP(x),{v:'msg',icon:'🎯',title:'مسكتوه!',text:p.name+' هو الدخيل.. ننتظر تخمينه'}));
  PH.onAct=(pp,id,val)=>{if(id==='guess'&&pp.pid===p.pid){PH.onAct=null;const b=$$('[data-iw]').find(x=>x.dataset.iw===val);if(b)b.click()}}};

/* ================= ⚡ صح ولا خطأ بالجوالات ================= */
const _fStart=$('#fStart').onclick;
$('#fStart').onclick=()=>{_fStart()};
const _fQ=fQ;
fQ=function(){_fQ();if(!phIs('f'))return;const q=FG.qs[FG.i];FG.bpid=null;
  PH.ps.forEach(p=>phSend(p,{v:'buzz',id:'bz',team:p.team,stmt:q[0],text:'فريق «'+FG.names[p.team]+'» — أسرع واحد يضغط ياخذ الدور'}));
  PH.onAct=(pp,id,val)=>{if(id==='bz'&&FG.buzz===-1){FG.bpid=pp.pid;fBuzz(pp.team)}
    else if(id==='ans'&&pp.pid===FG.bpid&&FG.buzz===pp.team){const b=$(`[data-fa="${val?1:0}"]`);if(b)b.click()}}};
const _fBuzz=fBuzz;
fBuzz=function(t){const before=FG?FG.buzz:null;_fBuzz(t);if(!phIs('f')||before!==-1||FG.buzz!==t)return;const q=FG.qs[FG.i];
  PH.ps.forEach(p=>phSend(p,p.pid===FG.bpid?{v:'pick',id:'ans',instant:true,big:true,icon:'⚡',title:'أنت أسرع واحد! وش جوابك؟',stmt:q[0],opts:[[1,'✔ صح','ok'],[0,'✖ خطأ','no']]}
    :{v:'msg',icon:p.team===t?'🙌':'😬',title:'«'+FG.names[t]+'» ضغطوا أول',text:FG.bpid?'ننتظر جوابهم..':'جاوبوا بصوت عالي'}))};
const _fReveal=fReveal;
fReveal=function(right,gets){_fReveal(right,gets);if(!phIs('f'))return;const q=FG.qs[FG.i];
  PH.ps.forEach(p=>phSend(p,{v:'msg',icon:q[1]?'✅':'❌',title:'الجواب: '+(q[1]?'صح':'خطأ'),stmt:q[0],text:`${FG.names[0]} ${ar(FG.sc[0])} — ${FG.names[1]} ${ar(FG.sc[1])}`}))};

/* ---------- ربط التنقل ---------- */
const _onGoPh=window.onGo;
window.onGo=id=>{
  if(PH.on&&!['lobby','win',...PH_GAME[PH.game].screens].includes(id))phClose();
  _onGoPh(id);
  Object.keys(SETUP2G).forEach(s=>$('#'+s).classList.toggle('phmode',phIs(SETUP2G[s])));
  if(SETUP2G[id]&&phIs(SETUP2G[id]))phBanner(id);
  const g=SETUP2G[id];
  if(g&&!phSkip&&!PH.on&&(g==='m'||owns(g)))setTimeout(()=>{if(current===id)phAsk(g)},0)};
