/* لعبة الأرقام */
(function(){
var K={},LIVES=3,P=10,TIME=20;
var token=0;
function bestGet(){try{return +JSON.parse(localStorage.getItem('kk_nbest'))||0}catch(e){return 0}}
function bestSet(v){try{localStorage.setItem('kk_nbest',JSON.stringify(v))}catch(e){}}
function hearts(n){var s='';for(var i=0;i<LIVES;i++)s+=i<n?'❤️':'🖤';return s}
function leave(){token++;document.body.classList.remove('wide');K.home()}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
/* مستوى 1: جمع | 2: طرح | 3: ضرب */
var SYM={add:'+',sub:'\u2212',mul:'\u00d7'};
var TXT={add:'مجموعهم',sub:'الفرق بينهم',mul:'حاصل ضربهم'};
var CFG={add:[[1,9,6],[1,9,6],[5,20,9],[5,20,9]],sub:[[1,10,6],[1,12,9],[5,20,9],[5,25,9]],mul:[[2,7,6],[2,10,9],[2,10,9],[2,12,9]]};
function calc(op,x,y){return op==='add'?x+y:op==='sub'?Math.abs(x-y):x*y}
function make(op,k){
  var c=CFG[op][k],a=rnd(c[0],c[1]),b=rnd(c[0],c[1]),g=0;
  while((b===a||(op==='sub'&&a===b))&&g++<50)b=rnd(c[0],c[1]);
  var set={};set[a]=1;set[b]=1;var t=0;
  while(Object.keys(set).length<c[2]&&t++<300){set[rnd(c[0],c[1])]=1}
  return {op:op,t:calc(op,a,b),a:a,b:b,nums:K.shuffle(Object.keys(set).map(Number))};
}
function start(){
  K=window.KK;token++;var tk=token;document.body.classList.add('wide');
  var run=[];['add','sub','mul'].forEach(function(op){for(var i=0;i<4;i++)run.push(make(op,i))});
  var st={i:0,hearts:LIVES,score:0};
  function ask(){
    window.scrollTo(0,0);
    if(st.i>=run.length)return win();
    var q=run[st.i],sel=[];
    window.__num={a:q.a,b:q.b,t:q.t,op:q.op};
    var dots='';for(var k=0;k<run.length;k++)dots+='<div class="dot '+(k<st.i?'done':k===st.i?'now':'')+'">'+(k<st.i?'✓':'')+'</div>';
    var n=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="hud"><span>'+hearts(st.hearts)+'</span><span id="tm" class="tm">\u23f1\ufe0f '+TIME+'</span><span>⭐ '+st.score+'</span></div><div class="path">'+dots+'</div><div class="card"><div class="q oq" dir="ltr"><span id="s1" class="slot">_</span> '+SYM[q.op]+' <span id="s2" class="slot">_</span> = '+q.t+'<br><span style="font-size:.5em;font-weight:600;opacity:.8">اختار رقمين '+TXT[q.op]+' '+q.t+'</span></div></div><div class="og ng"></div><div id="fb"></div></div>');
    n.querySelector('#bk').onclick=leave;
    var box=n.querySelector('.og'),btns=[];
    function paint(){
      var vs=sel.map(function(x){return x.v});if(q.op==='sub'&&vs.length>1&&vs[0]<vs[1])vs.reverse();
      n.querySelector('#s1').textContent=vs.length>0?vs[0]:'_';
      n.querySelector('#s2').textContent=vs.length>1?vs[1]:'_';
      btns.forEach(function(b){b.classList.toggle('pick',sel.some(function(s){return s.b===b}))});
    }
    var iv=null,left=TIME;
    function finish(right,timedOut){
      box.dataset.done=1;clearInterval(iv);
      if(right){st.score+=P;sel.forEach(function(s){s.b.classList.add('ok')})}
      else{sel.forEach(function(s){s.b.classList.add('bad','shake')});st.hearts--;
        btns.forEach(function(x){var xv=+x.textContent;if(xv===q.a||xv===q.b)x.classList.add('ok')})}
      st.i++;
      n.querySelector('.hud').innerHTML='<span>'+hearts(st.hearts)+'</span><span id="tm" class="tm">\u23f1\ufe0f '+left+'</span><span>\u2b50 '+st.score+'</span>';
      var dead=st.hearts<=0,last=st.i>=run.length;
      n.querySelector('#fb').innerHTML='<div class="ref bref">'+(right?'برافو! 🎉':(timedOut?'الوقت خلص ⏰':'غلط 💔')+' &nbsp;|&nbsp; الصح: '+(q.op==='sub'?Math.max(q.a,q.b)+' '+SYM.sub+' '+Math.min(q.a,q.b):q.a+' '+SYM[q.op]+' '+q.b)+' = '+q.t)+'</div><button class="next">'+(dead?'كمّل':last?'خلصنا 🏁':'اللي بعده ←')+'</button>';
      n.querySelector('.next').onclick=function(){dead?over():ask()};
    }
    q.nums.forEach(function(v){var b=K.el('<button class="opt oc">'+v+'</button>');btns.push(b);
      b.onclick=function(){
        if(box.dataset.done)return;
        var ix=-1;sel.forEach(function(s,j){if(s.b===b)ix=j});
        if(ix>=0){sel.splice(ix,1);return paint()}
        sel.push({v:v,b:b});paint();
        if(sel.length<2)return;
        box.dataset.done=1;clearInterval(iv);
        var right=calc(q.op,sel[0].v,sel[1].v)===q.t;
        finish(right,false);
      };box.appendChild(b)});
    K.show(n);
    var tm=n.querySelector('#tm');
    iv=setInterval(function(){
      if(tk!==token||!document.body.contains(n)){clearInterval(iv);return}
      left--;tm.textContent='\u23f1\ufe0f '+left;tm.classList.toggle('low',left<=5);
      if(left<=0){clearInterval(iv);if(!box.dataset.done)finish(false,true)}
    },1000);
  }
  function over(){
    var isNew=st.score>bestGet();if(isNew)bestSet(st.score);
    var g=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">💔</div><h1>خلصت القلوب!</h1><p class="sub">وصلت لسؤال '+st.i+' من '+run.length+'<br>نقطك: <b>'+st.score+'</b> ⭐'+(isNew?'<br>🏆 رقم قياسي جديد!':'<br>أحسن نتيجة: '+bestGet())+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);setTimeout(function(){if(tk===token&&document.getElementById('hm'))leave()},7000);
  }
  function win(){
    var bonus=st.hearts*P,total=st.score+bonus,isNew=total>bestGet();if(isNew)bestSet(total);
    var g=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">🔢🎉</div><h1>برافو عليك!</h1><div class="card center" style="line-height:2"><div>إجابات صح: '+st.score+'</div><div>قلوب باقية '+hearts(st.hearts)+': +'+bonus+'</div><div style="font-size:26px;font-weight:800">المجموع: '+total+' ⭐</div></div><p class="sub">'+(isNew?'🏆 رقم قياسي جديد!':'أحسن نتيجة: '+bestGet())+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);
  }
  ask();
}
window.numgame=start;
})();
