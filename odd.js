/* مين الدخيل؟ */
(function(){
var K={},LIVES=3,PER=4,P=10;
var token=0;
function bestGet(){try{return +JSON.parse(localStorage.getItem('kk_obest'))||0}catch(e){return 0}}
function bestSet(v){try{localStorage.setItem('kk_obest',JSON.stringify(v))}catch(e){}}
function hearts(n){var s='';for(var i=0;i<LIVES;i++)s+=i<n?'❤️':'🖤';return s}
function leave(){token++;document.body.classList.remove('wide');K.home()}
function pickRun(){
  var out=[];
  [1,2,3].forEach(function(d){
    var pool=K.shuffle(window.ODD.filter(function(q){return q.d===d}));
    out=out.concat(pool.slice(0,PER));
  });
  return out;
}
function start(){
  K=window.KK;token++;var tk=token;document.body.classList.add('wide');
  var run=pickRun(),st={i:0,hearts:LIVES,score:0};
  function ask(){
    window.scrollTo(0,0);
    if(st.i>=run.length)return win();
    var q=run[st.i],cards=K.shuffle(q.g.concat([q.x]));
    window.__odd={x:q.x};
    var dots='';for(var k=0;k<run.length;k++)dots+='<div class="dot '+(k<st.i?'done':k===st.i?'now':'')+'">'+(k<st.i?'✓':'')+'</div>';
    var n=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="hud"><span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span></div><div class="path">'+dots+'</div><div class="card"><div class="q oq">مين الدخيل؟ 🕵️<br><span style="font-size:.6em;font-weight:600;opacity:.8">تلاتة منهم ليهم علاقة ببعض وواحد لأ</span></div></div><div class="og"></div><div id="fb"></div></div>');
    n.querySelector('#bk').onclick=leave;
    var box=n.querySelector('.og'),btns=[];
    cards.forEach(function(c){var b=K.el('<button class="opt oc">'+K.esc(c)+'</button>');btns.push(b);
      b.onclick=function(){
        if(box.dataset.done)return;box.dataset.done=1;
        var right=c===q.x;
        btns.forEach(function(x){if(x.textContent===q.x)x.classList.add('ok')});
        if(right)st.score+=P;else{b.classList.add('bad','shake');st.hearts--}
        st.i++;
        n.querySelector('.hud').innerHTML='<span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span>';
        var dead=st.hearts<=0,last=st.i>=run.length;
        n.querySelector('#fb').innerHTML='<div class="ref bref">'+(right?'برافو! 🎉':'غلط 💔')+' &nbsp;|&nbsp; الدخيل: '+K.esc(q.x)+' ('+K.esc(q.w)+')</div><button class="next">'+(dead?'كمّل':last?'افتح الكنز 💎':'السؤال اللي بعده ←')+'</button>';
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
    var g=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">💎👑</div><h1>فتحت الكنز!</h1><div class="card center" style="line-height:2"><div>إجابات صح: '+st.score+'</div><div>قلوب باقية '+hearts(st.hearts)+': +'+bonus+'</div><div style="font-size:26px;font-weight:800">المجموع: '+total+' ⭐</div></div><p class="sub">'+(isNew?'🏆 رقم قياسي جديد!':'أحسن نتيجة: '+bestGet())+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);
  }
  ask();
}
window.oddgame=start;
})();
