// ================= BOSS ADVENTURE =================
// Chapters: 5 stages against the same enemy kind (k) in one world (w), then a boss stage. k/w pick the 2D scene in scene.js.
const BOSSES=[
 {e:'🦉',n:'Cú Giáo Sư Khó Tính',k:'owl',w:'school',l:'Ngươi đã học bài chưa mà dám vào lớp ta?'},
 {e:'🦉',n:'Cú Giáo Sư Khó Tính',k:'owl',w:'school',l:'Bài luận về môi trường của ngươi... điểm F!'},
 {e:'🦉',n:'Cú Giáo Sư Khó Tính',k:'owl',w:'school',l:'Cấm tra Google! Trả lời bằng trí nhớ đi!'},
 {e:'🦉',n:'Cú Giáo Sư Khó Tính',k:'owl',w:'school',l:'Thức khuya học bài à? Mắt thâm thế kia thì nhớ được gì!'},
 {e:'🦉',n:'Cú Giáo Sư Khó Tính',k:'owl',w:'school',l:'Muốn đi làm thì qua bài kiểm tra của ta trước!'},
 {e:'📖',n:'Sách Ma Ngàn Trang',k:'book',w:'school',boss:true,l:'Ta là cuốn từ điển cổ. Ngươi thuộc hết ngàn trang của ta chưa?'},
 {e:'🟢',n:'Slime Nón Giao Thông',k:'slime',w:'city',l:'Ta trộm hết từ vựng của ngươi rồi, đuổi theo đi!'},
 {e:'🟢',n:'Slime Nón Giao Thông',k:'slime',w:'city',l:'Thành phố đông thế này, ngươi lạc là cái chắc!'},
 {e:'🟢',n:'Slime Nón Giao Thông',k:'slime',w:'city',l:'Học dở thế thì ai thèm làm bạn với ngươi?'},
 {e:'🟢',n:'Slime Nón Giao Thông',k:'slime',w:'city',l:'Nghỉ lễ rồi, học làm gì nữa? Nằm xuống đi!'},
 {e:'🟢',n:'Slime Nón Giao Thông',k:'slime',w:'city',l:'Nhà ngươi bừa quá, ta chiếm luôn rồi!'},
 {e:'🗿',n:'Golem Bê Tông',k:'golem',w:'city',boss:true,l:'Ta là bức tường cuối cùng của thành phố. Đập nổi không?'},
 {e:'🪼',n:'Sứa Điện',k:'jelly',w:'ocean',l:'Kẹt xe dưới biển còn tệ hơn trên bờ đấy!'},
 {e:'🪼',n:'Sứa Điện',k:'jelly',w:'ocean',l:'Ta chích một cái là trí nhớ ngươi tê liệt!'},
 {e:'🪼',n:'Sứa Điện',k:'jelly',w:'ocean',l:'Cả họ nhà sứa đang chờ ngươi đấy!'},
 {e:'🪼',n:'Sứa Điện',k:'jelly',w:'ocean',l:'Đói bụng à? Đừng hòng ăn được ta!'},
 {e:'🪼',n:'Sứa Điện',k:'jelly',w:'ocean',l:'Tin nóng: ngươi sắp thua rồi!'},
 {e:'🐙',n:'Bạch Tuộc Quan Liêu',k:'octo',w:'ocean',boss:true,l:'Tám tay, tám con dấu. Thiếu một chữ ký là làm lại từ đầu!'},
 {e:'🐉',n:'Rồng Con Hiếu Chiến',k:'whelp',w:'castle',l:'Muốn gặp mẹ ta à? Thắng ta trước đã!'},
 {e:'🐲',n:'Rồng IELTS Tối Thượng',k:'dragon',w:'castle',l:'Ta là trùm cuối. Không 9.0 thì đừng mơ qua!'}];
const ITEMS={
 potion:{e:'🧪',n:'Bình máu',d:'Hồi 40 HP',price:50},
 shield:{e:'🛡️',n:'Khiên',d:'Chặn hoàn toàn đòn đánh kế tiếp của boss',price:60},
 half:{e:'💡',n:'Gợi ý 50/50',d:'Loại 2 đáp án sai, hoặc hiện nửa số chữ',price:40},
 rage:{e:'💢',n:'Thuốc cuồng nộ',d:'Đòn đúng kế tiếp gây x2 sát thương',price:70},
 time:{e:'⏳',n:'Đồng hồ cát',d:'Thêm 10 giây cho câu đang trả lời',price:40},
 swap:{e:'🔄',n:'Đổi câu',d:'Đổi sang câu khác, boss không được đánh',price:45},
 luck:{e:'🍀',n:'Cỏ bốn lá',d:'Nhân đôi vàng trong rương nếu thắng trận này',price:90},
 elixir:{e:'✨',n:'Tiên dược',d:'Hồi đầy máu',price:150},
 xp2:{e:'📚',n:'Sách thần',d:'Nhân đôi XP mỗi câu đúng trong trận này',price:80},
 ice:{e:'❄️',n:'Bùa băng giá',d:'Đóng băng boss: 2 lần sai tiếp theo boss không đánh lại',price:85},
 magnet:{e:'🧲',n:'Nam châm vàng',d:'Mỗi câu đúng trong trận này được thêm 5 vàng',price:75},
 leech:{e:'🦇',n:'Dơi hút máu',d:'Mỗi câu đúng trong trận này hồi 8 HP',price:95},
 bomb:{e:'💣',n:'Bom phép',d:'Gây ngay 40 sát thương cho boss (boss còn ít nhất 1 HP)',price:110},
 revive:{e:'💖',n:'Bùa hồi sinh',d:'Khi gục ngã trong trận này, sống lại với một nửa máu (1 lần)',price:180},
 crit:{e:'🎯',n:'Mắt ưng',d:'3 đòn đúng kế tiếp gây thêm 50% sát thương',price:85},
 dodge:{e:'💨',n:'Giày gió',d:'Trận này có 30% cơ hội né mỗi đòn của boss',price:100},
 aegis:{e:'🔰',n:'Khiên ba lớp',d:'Chặn hoàn toàn 3 đòn kế tiếp của boss',price:150}};
const DMG={quiz:20,col:26,fill:36}, DLABEL={quiz:'Dễ',col:'Vừa',fill:'Khó'};
const RPG0={gold:50,cleared:{},inv:{potion:2,shield:1,half:1,rage:0},hpLv:0,ge:{},gs:{},ib:{},iu:{}};
st.rpg=Object.assign(JSON.parse(JSON.stringify(RPG0)),st.rpg||{});
st.rpg.inv=Object.assign({...RPG0.inv},st.rpg.inv||{});
// gold = g0 (gold from before this ledger) + everything earned - everything spent. ge/gs = {st.dev: total} so two devices
// merge by max per device without undoing a purchase or doubling gold (sync.js). r.gold is a cache of the sum.
const sumV=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
const calcGold=r=>(r.g0||0)+sumV(r.ge)-sumV(r.gs);
function addGold(n){const r=st.rpg,k=n>0?'ge':'gs';r[k][st.dev]=(r[k][st.dev]||0)+Math.abs(n);r.gold=calcGold(r)}
if(st.rpg.g0==null)st.rpg.g0=st.rpg.gold;
st.rpg.gold=calcGold(st.rpg);
// items use the same kind of ledger: i0 = counts before the ledger, ib/iu = {dev: {item: n}} gained / used. Only change them with addItem.
const ITEM_KEYS=[...Object.keys(ITEMS),'freeze'];
const calcInv=r=>Object.fromEntries(ITEM_KEYS.map(k=>[k,((r.i0||{})[k]||0)+Object.values(r.ib||{}).reduce((a,d)=>a+(d[k]||0),0)-Object.values(r.iu||{}).reduce((a,d)=>a+(d[k]||0),0)]));
function addItem(k,n){const r=st.rpg,s=n>0?'ib':'iu',d=r[s][st.dev]=r[s][st.dev]||{};d[k]=(d[k]||0)+Math.abs(n);r.inv=calcInv(r)}
if(!st.rpg.i0)st.rpg.i0={...st.rpg.inv};
st.rpg.inv=calcInv(st.rpg);
// 🧊 streak freeze: one charm covers one missed day; used automatically when the home screen opens (renderHome)
const FREEZE_P=150,FREEZE_MAX=2;
function buyFreeze(){if(st.rpg.gold<FREEZE_P||st.rpg.inv.freeze>=FREEZE_MAX)return false;addGold(-FREEZE_P);addItem('freeze',1);save();toast('🧊 Đã mua Bùa giữ chuỗi! Lỡ quên 1 ngày, chuỗi vẫn được giữ.');beep('ok');return true}
function applyFreeze(){
  if(!st.last||!st.streak||st.last>=yesterday())return;
  const miss=Math.round((new Date(dayKey())-new Date(st.last))/864e5)-1;
  if(miss<1||miss>(st.rpg.inv.freeze||0))return; // not enough charms: the streak is lost
  addItem('freeze',-miss);st.last=yesterday();save();toast(`🧊 Bùa giữ chuỗi đã cứu chuỗi ${st.streak} ngày của bạn! (dùng ${miss} bùa)`);
}
const maxHp=()=>100+st.rpg.hpLv*15;
const unlocked=i=>i===0||!!st.rpg.cleared[i-1]||isAdmin(); // admins can open any stage to test it
const LAST=DATA.length; // index of final boss
function cfg(i){const final=i===LAST,boss=!final&&!!BOSSES[i].boss;return{i,final,boss,b:BOSSES[i],topic:final?'Tất cả chủ đề':DATA[i].name,
  hp:final?900:Math.round((120+i*20)*(boss?1.5:1)),atk:final?40:Math.round((12+i*1.2)*(boss?1.2:1))}}
function touchStreak(){const t=dayKey();if(st.last!==t){st.streak=(st.last===yesterday())?st.streak+1:1;st.last=t}
  if(st.streak>=3)unlock('streak3');if(st.streak>=7)unlock('streak7')}
function xpBadges(){if(st.xp>=500)unlock('xp500');if(st.xp>=2000)unlock('xp2000')}

// ---------- map & shop ----------
function openMap(){poolOverride=null;renderMap();show('map')}
function renderMap(){
  const r=st.rpg;
  $('mapbar').innerHTML=`<span class="pill">💰 ${r.gold}</span><span class="pill">❤️ ${maxHp()} HP</span>`+
    Object.entries(ITEMS).map(([k,v])=>`<span class="pill" title="${v.n}">${v.e} ${r.inv[k]}</span>`).join('');
  let cur=-1;for(let i=0;i<=LAST;i++){if(unlocked(i)&&!r.cleared[i]){cur=i;break}}
  let h='';for(let i=0;i<=LAST;i++){const c=cfg(i),lock=!unlocked(i),s=r.cleared[i]||0;
    h+=`<button class="stage ${lock?'locked':''} ${c.final?'final':''} ${c.boss?'boss':''} ${i===cur?'cur':''}" data-i="${i}" ${lock?'disabled':''}>
      <div class="e">${lock?'🔒':c.b.e}</div><b>${c.final?'TRÙM CUỐI · ':'Màn '+(i+1)+(c.boss?' · 👑 BOSS':'')+' · '}${esc(c.b.n)}</b>
      <small>${esc(c.topic)}</small><small>❤️ ${c.hp} HP · ⚔️ ${c.atk}</small>
      <div class="stars">${'★'.repeat(s)}${'☆'.repeat(3-s)}</div></button>`}
  $('stages').innerHTML=h;
  const up=r.hpLv<5?120*(r.hpLv+1):null;
  $('shop').innerHTML=Object.entries(ITEMS).map(([k,v])=>`<div class="shopit"><div class="e">${v.e}</div><div><b>${v.n}</b> <small>${v.d} · Đang có: ${r.inv[k]}</small></div><button class="btn" data-buy="${k}" ${r.gold<v.price?'disabled':''}>💰 ${v.price}</button></div>`).join('')+
    `<div class="shopit"><div class="e">❤️</div><div><b>Bùa sinh lực</b> <small>+15 máu tối đa vĩnh viễn · Cấp ${r.hpLv}/5</small></div>${up?`<button class="btn" data-buy="hp" ${r.gold<up?'disabled':''}>💰 ${up}</button>`:'<span class="pill">MAX</span>'}</div>`+
    `<div class="shopit"><div class="e">🧊</div><div><b>Bùa giữ chuỗi</b> <small>Tự dùng khi bạn lỡ 1 ngày không học, chuỗi ngày vẫn giữ nguyên · Đang có: ${r.inv.freeze}/${FREEZE_MAX}</small></div>${r.inv.freeze<FREEZE_MAX?`<button class="btn" data-buy="freeze" ${r.gold<FREEZE_P?'disabled':''}>💰 ${FREEZE_P}</button>`:'<span class="pill">MAX</span>'}</div>`;
}
$('advBtn').onclick=openMap;
$('mapBack').onclick=()=>{show('home');renderHome()};
$('stages').onclick=e=>{const b=e.target.closest('.stage');if(b&&!b.disabled)startBattle(+b.dataset.i)};
$('shop').onclick=e=>{const b=e.target.closest('[data-buy]');if(!b||b.disabled)return;const k=b.dataset.buy,r=st.rpg;
  if(k==='freeze'){if(!buyFreeze())return}
  else if(k==='hp'){const p=120*(r.hpLv+1);if(r.gold<p||r.hpLv>=5)return;addGold(-p);r.hpLv++;toast(`❤️ Máu tối đa tăng lên ${maxHp()}!`)}
  else{const v=ITEMS[k];if(r.gold<v.price)return;addGold(-v.price);addItem(k,1);toast(`Đã mua ${v.e} ${v.n}`)}
  save();beep('ok');renderMap()};

// ---------- battle ----------
let B=null;
function startBattle(i,c=cfg(i)){
  poolOverride=c.pool||(c.final?ALL.slice(0,CORE_N):ALL.filter(x=>x.ti===i));
  B={i,c,types:poolTypes(poolOverride),bossHp:c.hp,hp:maxHp(),max:maxHp(),combo:0,maxCombo:0,shield:false,rage:false,used:new Set(),
     correct:0,total:0,wrongList:[],xp0:st.xp,over:false,answered:false,halfUsed:false};
  $('bStage').textContent=(c.arena?'🏟️ Đấu trường':c.final?'Trùm cuối':'Màn '+(i+1))+' · '+c.topic;
  $('bossE').textContent=c.b.e;$('bossE').className='boss';$('bossN').textContent=c.b.n;
  $('bubble').textContent='💬 '+c.b.l;
  show('battle');sceneStart(i);updB();nextB();
}
function updB(){
  const c=B.c,enr=B.bossHp>0&&B.bossHp/c.hp<.3;
  $('bossBar').style.width=(B.bossHp/c.hp*100)+'%';$('bossTxt').textContent=`${B.bossHp} / ${c.hp} HP`;
  $('meBar').style.width=(B.hp/B.max*100)+'%';$('meTxt').textContent=`${B.hp} / ${B.max} HP`;
  $('rageTag').classList.toggle('show',enr);$('bossE').classList.toggle('enraged',enr);
  $('meStatus').textContent=(B.shield?'🛡️':'')+(B.rage?'💢':'')+(B.luck?'🍀':'')+(B.xp2?'📚':'')+(B.magnet?'🧲':'')+(B.leech?'🦇':'')+(B.revive?'💖':'')+(B.crit?'🎯'+B.crit:'')+(B.dodge?'💨':'')+(B.aegis?'🔰'+B.aegis:'')+(B.ice?'❄️'+B.ice:'');
  $('bCombo').textContent=`🔥 ${B.combo}`;
  $('items').innerHTML=Object.entries(ITEMS).map(([k,v])=>`<button class="itm" data-k="${k}" ${st.rpg.inv[k]?'':'disabled'} title="${v.d}">${v.e} ${st.rpg.inv[k]}<small>${v.n}</small></button>`).join('');
}
function nextB(){
  if(B.over)return;clearTimeout(B.auto);
  B.answered=false;B.halfUsed=false;
  if(B.used.size>=poolOverride.length-4)B.used.clear();
  const r=Math.random();let t=r<.4?'quiz':r<.7?'col':'fill';if(!B.types.includes(t))t=pick(B.types);
  const q=t==='quiz'?makeQuiz(B.used):t==='fill'?makeFill(B.used):makeCol(B.used);
  B.q=q;B.used.add(q.it.id);
  $('bqType').textContent=q.label;$('bqDiff').textContent=`⚔️ ${DMG[q.type]} sát thương · Độ khó: ${DLABEL[q.type]}`;
  $('bqMain').innerHTML=q.main;$('bqMain').classList.toggle('sentence',!!q.sentence);
  $('bqSub').innerHTML=q.sub;$('bqHint').innerHTML=q.hint;$('bFb').className='feedback';
  if(q.options){$('bForm').style.display='none';
    $('bOpts').innerHTML=q.options.map((v,i)=>`<button class="opt" data-v="${esc(v)}"><span class="k">${i+1}</span><span>${esc(v)}</span></button>`).join('');
  }else{$('bOpts').innerHTML='';$('bForm').style.display='flex';const inp=$('bIn');inp.value='';inp.className='';inp.disabled=false;setTimeout(()=>inp.focus(),50)}
  startTimer(Q_TIME);
}
function startTimer(sec){stopTimer();B.tMax=sec*1000;B.t0=Date.now();const bar=$('tBar');bar.style.width='100%';bar.classList.remove('low');
  B.tick=setInterval(()=>{const left=Math.max(0,1-(Date.now()-B.t0)/B.tMax);bar.style.width=left*100+'%';bar.classList.toggle('low',left<.3);
    if(left<=0){stopTimer();answerB('',null,true)}},100)}
function stopTimer(){if(B)clearInterval(B.tick)}
function floatAt(txt,color,x,y){const d=document.createElement('div');d.className='dmg';d.textContent=txt;d.style.color=color;d.style.left=x+'px';d.style.top=y+'px';$('arena').appendChild(d);setTimeout(()=>d.remove(),1000)}
function anim(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(()=>el.classList.remove(cls),500)}
function bossAttack(){
  if(B.dodge&&Math.random()<.3){if(SC)sceneBossAttack(0,true);return '💨 Giày gió giúp bạn né được đòn của boss!'}
  if(B.ice>0){B.ice--;updB();return `❄️ Boss bị đóng băng, không đánh lại được!${B.ice?' (còn '+B.ice+' lượt)':''}`}
  const enr=B.bossHp/B.c.hp<.3;const d=Math.round(B.c.atk*(enr?1.3:1)*(.85+Math.random()*.3));
  anim($('bossE'),'atk');
  if(B.aegis>0){B.aegis--;if(SC)sceneBossAttack(0,true);updB();return `🔰 Khiên ba lớp đã chặn đòn của boss!${B.aegis?' (còn '+B.aegis+' lớp)':''}`}
  if(B.shield){B.shield=false;if(SC)sceneBossAttack(0,true);else floatAt('🛡️ Chặn!','var(--accent)',56,$('meE').offsetTop-8);return `🛡️ Khiên đã chặn đòn của boss!`}
  B.hp=Math.max(0,B.hp-d);
  if(SC)sceneBossAttack(d,false);
  setTimeout(()=>{$('flash').classList.add('on');anim($('meE'),'hurt');if(!SC)floatAt('-'+d,'var(--bad)',56,$('meE').offsetTop-8);setTimeout(()=>$('flash').classList.remove('on'),180)},200);
  return `${B.c.b.e} Boss phản đòn: <b>-${d} HP</b>${enr?' (đang nổi điên!)':''}`;
}
function answerB(v,el,timeout){
  if(!B||B.answered||B.over)return;B.answered=true;stopTimer();B.total++;
  const q=B.q,id=q.it.id;
  const ok=!timeout&&v.toLowerCase().replace(/[’]/g,"'")===q.answer.toLowerCase();
  if(q.options){document.querySelectorAll('#bOpts .opt').forEach(b=>{b.disabled=true;if(b.dataset.v===q.answer)b.classList.add('right');else if(b===el)b.classList.add('wrong')})}
  else{const i=$('bIn');i.disabled=true;i.classList.add(ok?'right':'wrong')}
  if(!st.modes.includes(q.type)){st.modes.push(q.type);if(st.modes.length>=3)unlock('allmodes')}
  srsGrade(id,ok?1:0);
  let title,line='';
  if(ok){
    B.correct++;B.combo++;B.maxCombo=Math.max(B.maxCombo,B.combo);
    let dmg=DMG[q.type]*(1+Math.min(.5,(B.combo-1)*.1));const tags=[];
    if(B.combo>=3)tags.push(`Combo x${B.combo}`);
    if(B.rage){dmg*=2;B.rage=false;tags.push('Cuồng nộ x2')}
    if(B.crit>0){dmg*=1.5;B.crit--;tags.push('Mắt ưng x1.5')}
    dmg=Math.round(dmg);B.bossHp=Math.max(0,B.bossHp-dmg);st.xp+=B.xp2?20:10;quest('answer');
    const bon=[];if(B.magnet){addGold(5);bon.push('🧲 +5 vàng')}
    if(B.leech&&B.hp<B.max){const h=Math.min(8,B.max-B.hp);B.hp+=h;bon.push(`🦇 +${h} HP`)}quest('combo',B.combo);
    if(st.wrong[id]){delete st.wrong[id];st.fixed=(st.fixed||0)+1;if(st.fixed>=10)unlock('fixer')}
    anim($('bossE'),'hit');beep('ok');
    if(SC)sceneHeroAttack(q.it.term,dmg,tags.includes('Cuồng nộ x2')?2:tags.length?1:0);else floatAt('-'+dmg+(tags.length?' 💥':''),tags.length?'var(--yellow)':'var(--bad)',90,10);
    if(B.combo>=5)unlock('combo5');if(B.combo>=10)unlock('combo10');
    title=`💥 Trúng đòn! -${dmg} HP`+(tags.length?` (${tags.join(', ')})`:'')+(bon.length?' · '+bon.join(' · '):'');
  }else{
    B.combo=0;st.wrong[id]=(st.wrong[id]||0)+1;B.wrongList.push(q);beep('no');
    line=bossAttack();
    title=timeout?'⏰ Hết giờ!':(v?'❌ Sai rồi!':'🤷 Bỏ qua');
  }
  if(B.hp<=0&&B.revive){B.revive=false;B.hp=Math.round(B.max/2);line+=(line?'<br>':'')+`💖 Bùa hồi sinh! Bạn sống lại với ${B.hp} HP`;if(SC)sceneHeal(B.hp)}
  save();updB();xpBadges();
  $('bFbT').textContent=title;
  $('bFbA').innerHTML=(line?line+'<br>':'')+(ok?'':`Đáp án đúng: <b>${esc(q.type==='col'?q.it.term:q.answer)}</b>`);
  $('bFbEx').innerHTML=`${termHtml(q.it)}: ${esc(q.it.mean)}<br>${exLine(q.it)}`;
  $('bFb').className='feedback show '+(ok?'ok':'no');$('bNext').style.display='';
  if(B.bossHp<=0){B.over=true;$('bNext').style.display='none';setTimeout(()=>{$('bossE').classList.add('dead');if(SC)sceneBossDie()},SC?650:400);setTimeout(victory,SC?2300:1500)}
  else if(B.hp<=0){B.over=true;$('bNext').style.display='none';if(SC)setTimeout(sceneHeroDie,750);setTimeout(defeat,SC?2000:1300)}
  else{if(ok)B.auto=setTimeout(goNextB,1800);setTimeout(()=>$('bNext').focus(),30)}
}
function goNextB(){clearTimeout(B.auto);if(!B.over&&B.answered)nextB()}
$('bOpts').onclick=e=>{const b=e.target.closest('.opt');if(b&&!b.disabled)answerB(b.dataset.v,b)};
$('bForm').onsubmit=e=>{e.preventDefault();if(B.answered){goNextB();return}const v=$('bIn').value.trim();if(v)answerB(v,$('bIn'))};
$('bNext').onclick=goNextB;
$('bFb').addEventListener('click',e=>{if(e.target.closest('.spk'))clearTimeout(B.auto)}); // stay on the answer while listening
$('bQuit').onclick=()=>{if(confirm('Bỏ chạy khỏi trận đánh? Tiến độ trận này sẽ mất.')){stopTimer();clearTimeout(B.auto);B.over=true;leaveBattle()}};
$('items').onclick=e=>{
  const b=e.target.closest('.itm');if(!b||!B||B.over)return;const k=b.dataset.k,inv=st.rpg.inv;if(!inv[k])return;
  if(k==='potion'){if(B.hp>=B.max){toast('Máu đang đầy rồi!');return}const h=Math.min(40,B.max-B.hp);B.hp+=h;if(SC)sceneHeal(h);else floatAt('+'+h,'var(--good)',56,$('meE').offsetTop-8)}
  if(k==='shield'){if(B.shield){toast('Khiên đang được kích hoạt rồi');return}B.shield=true}
  if(k==='elixir'){if(B.hp>=B.max){toast('Máu đang đầy rồi!');return}const h=B.max-B.hp;B.hp=B.max;if(SC)sceneHeal(h);else floatAt('+'+h,'var(--good)',56,$('meE').offsetTop-8)}
  if(k==='time'){if(B.answered){toast('Dùng khi đang trả lời câu hỏi nhé');return}B.tMax+=10000;toast('⏳ Thêm 10 giây!')}
  if(k==='aegis'){if(B.aegis){toast('Khiên ba lớp đang được kích hoạt rồi 🔰');return}B.aegis=3;toast('🔰 Chặn được 3 đòn kế tiếp của boss!')}
  if(k==='crit'){if(B.crit){toast('Mắt ưng đang có tác dụng rồi 🎯');return}B.crit=3;toast('🎯 3 đòn đúng kế tiếp mạnh hơn 50%!')}
  if(k==='dodge'){if(B.dodge){toast('Giày gió đang có tác dụng rồi 💨');return}B.dodge=true;toast('💨 Trận này có 30% cơ hội né đòn!')}
  if(k==='bomb'){if(B.bossHp<=1){toast('Boss chỉ còn 1 HP, trả lời đúng để hạ gục nhé!');return}const d=Math.min(40,B.bossHp-1);B.bossHp-=d;if(SC)sceneHeroAttack('BOOM',d,2);else floatAt('-'+d+' 💣','var(--bad)',90,10);toast(`💣 Bùm! Boss mất ${d} HP`)}
  if(k==='revive'){if(B.revive){toast('Bùa hồi sinh đang được kích hoạt rồi 💖');return}B.revive=true;toast('💖 Nếu gục ngã, bạn sẽ sống lại một lần!')}
  if(k==='magnet'){if(B.magnet){toast('Nam châm vàng đang có tác dụng rồi 🧲');return}B.magnet=true;toast('🧲 Mỗi câu đúng trận này +5 vàng!')}
  if(k==='leech'){if(B.leech){toast('Dơi hút máu đang có tác dụng rồi 🦇');return}B.leech=true;toast('🦇 Mỗi câu đúng trận này hồi 8 HP!')}
  if(k==='xp2'){if(B.xp2){toast('Sách thần đang có tác dụng rồi 📚');return}B.xp2=true;toast('📚 Mỗi câu đúng trận này được +20 XP!')}
  if(k==='ice'){if(B.ice){toast('Boss đang bị đóng băng rồi ❄️');return}B.ice=2;toast('❄️ Boss bị đóng băng 2 lượt!')}
  if(k==='luck'){if(B.luck){toast('Cỏ bốn lá đang có tác dụng rồi 🍀');return}B.luck=true;toast('🍀 Thắng trận này sẽ được gấp đôi vàng!')}
  if(k==='swap'){if(B.answered){toast('Dùng khi đang trả lời câu hỏi nhé');return}stopTimer();nextB();toast('🔄 Đã đổi sang câu khác')}
  if(k==='rage'){if(B.rage){toast('Cuồng nộ đang được kích hoạt rồi');return}B.rage=true}
  if(k==='half'){if(B.answered||B.halfUsed){toast('Dùng khi đang trả lời câu hỏi nhé');return}B.halfUsed=true;const q=B.q;
    if(q.options){shuffle([...document.querySelectorAll('#bOpts .opt')].filter(o=>o.dataset.v!==q.answer)).slice(0,2).forEach(o=>{o.classList.add('gone');o.disabled=true})}
    else{const n=Math.ceil(q.answer.length/2);$('bqHint').innerHTML=`💡 ${esc(q.answer.slice(0,n))}${'_'.repeat(q.answer.length-n)} (${q.answer.length} ký tự)`}}
  addItem(k,-1);save();beep('ok');updB();
};

// ---------- end of battle ----------
function victory(){
  stopTimer();const r=st.rpg,ratio=B.hp/B.max,stars=ratio>=.7?3:ratio>=.4?2:1,ar=!!B.c.arena;
  const first=!ar&&!r.cleared[B.i];if(!ar)r.cleared[B.i]=Math.max(stars,r.cleared[B.i]||0);
  quest('win');touchStreak();save();if(!ar){unlock('boss1');if(stars===3)unlock('stars3');if(B.c.final)unlock('dragon')}xpBadges();
  B.reward={stars,first,opened:false};
  $('vTitle').textContent=`Đã hạ ${B.c.b.n}!`;
  $('vStars').innerHTML=[1,2,3].map(n=>n<=stars?'★':'<span class="off">★</span>').join('');
  $('vSub').textContent=`Đúng ${B.correct}/${B.total} câu · Combo cao nhất ${B.maxCombo} · Còn ${B.hp}/${B.max} HP · +${st.xp-B.xp0} XP`+(first?' · Lần đầu chiến thắng!':'');
  const ch=$('chest');ch.className='chest'+(stars===3?' gold':'');ch.style.display='';
  $('chestHint').style.display='';$('chestHint').textContent=stars===3?'✨ Rương vàng! Chạm để mở!':'Chạm vào rương để mở!';
  $('rewards').innerHTML='';$('vActions').style.display='none';
  $('vNext').style.display=B.i<LAST&&!ar?'':'none';$('vMap').textContent=ar?'Bộ từ 📁':'Bản đồ 🗺️';
  show('victory');confetti(90);beep('badge');
}
$('chest').onclick=()=>{
  const R=B.reward;if(!R||R.opened)return;R.opened=true;const r=st.rpg;
  $('chest').classList.add('open');$('chestHint').style.display='none';
  const ar=!!B.c.arena,gold=(ar?10+R.stars*5:25+B.i*4+R.stars*10+(R.first?30:0)+(B.c.boss?40:0))*(B.luck?2:1);addGold(gold);
  const got={};const n=ar?0:R.stars+(R.first?1:0); // arena: a little gold, no items
  if(R.first)got.potion=1;
  for(let j=0;j<n-(R.first?1:0);j++){const x=Math.random();const k=x<.36?'potion':x<.56?'shield':x<.76?'half':x<.86?'rage':x<.92?'time':x<.95?'swap':x<.97?'luck':x<.976?'xp2':x<.982?'ice':x<.988?'magnet':x<.991?'leech':x<.994?'bomb':x<.996?'revive':x<.998?'crit':x<.999?'dodge':x<.9995?'aegis':'elixir';got[k]=(got[k]||0)+1}
  Object.entries(got).forEach(([k,c])=>addItem(k,c));save();
  setTimeout(()=>{$('chest').style.display='none';
    $('rewards').innerHTML=`<div class="reward"><span class="e">💰</span>+${gold} vàng${B.luck?' (🍀 x2)':''}</div>`+
      Object.entries(got).map(([k,c],j)=>`<div class="reward" style="animation-delay:${(j+1)*.15}s"><span class="e">${ITEMS[k].e}</span>${ITEMS[k].n} x${c}</div>`).join('');
    $('vActions').style.display='';confetti(50);beep('end')},450);
};
$('vNext').onclick=()=>startBattle(B.i+1);
const leaveBattle=()=>B&&B.c.arena?openDecks():openMap();
$('vMap').onclick=leaveBattle;
function defeat(){
  stopTimer();const ar=!!B.c.arena;if(!ar)addGold(10);touchStreak();save();$('dMap').textContent=ar?'Bộ từ 📁':'Bản đồ 🗺️';
  $('dSub').innerHTML=`${B.c.b.e} ${esc(B.c.b.n)} còn ${B.bossHp}/${B.c.hp} HP.<br>Bạn nhận ${ar?'':'10 💰 an ủi và '}+${st.xp-B.xp0} XP. Mẹo: mua thêm 🧪 Bình máu hoặc 🛡️ Khiên trong cửa hàng, và ôn lại các từ bên dưới.`;
  $('dReview').innerHTML=B.wrongList.length?`<h2>📕 Từ cần ôn lại</h2>`+B.wrongList.map(q=>`<div class="it">${termHtml(q.it)}: ${esc(q.it.mean)}<br><span class="empty">${exLine(q.it)}</span></div>`).join(''):'';
  show('defeat');beep('no');
}
$('dRetry').onclick=()=>B.c.arena?startArena(B.c.arena):startBattle(B.i);
$('dMap').onclick=leaveBattle;

// ---------- arena: battle with an imported deck (no stars, no map progress, little gold) ----------
const ARENA_LINES=['Bộ từ này do chính ngươi chọn, đừng nói là quên rồi nhé!','Tự nhập từ mà không nhớ thì xấu hổ lắm đấy!','Để xem ngươi học bộ từ này đến đâu rồi!','Ta đã đọc trộm sổ từ vựng của ngươi. Chiến thôi!'];
function startArena(k){
  const d=st.decks[k],P=ALL.filter(x=>x.ti==='u'+k);if(!d||d.del||!P.length)return;
  const lv=Math.min(LAST-1,Math.floor(P.length/8)),j=Math.floor(Math.random()*LAST),boss=!!BOSSES[j].boss; // tougher with bigger decks
  const w=P.filter(x=>x.kind==='word').slice(0,3).map(x=>x.term).join(' · ')||P[0].term;
  startBattle(j,{...cfg(lv),i:j,final:false,boss,b:{...BOSSES[j],l:pick(ARENA_LINES)},topic:'📁 '+d.n,arena:k,pool:P,
    hp:Math.round((120+lv*20)*(boss?1.5:1)),atk:Math.round((12+lv*1.2)*(boss?1.2:1)),board:[w,P[0].term+' = '+P[0].mean]});
}
$('arenaBtn').onclick=openDecks;
document.addEventListener('keydown',e=>{
  if(!B||!$('battle').classList.contains('show'))return;
  if(B.answered&&e.key==='Enter'&&e.target.id!=='bIn'){e.preventDefault();goNextB();return}
  if(!B.answered&&B.q&&B.q.options&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll('#bOpts .opt')[+e.key-1];if(b&&!b.disabled)b.click()}
});
