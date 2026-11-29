/* ذاكرة الألوان */
(function(){
var K={},HEARTS=window.MEM_HEARTS||5,START=3,MAXC=10,LEVELS=MAXC-START+1;
var SP=/[?&]fast=1/.test(location.search)?0.12:1;
var COLS=[
 {c:'#ff5a5f',f:262,s:'🔴'},{c:'#3d8bff',f:294,s:'🔵'},{c:'#3ecf6e',f:330,s:'🟢'},{c:'#ffd23f',f:392,s:'🟡'},{c:'#a66bff',f:440,s:'🟣'},
 {c:'#ff914d',f:523,s:'🟠'},{c:'#ff7ac8',f:587,s:'💗'},{c:'#1fc8c8',f:659,s:'💠'},{c:'#b5815a',f:784,s:'🟤'},{c:'#e8eef7',f:880,s:'⚪'}];
var GRID={3:3,4:2,5:3,6:3,7:4,8:4,9:3,10:5};
var ac=null,token=0;
function bestGet(){try{return +JSON.parse(localStorage.getItem('kk_mbest'))||0}catch(e){return 0}}
function bestSet(v){try{localStorage.setItem('kk_mbest',JSON.stringify(v))}catch(e){}}
function audio(){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}return ac}
function tone(f,dur,type,vol){var a=audio();if(!a)return;try{var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.35,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+0.05)}catch(e){}}
function hearts(n){var s='';for(var i=0;i<HEARTS;i++)s+=i<n?'❤️':'🖤';return s}
function leave(){token++;document.body.classList.remove('wide');K.home()}
function wait(ms,tk,fn){setTimeout(function(){if(tk===token)fn()},ms*SP)}
function start(){
  K=window.KK;token++;document.body.classList.add('wide');
  var st={level:1,hearts:HEARTS,seq:[]};
  var tk=token;
  var n=K.el('<div class="mem"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="hud"><span id="mh"></span><span id="ml"></span></div><div class="mstat" id="ms"></div><div class="mpad" id="mp"></div><div id="mx"></div></div>');
  n.querySelector('#bk').onclick=leave;
  K.show(n);
  var pad=n.querySelector('#mp'),ms=n.querySelector('#ms'),mx=n.querySelector('#mx'),btns=[];
  function hud(){n.querySelector('#mh').textContent=hearts(st.hearts);n.querySelector('#ml').textContent='مستوى '+st.level+' من '+LEVELS}
  function flash(i,ms_){var b=btns[i];if(!b)return;b.classList.add('lit');tone(COLS[i].f,(ms_||450)*SP/1000+0.1,'sine',0.4);setTimeout(function(){b.classList.remove('lit')},(ms_||450)*SP)}
  function build(){
    var nc=START+st.level-1;pad.innerHTML='';btns=[];pad.dataset.n=nc;pad.style.setProperty('--cols',GRID[nc]);
    for(var i=0;i<nc;i++){(function(i){var b=K.el('<button class="mb" data-i="'+i+'" style="background:'+COLS[i].c+'"><span>'+COLS[i].s+'</span></button>');b.onclick=function(){tap(i)};btns.push(b);pad.appendChild(b)})(i)}
  }
  function newSeq(){var nc=START+st.level-1,len=st.level+2,s=[];for(var i=0;i<len;i++)s.push(Math.floor(Math.random()*nc));st.seq=s;window.__mem={level:st.level,seq:s}}
  var pos=0,mode='idle';
  function play(){
    mode='show';pos=0;pad.dataset.state='show';ms.textContent='👀 اتفرج كويس';mx.innerHTML='';
    var i=0;
    (function step(){
      if(tk!==token)return;
      if(i>=st.seq.length){wait(300,tk,function(){mode='input';pad.dataset.state='input';ms.textContent='👆 دورك!';pos=0});return}
      var k=st.seq[i++];flash(k,450);wait(700,tk,step);
    })();
  }
  function tap(i){
    if(mode!=='input')return;
    audio();
    if(i===st.seq[pos]){
      flash(i,260);pos++;
      if(pos>=st.seq.length){mode='idle';pad.dataset.state='idle';cleared()}
    }else{
      mode='idle';pad.dataset.state='idle';btns[i].classList.add('shake');tone(110,0.45,'square',0.25);
      st.hearts--;hud();
      if(st.hearts<=0){wait(900,tk,gameOver);ms.textContent='💔 غلط';return}
      ms.textContent='💔 غلط! هنعيد المستوى';wait(1500,tk,play);
    }
  }
  function cleared(){
    var done=st.level;if(done>bestGet())bestSet(done);
    if(st.level>=LEVELS){ms.textContent='🎉 برافو!';wait(600,tk,win);return}
    ms.textContent='👏 برافو!';
    [0,1,2].forEach(function(k){wait(100+k*120,tk,function(){tone(COLS[k+3].f,0.2,'triangle',0.3)})});
    mx.innerHTML='<button class="next" id="nx">المستوى اللي بعده ←</button>';
    mx.querySelector('#nx').onclick=function(){st.level++;hud();newSeq();build();play()};
  }
  function gameOver(){
    var best=bestGet();
    var h='<div class="mem"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">💔</div><h1>خلصت القلوب!</h1><p class="sub">وصلت لمستوى '+st.level+' من '+LEVELS+'<br>أحسن مستوى: '+Math.max(best,0)+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>';
    var g=K.el(h);g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    var t=tk;K.show(g);setTimeout(function(){if(t===token&&document.getElementById('hm'))leave()},7000);
  }
  function win(){
    bestSet(LEVELS);
    [0,2,4,6,8,9].forEach(function(k,j){wait(j*160,tk,function(){tone(COLS[k].f,0.35,'triangle',0.3)})});
    var g=K.el('<div class="mem"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">💎👑</div><h1>فتحت الكنز!</h1><p class="sub">خلصت كل المستويات وفضلت معاك '+hearts(st.hearts)+'<br>أحسن مستوى: '+LEVELS+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);
  }
  hud();newSeq();build();pad.dataset.state='idle';
  ms.textContent='جاهز؟';
  mx.innerHTML='<button class="next" id="go">ابدأ ▶</button>';
  mx.querySelector('#go').onclick=function(){audio();play()};
}
window.memory=start;
})();
