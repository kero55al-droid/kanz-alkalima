(function(){
var $app=document.getElementById('app');
var LS={get:function(k,d){try{var v=localStorage.getItem('kk_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('kk_'+k,JSON.stringify(v))}catch(e){}}};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function nums(s){return '<bdi dir="ltr">'+s+'</bdi>'}
function fmtRef(r){var m=r.match(/^(.*?)\s*(\d+\s*[:\-–\d\s]*\d|\d+)\s*$/);
  if(!m)return esc(r);
  /* مثال: "1 صموئيل 17: 50" */
  var m2=r.match(/^((?:\d\s)?\D+?)\s+(\d[\d:\s\-–]*)$/);
  if(m2)return esc(m2[1])+' '+nums(m2[2].replace(/\s+/g,''));
  return esc(r)}
function arD(s){return String(s).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.charAt(d)})}
function verseRef(v){return esc(v.book)+' '+nums(arD(v.ch+':'+v.v))}
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function go(fn){window.scrollTo(0,0);fn()}
function show(node){$app.innerHTML='';$app.appendChild(node)}
function topbar(title,right){return '<div class="top"><button class="back" id="bk">→ الرئيسية</button><div class="stars">'+(right||'')+'</div></div>'}

/* ---------- الرئيسية ---------- */
function home(){
  var v=LS.get('verse',{}),rr=LS.get('run',null),t=rr?rr.pos:0,tot=rr?rr.ids.length:(window.RUN_SIZE||15);if(rr&&t>=tot){t=0}
  var vs=VERSES.filter(function(x){return v[vk(x)]}).length;
  var n=el('<div><h1>💎 '+APP.name+'</h1><p class="sub">اختار لعبة وابدأ</p><div class="menu">'+
   '<button class="big c1" id="g1"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="14" y="6" width="92" height="52" rx="8" fill="#fff4cf" stroke="#c9922b" stroke-width="3"/><path d="M26 44 C40 20 54 52 68 30 S86 22 94 20" fill="none" stroke="#c9922b" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M94 12 l9 9 -9 12 -9 -12z" fill="#3aa6ff" stroke="#1a5fa8" stroke-width="2"/><circle cx="26" cy="46" r="5" fill="#e0453a"/></svg></span><span>كنز الكتاب<small>أحسن نتيجة: '+bestScore()+' ⭐</small></span></button>'+
   '<button class="big c2" id="g2"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M60 52 C44 42 22 42 12 46 L12 14 C22 10 44 10 60 20Z" fill="#fff" stroke="#2f8f4e" stroke-width="3"/><path d="M60 52 C76 42 98 42 108 46 L108 14 C98 10 76 10 60 20Z" fill="#fff" stroke="#2f8f4e" stroke-width="3"/><path d="M60 20 V52" stroke="#2f8f4e" stroke-width="3"/><path d="M22 22 C32 20 42 22 52 27M22 31 C32 29 42 31 52 36M68 27 C78 22 88 20 98 22M68 36 C78 31 88 29 98 31" stroke="#9fd8b0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M84 8 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#ffc83d"/></svg></span><span>حفظ الآية<small>'+vs+' من '+VERSES.length+' آية</small></span></button>'+
   '<button class="big c3" id="g3"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="60" cy="32" r="27" fill="#fff" stroke="#d6426b" stroke-width="3"/><circle cx="60" cy="25" r="9" fill="#d6426b"/><path d="M42 50 C44 38 76 38 78 50" fill="#d6426b"/><circle cx="92" cy="14" r="11" fill="#ffc83d" stroke="#c9922b" stroke-width="2"/><text x="92" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#14305c">?</text></svg></span><span>مين أنا؟<small>خمّن الشخصية من التلميحات</small></span></button>'+
   '<button class="big c4" id="g4"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M60 6 L98 14 V34 C98 48 80 58 60 62 C40 58 22 48 22 34 V14Z" fill="#fff" stroke="#2d6fc4" stroke-width="3"/><path d="M40 20 L80 48M80 20 L40 48" stroke="#2d6fc4" stroke-width="6" stroke-linecap="round"/><path d="M60 14 V54" stroke="#ffc83d" stroke-width="5" stroke-linecap="round"/></svg></span><span>المعركة<small>فريق ضد فريق على شاشة واحدة</small></span></button>'+
   '<button class="big c5" id="g5"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="24" y="4" width="34" height="27" rx="8" fill="#ff5a5a"/><rect x="62" y="4" width="34" height="27" rx="8" fill="#ffc83d"/><rect x="24" y="34" width="34" height="27" rx="8" fill="#3fc46a"/><rect x="62" y="34" width="34" height="27" rx="8" fill="#3d8bff"/></svg></span><span>ذاكرة الألوان<small>أحسن مستوى: '+LS.get('mbest',0)+'</small></span></button>'+
   '<button class="big c6" id="g6"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="16" cy="32" r="12" fill="#3d8bff"/><circle cx="44" cy="32" r="12" fill="#3d8bff"/><circle cx="72" cy="32" r="12" fill="#3d8bff"/><path d="M102 17 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ff8a1f" stroke="#c4600c" stroke-width="2" stroke-linejoin="round"/></svg></span><span>مين الدخيل؟<small>أحسن نتيجة: '+LS.get('obest',0)+' ⭐</small></span></button>'+
   '<button class="big c7" id="g7"><span class="art"><svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="6" y="10" width="32" height="44" rx="8" fill="#fff" stroke="#2d8fd6" stroke-width="3"/><rect x="44" y="10" width="32" height="44" rx="8" fill="#ffc83d"/><rect x="82" y="10" width="32" height="44" rx="8" fill="#fff" stroke="#2d8fd6" stroke-width="3"/><g font-size="28" font-weight="800" text-anchor="middle" fill="#14305c" font-family="sans-serif"><text x="22" y="42">3</text><text x="60" y="42">+</text><text x="98" y="42">7</text></g></svg></span><span>لعبة الأرقام<small>أحسن نتيجة: '+LS.get('nbest',0)+' ⭐</small></span></button>'+
   '</div></div>');
  n.querySelector('#g7').onclick=function(){go(window.numgame)};
  n.querySelector('#g6').onclick=function(){go(window.oddgame)};
  n.querySelector('#g5').onclick=function(){go(window.memory)};
  n.querySelector('#g4').onclick=function(){go(window.battle)};
  n.querySelector('#g1').onclick=function(){go(startJourney)};
  n.querySelector('#g2').onclick=function(){go(verseList)};
  n.querySelector('#g3').onclick=function(){go(who)};
  show(n);
}

/* ---------- كنز الكتاب ---------- */
var BANK=QUESTIONS.concat(window.QUESTIONS2||[]);
var RUN=window.RUN_SIZE||15,LIVES=window.LIVES||3,P_OK=window.PTS_CORRECT||10,P_HEART=window.PTS_PER_HEART||10,P_PERFECT=window.PTS_PERFECT||50;
var cur=null; /* الرحلة الحالية: في الذاكرة بس، لو الطفل خرج تبدأ رحلة جديدة */
function newRun(){
  var seen=LS.get('seen',[]);
  var all=BANK.map(function(q){return q.q});
  var unseen=all.filter(function(t){return seen.indexOf(t)<0});
  var pick;
  if(unseen.length>=RUN){pick=shuffle(unseen).slice(0,RUN)}
  else{
    pick=shuffle(unseen);LS.set('seen',[]);
    var rest=shuffle(all.filter(function(t){return pick.indexOf(t)<0}));
    pick=pick.concat(rest.slice(0,RUN-pick.length));
  }
  return {ids:pick,pos:0,lives:LIVES,score:0,wrongs:0};
}
function startJourney(){cur=newRun();treasure()}
function hearts(n){var s='';for(var k=0;k<LIVES;k++)s+=k<n?'❤️':'🖤';return s}
function markSeen(t){var s=LS.get('seen',[]);if(s.indexOf(t)<0){s.push(t);LS.set('seen',s)}}
function bestScore(){return LS.get('best',0)}
function treasure(){
  if(!cur)return startJourney();
  var run=cur,i=run.pos;
  if(i>=run.ids.length)return treasureEnd(true);
  var q=BANK.filter(function(x){return x.q===run.ids[i]})[0];
  markSeen(q.q);
  var dots='';for(var k=0;k<run.ids.length;k++)dots+='<div class="dot '+(k<i?'done':k==i?'now':'')+'">'+(k<i?'✓':'')+'</div>';
  var opts=shuffle([q.a].concat(q.w));
  var n=el('<div>'+topbar()+'<div class="hud"><span>'+hearts(run.lives)+'</span><span>⭐ '+run.score+'</span></div><div class="path">'+dots+'</div><div class="card"><div class="q">'+esc(q.q)+'</div></div><div class="opts"></div><div id="fb"></div></div>');
  n.querySelector('#bk').onclick=function(){cur=null;home()};
  var box=n.querySelector('.opts'),btns=[];
  opts.forEach(function(o){var b=el('<button class="opt">'+esc(o)+'</button>');btns.push(b);
    b.onclick=function(){
      if(box.dataset.done)return;
      box.dataset.done=1;
      var right=(o===q.a);
      btns.forEach(function(x){if(x.textContent===q.a)x.classList.add('ok')});
      if(right){run.score+=P_OK;}
      else{b.classList.add('bad','shake');run.lives--;run.wrongs++;}
      run.pos=i+1;
      n.querySelector('.hud').innerHTML='<span>'+hearts(run.lives)+'</span><span>⭐ '+run.score+'</span>';
      var last=run.pos>=run.ids.length,dead=run.lives<=0;
      n.querySelector('#fb').innerHTML='<div class="ref">'+(right?'برافو! 🎉 +'+P_OK:'غلط 💔 الصح: '+esc(q.a))+' &nbsp;|&nbsp; المرجع: '+fmtRef(q.r)+'</div><button class="next">'+(dead?'كمّل':last?'افتح الكنز 💎':'المرحلة اللي بعدها ←')+'</button>';
      n.querySelector('.next').onclick=function(){go(function(){dead?gameOver():last?treasureEnd(true):treasure()})};
    };box.appendChild(b)});
  show(n);
}
function saveBest(sc){var b=bestScore();if(sc>b){LS.set('best',sc);return true}return false}
function gameOver(){
  var run=cur,isNew=saveBest(run.score);
  var n=el('<div>'+topbar()+'<div class="bigemoji">💔</div><h1>خلصت القلوب!</h1><p class="sub">وصلت للمرحلة '+run.pos+' من '+run.ids.length+'<br>نقطك: <b>'+run.score+'</b> ⭐'+(isNew?'<br>🏆 رقم قياسي جديد!':'<br>أحسن نتيجة: '+bestScore())+'</p><p class="sub" style="opacity:.7">جرّب تاني وهتلاقي أسئلة جديدة</p><button class="next" id="hm">الرئيسية</button></div>');
  n.querySelector('#bk').onclick=function(){cur=null;home()};
  var t=setTimeout(function(){cur=null;home()},6000);
  n.querySelector('#hm').onclick=function(){clearTimeout(t);cur=null;home()};
  show(n);
}
function treasureEnd(win){
  var run=cur;if(!run){return home()}
  var bonus=run.lives*P_HEART,perfect=run.wrongs===0?P_PERFECT:0,total=run.score+bonus+perfect;
  var isNew=saveBest(total);
  var n=el('<div>'+topbar()+'<div class="bigemoji">💎👑</div><h1>فتحت الكنز!</h1><div class="card center" style="line-height:2"><div>إجابات صح: '+run.score+'</div><div>قلوب باقية '+hearts(run.lives)+': +'+bonus+'</div>'+(perfect?'<div>بدون أي غلطة 🌟: +'+perfect+'</div>':'')+'<div style="font-size:26px;font-weight:800">المجموع: '+total+' ⭐</div></div><p class="sub">'+(isNew?'🏆 رقم قياسي جديد!':'أحسن نتيجة: '+bestScore())+'</p><button class="next" id="again">رحلة جديدة 🗺️</button></div>');
  n.querySelector('#bk').onclick=function(){cur=null;home()};
  n.querySelector('#again').onclick=function(){go(startJourney)};
  show(n);
}

/* ---------- حفظ الآية ---------- */
function vk(v){return v.book+'|'+v.ch+'|'+v.v}
function mineList(){
  var m=LS.get('mine',null),l=LS.get('mylist',[]);
  if(m&&m.text){l.push({text:m.text,ref:m.ref});LS.set('mylist',l);LS.set('mine',null)}
  return l.map(function(x,i){return {text:x.text,ref:x.ref,custom:1,idx:i,key:'add|'+x.ref+'|'+x.text.length}});
}
function refHtml(v){return v.custom?fmtRef(v.ref||''):verseRef(v)}
function keyOf(v){return v.custom?v.key:vk(v)}
function allVerses(){return mineList().concat(VERSES)}
function randomVerse(){
  var seen=LS.get('seenV',[]),all=allVerses();
  var un=all.filter(function(v){return seen.indexOf(keyOf(v))<0});
  if(!un.length){seen=[];un=all.slice()}
  var v=shuffle(un)[0];seen.push(keyOf(v));LS.set('seenV',seen);return v;
}
function nrm(s){
  s=String(s).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'');
  s=s.replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-0x660});
  s=s.replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
  return s.replace(/[\s:：.\-–]+/g,function(m){return m.indexOf(':')>=0||m.indexOf('：')>=0?':':' '}).toLowerCase().trim();
}
function hay(v){return nrm(v.custom?v.ref+' '+v.text:v.book+' '+v.ch+':'+v.v+' '+v.text)}
function verseList(){
  var st=LS.get('verse',{});
  var list=allVerses();
  var n=el('<div>'+topbar()+'<button class="ghost" id="add">➕ أضف آية</button><h1 style="font-size:28px">📖 حفظ الآية</h1><div class="srch"><input id="q" class="inp" placeholder="🔍 دوّر بالشاهد أو بكلمة من الآية" autocomplete="off"><button class="sbtn" id="sb">🔍</button></div><button class="next" id="rnd" style="margin:0 0 14px">🎲 آية جديدة</button><div class="grid" id="gr"></div><button class="reset" id="rs" style="margin-top:6px">مسح النجوم</button></div>');
  var gr=n.querySelector('#gr'),q=n.querySelector('#q');
  function draw(){
    var toks=nrm(q.value).split(' ').filter(Boolean),h='',c=0;
    list.forEach(function(v,i){
      var t=hay(v);if(toks.some(function(k){return t.indexOf(k)<0}))return;
      c++;h+='<button class="vb'+(v.custom?' mine':'')+'" data-i="'+i+'"><span>'+(st[keyOf(v)]?stars(st[keyOf(v)]):'')+'</span>'+refHtml(v)+'</button>';
    });
    gr.innerHTML=h||'<p class="sub" style="grid-column:1/-1">مفيش آية بالشكل ده 🤔</p>';
    Array.prototype.forEach.call(gr.querySelectorAll('.vb'),function(b){b.onclick=function(){var v=list[+b.dataset.i];go(function(){verseIntro(v)})}});
  }
  q.oninput=draw;n.querySelector('#sb').onclick=function(){draw();q.blur()};
  q.onkeydown=function(e){if(e.key==='Enter'){draw();q.blur()}};
  n.querySelector('#bk').onclick=home;
  n.querySelector('#rs').onclick=function(){if(confirm('تمسح كل النجوم؟')){LS.set('verse',{});verseList()}};
  n.querySelector('#add').onclick=function(){go(addVerse)};
  n.querySelector('#rnd').onclick=function(){var v=randomVerse();go(function(){verseIntro(v)})};
  show(n);draw();
}
function addVerse(){
  var mine=mineList();
  var h='<div>'+topbar()+'<h1 style="font-size:26px">➕ أضف آية</h1><div class="card"><p class="center" style="margin-top:0;font-weight:700">الآية بتتحفظ على الجهاز ده وتظهر فوق في قائمة الآيات</p><textarea id="tx" class="inp" rows="4" placeholder="نص الآية"></textarea><input id="rf" class="inp" placeholder="الشاهد، مثال: يوحنا 3:16"><button class="next" id="sv">حفظ</button></div>';
  if(mine.length){h+='<p class="sub">آياتي</p>';mine.forEach(function(v,i){h+='<div class="card myrow"><span>'+refHtml(v)+'</span><button class="del" data-i="'+i+'">مسح</button></div>'})}
  var n=el(h+'</div>');
  n.querySelector('#bk').onclick=verseList;
  n.querySelector('#sv').onclick=function(){var t=n.querySelector('#tx').value.trim(),r=n.querySelector('#rf').value.trim();if(!t||!r){alert('اكتب النص والشاهد');return}var l=LS.get('mylist',[]);l.unshift({text:t,ref:r});LS.set('mylist',l);verseList()};
  Array.prototype.forEach.call(n.querySelectorAll('.del'),function(b){b.onclick=function(){if(!confirm('تمسح الآية دي؟'))return;var l=LS.get('mylist',[]);l.splice(+b.dataset.i,1);LS.set('mylist',l);addVerse()}});
  show(n);
}
function verseIntro(v){
  var n=el('<div>'+topbar()+'<div class="card"><div class="verse">'+esc(v.text)+'</div><div class="ref">'+refHtml(v)+'</div></div><button class="next" id="go">اقرأها كويس وبعدين ابدأ ▶</button></div>');
  n.querySelector('#bk').onclick=verseList;
  n.querySelector('#go').onclick=function(){go(function(){verseRound(v,0,0)})};
  show(n);
}
var FR=[0.25,0.5,0.75,1];
function verseRound(v,lvl,mistakes){
  var words=v.text.split(/\s+/);
  var idx=words.map(function(_,k){return k});
  var cnt=Math.max(1,Math.round(words.length*FR[lvl]));
  var hid=shuffle(idx).slice(0,cnt).sort(function(a,b){return a-b});
  var hset={};hid.forEach(function(k){hset[k]=1});
  var html='';words.forEach(function(w,k){html+=hset[k]?'<span class="blank" data-k="'+k+'">'+esc(w)+'</span> ':esc(w)+' '});
  var lv='';for(var k=0;k<4;k++)lv+='<i class="'+(k<=lvl?'on':'')+'"></i>';
  var n=el('<div>'+topbar()+'<div class="lvl">'+lv+'</div><div class="card"><div class="verse">'+html+'</div><div class="ref">'+refHtml(v)+'</div></div><div class="bank"></div><div id="fb"></div></div>');
  n.querySelector('#bk').onclick=verseList;
  var pos=0;
  var blanks=n.querySelectorAll('.blank');
  function mark(){Array.prototype.forEach.call(blanks,function(b,k){b.classList.toggle('cur',k===pos)})}
  mark();
  var bank=n.querySelector('.bank');
  shuffle(hid).forEach(function(k){
    var c=el('<button class="chip">'+esc(words[k])+'</button>');
    c.onclick=function(){
      if(pos>=hid.length||c.disabled)return;
      if(words[k]===words[hid[pos]]){
        blanks[pos].classList.add('fill');blanks[pos].classList.remove('cur');c.disabled=true;c.style.visibility='hidden';pos++;mark();
        if(pos>=hid.length)finish();
      }else{mistakes++;c.classList.add('shake');setTimeout(function(){c.classList.remove('shake')},400)}
    };bank.appendChild(c)});
  function finish(){
    if(lvl<3){
      n.querySelector('#fb').innerHTML='<button class="next">👏 برافو! المستوى اللي بعده ←</button>';
      n.querySelector('.next').onclick=function(){go(function(){verseRound(v,lvl+1,mistakes)})};
    }else{
      var s=mistakes===0?3:mistakes<=3?2:1;
      var st=LS.get('verse',{}),key=keyOf(v);if(!st[key]||st[key]<s)st[key]=s;LS.set('verse',st);
      n.querySelector('#fb').innerHTML='<div class="center"><div class="bigemoji">🌟</div><div class="stars" style="font-size:38px;color:#ffd75e">'+stars(s)+'</div></div><button class="next" id="nx">🎲 آية جديدة ←</button><button class="ghost" id="ls" style="margin-top:10px">كل الآيات</button>';
      n.querySelector('#nx').onclick=function(){var nv=randomVerse();go(function(){verseIntro(nv)})};
      n.querySelector('#ls').onclick=verseList;
    }
  }
  show(n);
}

/* ---------- مين أنا؟ ---------- */
function norm(s){
  s=String(s).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'');
  s=s.replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
  s=s.replace(/[^\u0600-\u06FFa-z0-9\s]/gi,' ').replace(/\s+/g,' ').trim();
  return s.split(' ').map(function(w){return w.length>3&&w.indexOf('ال')===0?w.slice(2):w}).join(' ');
}
function accepted(c){return [c.n].concat(c.alt||[]).map(norm)}
var lastChar=null;
function pickChar(){
  var seen=LS.get('wseen',[]);
  var left=[];for(var k=0;k<CHARS.length;k++){if(seen.indexOf(CHARS[k].n)<0)left.push(k)}
  if(!left.length){seen=[];for(var k2=0;k2<CHARS.length;k2++)if(CHARS[k2].n!==lastChar)left.push(k2)}
  var i=left[Math.floor(Math.random()*left.length)];
  seen.push(CHARS[i].n);LS.set('wseen',seen);lastChar=CHARS[i].n;return i;
}
function who(){
  var i=pickChar();
  var c=CHARS[i],shown=1,done=false,ok=accepted(c);
  var n=el('<div>'+topbar()+'<div class="pts" id="pts"></div><div id="hs"></div><div id="acts"></div><div id="ans"></div><div id="fb"></div></div>');
  n.querySelector('#bk').onclick=home;
  var hs=n.querySelector('#hs'),acts=n.querySelector('#acts'),ans=n.querySelector('#ans');
  function pts(){return Math.max(1,6-shown)}
  function draw(){
    hs.innerHTML='';
    for(var k=0;k<shown;k++)hs.appendChild(el('<div class="hint'+(k===shown-1&&!done?' new':'')+'">'+(k+1)+'. '+esc(c.h[k])+'</div>'));
    if(shown===c.h.length)hs.appendChild(el('<div class="hint" style="background:#fff3c4">🔤 أول حرف من اسمي: <b>'+esc(c.n.charAt(0))+'</b></div>'));
    n.querySelector('#pts').innerHTML=done?'':'النقاط اللي هتاخدها: <b>'+pts()+'</b> ⭐';
    if(done)return;
    var h='';
    if(shown<c.h.length)h+='<button class="ghost" id="more">💡 تلميح تاني</button>';
    if(!ans.firstChild)h+='<button class="next" id="wr" style="margin-top:0">✍️ اكتب الإجابة</button>';
    if(shown>=c.h.length)h+='<button class="reset" id="giveup" style="display:block;margin:14px auto 0">مش عارف؟ شوف الإجابة</button>';
    acts.innerHTML=h;
    var m=acts.querySelector('#more');if(m)m.onclick=function(){shown++;draw()};
    var w=acts.querySelector('#wr');if(w)w.onclick=openInput;
    var g=acts.querySelector('#giveup');if(g)g.onclick=function(){finish(0,false)};
  }
  function openInput(){
    ans.innerHTML='<input id="ai" class="inp" placeholder="اكتب اسم الشخصية" autocomplete="off"><button class="next" id="sub" style="margin-top:0">تأكيد ✔</button><div id="msg" class="center" style="min-height:24px;margin-top:8px"></div>';
    var inp=ans.querySelector('#ai');inp.focus();
    function submit(){
      var v=norm(inp.value);if(!v)return;
      if(ok.indexOf(v)>=0)finish(pts(),true);
      else{inp.classList.add('shake');setTimeout(function(){inp.classList.remove('shake')},400);ans.querySelector('#msg').textContent='مش دي 🤔 جرّب تاني أو خد تلميح';}
    }
    ans.querySelector('#sub').onclick=submit;
    inp.onkeydown=function(e){if(e.key==='Enter')submit()};
    var w=acts.querySelector('#wr');if(w)w.style.display='none';
  }
  function finish(p,win){
    done=true;
        shown=c.h.length;draw();acts.innerHTML='';ans.innerHTML='';
    n.querySelector('#fb').innerHTML='<div class="card center"><div style="font-size:22px;font-weight:700">'+(win?'برافو! 🎉':'الإجابة')+'</div><div style="font-size:30px;font-weight:800;margin:6px 0">'+esc(c.n)+'</div>'+(win?'<div class="stars" style="font-size:24px;color:#e8a500">+'+p+' نقطة ⭐</div>':'')+'</div><button class="next">الشخصية اللي بعدها ←</button>';
    n.querySelector('.next').onclick=function(){go(who)};
  }
  draw();
  show(n);
}

window.KK={LS:LS,BANK:BANK,shuffle:shuffle,el:el,esc:esc,show:show,fmtRef:fmtRef,home:home};
home();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
