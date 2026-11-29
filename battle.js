/* المعركة: فرق على شاشة واحدة */
(function(){
var K={},TEAMS=window.BATTLE_TEAMS||['الفريق الأول','الفريق التاني','الفريق التالت','الفريق الرابع'],HP=window.BATTLE_HEARTS||3;
var COL=['#ffd75e','#8fe3a1','#ff9fb2','#9fd0ff'];
var names=TEAMS.slice(),count=2,used=[];
function leave(){document.body.classList.remove('wide');K.home()}
function heartsOf(n){var s='';for(var i=0;i<HP;i++)s+=i<n?'❤️':'🖤';return s}
function nextQ(){
  var all=K.BANK;
  var un=all.filter(function(q){return used.indexOf(q.q)<0});
  if(!un.length){used=[];un=all}
  var q=K.shuffle(un)[0];used.push(q.q);return q;
}
function setup(){
  document.body.classList.add('wide');
  var h='<div class="bsetup"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><h1>⚔️ المعركة</h1><p class="sub">اختاروا عدد الفرق واكتبوا الأسماء</p><div class="cnt">';
  for(var c=2;c<=4;c++)h+='<button class="cb'+(c===count?' on':'')+'" data-c="'+c+'">'+c+' فرق</button>';
  h+='</div><div class="names">';
  for(var i=0;i<4;i++)h+='<input class="inp tn" data-i="'+i+'" maxlength="16" value="'+K.esc(names[i])+'" style="border-color:'+COL[i]+';'+(i>=count?'display:none':'')+'">';
  h+='</div><button class="next" id="st">ابدأوا المعركة ⚔️</button></div>';
  var n=K.el(h);
  n.querySelector('#bk').onclick=leave;
  Array.prototype.forEach.call(n.querySelectorAll('.cb'),function(b){b.onclick=function(){
    count=+b.dataset.c;
    Array.prototype.forEach.call(n.querySelectorAll('.cb'),function(x){x.classList.toggle('on',x===b)});
    Array.prototype.forEach.call(n.querySelectorAll('.tn'),function(t,i){t.style.display=i<count?'':'none'});
  }});
  n.querySelector('#st').onclick=function(){
    Array.prototype.forEach.call(n.querySelectorAll('.tn'),function(t,i){var v=t.value.trim();names[i]=v||TEAMS[i]});
    play();
  };
  K.show(n);
}
function play(){
  var hp=[];for(var i=0;i<count;i++)hp.push(HP);
  var turn=0;
  round();
  function panel(i){return '<div class="tp" id="tp'+i+'" style="--c:'+COL[i]+'"><div class="tnm">'+K.esc(names[i])+'</div><div class="th">'+heartsOf(hp[i])+'</div></div>'}
  function round(){
    window.scrollTo(0,0);
    var q=nextQ(),opts=K.shuffle([q.a].concat(q.w)),L='',R='';
    for(var i=0;i<count;i++){if(i%2===0)L+=panel(i);else R+=panel(i)}
    var n=K.el('<div class="bt"><div class="bcol">'+L+'</div><div class="bmid"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="turn" style="background:'+COL[turn]+'">دور: '+K.esc(names[turn])+'</div><div class="card"><div class="q bq">'+K.esc(q.q)+'</div></div><div class="opts bo"></div><div id="fb"></div></div><div class="bcol">'+R+'</div></div>');
    n.querySelector('#bk').onclick=leave;
    n.querySelector('#tp'+turn).classList.add('act');
    var box=n.querySelector('.bo'),btns=[];
    opts.forEach(function(o){var b=K.el('<button class="opt">'+K.esc(o)+'</button>');btns.push(b);
      b.onclick=function(){
        if(box.dataset.done)return;box.dataset.done=1;
        var right=o===q.a;
        btns.forEach(function(x){if(x.textContent===q.a)x.classList.add('ok')});
        var dead=false;
        if(!right){b.classList.add('bad','shake');hp[turn]--;
          var p=n.querySelector('#tp'+turn);p.querySelector('.th').innerHTML=heartsOf(hp[turn]);p.classList.add('hit');
          dead=hp[turn]<=0}
        var last=turn;
        n.querySelector('#fb').innerHTML='<div class="ref bref">'+(right?'برافو '+K.esc(names[last])+'! 🎉':'غلط 💔 الصح: '+K.esc(q.a))+' &nbsp;|&nbsp; المرجع: '+K.fmtRef(q.r)+'</div><button class="next">'+(dead?'شوفوا النتيجة':'السؤال اللي بعده ←')+'</button>';
        n.querySelector('.next').onclick=function(){
          if(dead)return end(last);
          turn=(turn+1)%count;round();
        };
      };box.appendChild(b)});
    K.show(n);
  }
  function end(loser){
    window.scrollTo(0,0);
    var mx=Math.max.apply(null,hp.filter(function(_,i){return i!==loser}));
    var win=[];for(var i=0;i<count;i++)if(i!==loser&&hp[i]===mx)win.push(i);
    var wt=win.map(function(i){return names[i]}).map(K.esc).join(' و ');
    var h='<div class="bend"><div class="bigemoji">🏆</div><h1>'+(win.length>1?'الفائزين: ':'الفائز: ')+wt+'</h1><p class="sub">'+K.esc(names[loser])+' خلصت قلوبه 💔</p><div class="fin">';
    for(var j=0;j<count;j++)h+='<div class="tp" style="--c:'+COL[j]+'"><div class="tnm">'+K.esc(names[j])+'</div><div class="th">'+heartsOf(hp[j])+'</div></div>';
    h+='</div><button class="next" id="rm">🔁 ماتش تاني</button><button class="ghost" id="ch" style="margin-top:10px">غيّروا الفرق</button><button class="ghost" id="hm">الرئيسية</button></div>';
    var n=K.el(h);
    n.querySelector('#rm').onclick=play;
    n.querySelector('#ch').onclick=setup;
    n.querySelector('#hm').onclick=leave;
    K.show(n);
  }
}
window.battle=function(){K=window.KK;setup()};
})();
