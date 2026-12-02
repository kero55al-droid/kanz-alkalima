/* لعبة الأرقام */
(function(){
var K={},LIVES=3,P=10;
var token=0;
function bestGet(){try{return +JSON.parse(localStorage.getItem('kk_nbest'))||0}catch(e){return 0}}
function bestSet(v){try{localStorage.setItem('kk_nbest',JSON.stringify(v))}catch(e){}}
function hearts(n){var s='';for(var i=0;i<LIVES;i++)s+=i<n?'❤️':'🖤';return s}
function leave(){token++;document.body.classList.remove('wide');K.home()}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
/* مستوى 1: لحد 10 | 2: لحد 20 | 3: لحد 50 */
var LV={1:{lo:1,hi:9,n:6},2:{lo:2,hi:15,n:9},3:{lo:5,hi:35,n:9}};
function make(d){
  var c=LV[d],a=rnd(c.lo,c.hi),b=rnd(c.lo,c.hi);
  while(b===a)b=rnd(c.lo,c.hi);
  var set={};set[a]=1;set[b]=1;var t=0;
  while(Object.keys(set).length<c.n&&t++<200){set[rnd(c.lo,c.hi)]=1}
  return {t:a+b,a:a,b:b,nums:K.shuffle(Object.keys(set).map(Number))};
}
function start(){
  K=window.KK;token++;var tk=token;document.body.classList.add('wide');
  var run=[];[1,2,3].forEach(function(d){for(var i=0;i<4;i++)run.push(make(d))});
  var st={i:0,hearts:LIVES,score:0};
  function ask(){
    window.scrollTo(0,0);
    if(st.i>=run.length)return win();
    var q=run[st.i],sel=[];
    window.__num={a:q.a,b:q.b,t:q.t};
    var dots='';for(var k=0;k<run.length;k++)dots+='<div class="dot '+(k<st.i?'done':k===st.i?'now':'')+'">'+(k<st.i?'✓':'')+'</div>';
    var n=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="hud"><span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span></div><div class="path">'+dots+'</div><div class="card"><div class="q oq" dir="ltr"><span id="s1" class="slot">_</span> + <span id="s2" class="slot">_</span> = '+q.t+'<br><span style="font-size:.5em;font-weight:600;opacity:.8">اختار رقمين مجموعهم '+q.t+'</span></div></div><div class="og ng"></div><div id="fb"></div></div>');
    n.querySelector('#bk').onclick=leave;
    var box=n.querySelector('.og'),btns=[];
    function paint(){
      n.querySelector('#s1').textContent=sel.length>0?sel[0].v:'_';
      n.querySelector('#s2').textContent=sel.length>1?sel[1].v:'_';
      btns.forEach(function(b){b.classList.toggle('pick',sel.some(function(s){return s.b===b}))});
    }
    q.nums.forEach(function(v){var b=K.el('<button class="opt oc">'+v+'</button>');btns.push(b);
      b.onclick=function(){
        if(box.dataset.done)return;
        var ix=-1;sel.forEach(function(s,j){if(s.b===b)ix=j});
        if(ix>=0){sel.splice(ix,1);return paint()}
        sel.push({v:v,b:b});paint();
        if(sel.length<2)return;
        box.dataset.done=1;
        var right=sel[0].v+sel[1].v===q.t;
        if(right){st.score+=P;sel.forEach(function(s){s.b.classList.add('ok')})}
        else{sel.forEach(function(s){s.b.classList.add('bad','shake')});st.hearts--;
          btns.forEach(function(x){var xv=+x.textContent;if(xv===q.a||xv===q.b)x.classList.add('ok')})}
        st.i++;
        n.querySelector('.hud').innerHTML='<span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span>';
        var dead=st.hearts<=0,last=st.i>=run.length;
        n.querySelector('#fb').innerHTML='<div class="ref bref">'+(right?'برافو! 🎉':'غلط 💔 &nbsp;|&nbsp; الصح: '+q.a+' + '+q.b+' = '+q.t)+'</div><button class="next">'+(dead?'كمّل':last?'خلصنا 🏁':'اللي بعده ←')+'</button>';
        n.querySelector('.next').onclick=function(){dead?over():ask()};
      };box.appendChild(b)});
    K.show(n);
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
