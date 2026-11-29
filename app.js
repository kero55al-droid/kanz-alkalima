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
function verseRef(v){return esc(v.book)+' '+nums(v.ch+':'+v.v)}
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function go(fn){window.scrollTo(0,0);fn()}
function show(node){$app.innerHTML='';$app.appendChild(node)}
function topbar(title,right){return '<div class="top"><button class="back" id="bk">→ الرئيسية</button><div class="stars">'+(right||'')+'</div></div>'}

/* ---------- الرئيسية ---------- */
function home(){
  var v=LS.get('verse',{}),c=LS.get('chars',{}),rr=LS.get('run',null),t=rr?rr.pos:0,tot=rr?rr.ids.length:(window.RUN_SIZE||15);if(rr&&t>=tot){t=0}
  var vs=VERSES.filter(function(x){return v[vk(x)]}).length,cs=Object.keys(c).length;
  var n=el('<div><h1>💎 '+APP.name+'</h1><p class="sub">اختار لعبة وابدأ</p><div class="menu">'+
   '<button class="big c1" id="g1"><span class="ic">🗺️</span><span>كنز الكتاب<small>أحسن نتيجة: '+bestScore()+' ⭐</small></span></button>'+
   '<button class="big c2" id="g2"><span class="ic">📖</span><span>حفظ الآية<small>'+vs+' من '+VERSES.length+' آية</small></span></button>'+
   '<button class="big c3" id="g3"><span class="ic">🕵️</span><span>مين أنا؟<small>'+cs+' من '+CHARS.length+' شخصية</small></span></button>'+
   '<button class="big c4" id="g4"><span class="ic">⚔️</span><span>المعركة<small>فريق ضد فريق على شاشة واحدة</small></span></button>'+
   '</div></div>');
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
function todayVerse(){
  var m=LS.get('mine',null);
  if(m&&m.text)return {text:m.text,ref:m.ref,custom:1,key:'today|'+m.ref+'|'+m.text.length};
  var t=window.TODAY;
  if(t&&t.text&&t.text.trim())return {text:t.text.trim(),ref:(t.ref||'').trim(),custom:1,key:'today|'+(t.ref||'')+'|'+t.text.length};
  return null;
}
function refHtml(v){return v.custom?fmtRef(v.ref||''):verseRef(v)}
function keyOf(v){return v.custom?v.key:vk(v)}
function randomVerse(){
  var seen=LS.get('seenV',[]);
  var un=VERSES.filter(function(v){return seen.indexOf(vk(v))<0});
  if(!un.length){seen=[];un=VERSES.slice()}
  var v=shuffle(un)[0];seen.push(vk(v));LS.set('seenV',seen);return v;
}
function verseList(){
  var st=LS.get('verse',{});
  var g='';VERSES.forEach(function(v,i){g+='<button class="vb" data-i="'+i+'"><span>'+(st[vk(v)]?stars(st[vk(v)]):'')+'</span>'+verseRef(v)+'</button>'});
  var td=todayVerse();
  var tdh=td?'<div class="card today"><div class="center" style="font-weight:700;font-size:20px">⭐ آية النهاردة</div><div class="center ref" style="font-size:20px;opacity:1;margin:6px 0 10px">'+refHtml(td)+(st[td.key]?' &nbsp; <span style="color:#e8a500">'+stars(st[td.key])+'</span>':'')+'</div><button class="next" id="td" style="margin-top:0">احفظها ▶</button></div>':'';
  var n=el('<div>'+topbar()+'<h1 style="font-size:28px">📖 حفظ الآية</h1>'+tdh+'<button class="next" id="rnd" style="margin:0 0 14px">🎲 آية جديدة</button><p class="sub">أو اختار آية</p><div class="grid">'+g+'</div><button class="reset" id="srv">🔒 للخدام</button><button class="reset" id="rs" style="margin-top:6px">مسح النجوم</button></div>');
  n.querySelector('#bk').onclick=home;
  n.querySelector('#rs').onclick=function(){if(confirm('تمسح كل النجوم؟')){LS.set('verse',{});verseList()}};
  n.querySelector('#srv').onclick=function(){go(servant)};
  n.querySelector('#rnd').onclick=function(){var v=randomVerse();go(function(){verseIntro(v)})};
  if(td)n.querySelector('#td').onclick=function(){go(function(){verseIntro(td)})};
  Array.prototype.forEach.call(n.querySelectorAll('.vb'),function(b){b.onclick=function(){var v=VERSES[+b.dataset.i];go(function(){verseIntro(v)})}});
  show(n);
}
function servant(){
  var pass=window.SERVANT_PASSCODE||'0000';
  var n=el('<div>'+topbar()+'<h1 style="font-size:26px">🔒 للخدام</h1><div class="card" id="box"><p class="center" style="margin-top:0">اكتب كلمة السر</p><input id="pw" type="password" inputmode="numeric" class="inp" placeholder="••••"><button class="next" id="ok">دخول</button></div></div>');
  n.querySelector('#bk').onclick=verseList;
  n.querySelector('#ok').onclick=function(){
    if(n.querySelector('#pw').value!==pass){var p=n.querySelector('#pw');p.classList.add('shake');setTimeout(function(){p.classList.remove('shake')},400);return}
    var m=LS.get('mine',{text:'',ref:''});
    n.querySelector('#box').innerHTML='<p class="center" style="margin-top:0;font-weight:700">آية النهاردة (على الجهاز ده بس)</p><textarea id="tx" class="inp" rows="4" placeholder="نص الآية">'+esc(m.text||'')+'</textarea><input id="rf" class="inp" placeholder="المرجع، مثال: يوحنا 3:16" value="'+esc(m.ref||'')+'"><button class="next" id="sv">حفظ</button><button class="ghost" id="cl" style="margin-top:10px;color:#14305c;border-color:#14305c">مسح آية الجهاز</button><p class="center" style="font-size:13px;opacity:.7">عشان الآية تظهر عند كل الأطفال على أجهزتهم، ابعتها للي بيدير اللعبة وهو يحدّث الملف المشترك.</p>';
    n.querySelector('#sv').onclick=function(){var t=n.querySelector('#tx').value.trim(),r=n.querySelector('#rf').value.trim();if(!t||!r){alert('اكتب النص والمرجع');return}LS.set('mine',{text:t,ref:r});verseList()};
    n.querySelector('#cl').onclick=function(){LS.set('mine',null);verseList()};
  };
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
function who(){
  var st=LS.get('chars',{});
  var left=[];for(var k=0;k<CHARS.length;k++){if(st[k]==null)left.push(k)}var i=left.length?left[Math.floor(Math.random()*left.length)]:-1;
  if(i<0)return whoEnd();
  var c=CHARS[i],shown=1,done=false,ok=accepted(c);
  var n=el('<div>'+topbar()+'<p class="sub" style="margin-bottom:6px">باقي '+left.length+' من '+CHARS.length+' شخصية</p><div class="pts" id="pts"></div><div id="hs"></div><div id="acts"></div><div id="ans"></div><div id="fb"></div></div>');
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
    var s2=LS.get('chars',{});s2[i]=p;LS.set('chars',s2);
    shown=c.h.length;draw();acts.innerHTML='';ans.innerHTML='';
    n.querySelector('#fb').innerHTML='<div class="card center"><div style="font-size:22px;font-weight:700">'+(win?'برافو! 🎉':'الإجابة')+'</div><div style="font-size:30px;font-weight:800;margin:6px 0">'+esc(c.n)+'</div>'+(win?'<div class="stars" style="font-size:24px;color:#e8a500">+'+p+' نقطة ⭐</div>':'')+'</div><button class="next">الشخصية اللي بعدها ←</button>';
    n.querySelector('.next').onclick=function(){go(who)};
  }
  draw();
  show(n);
}
function whoEnd(){
  var st=LS.get('chars',{}),tot=0;Object.keys(st).forEach(function(k){tot+=st[k]});
  var n=el('<div>'+topbar()+'<div class="bigemoji">🏆</div><h1>خلصت كل الشخصيات!</h1><p class="sub">النقاط: '+tot+' من '+(CHARS.length*5)+' ⭐</p><button class="next" id="again">العب تاني</button></div>');
  n.querySelector('#bk').onclick=home;
  n.querySelector('#again').onclick=function(){LS.set('chars',{});go(who)};
  show(n);
}

window.KK={BANK:BANK,shuffle:shuffle,el:el,esc:esc,show:show,fmtRef:fmtRef,home:home};
home();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
