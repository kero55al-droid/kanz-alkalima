/* لعبة الأرقام: لاقي كل الأزواج */
(function(){
var K={},LIVES=3,P=10;
var token=0;
function bestGet(){try{return +JSON.parse(localStorage.getItem('kk_nbest'))||0}catch(e){return 0}}
function bestSet(v){try{localStorage.setItem('kk_nbest',JSON.stringify(v))}catch(e){}}
function hearts(n){var s='';for(var i=0;i<LIVES;i++)s+=i<n?'❤️':'🖤';return s}
function leave(){token++;document.body.classList.remove('wide');K.home()}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
var SYM={add:'+',sub:'\u2212',mul:'\u00d7'};
var TXT={add:'مجموعهم',sub:'الفرق بينهم',mul:'حاصل ضربهم'};
/* لكل جولة: [أقل ن, أكبر ن, عدد الأزواج, عدد الأرقام] */
var CFG={add:[[8,12,3,12],[12,18,3,12],[16,24,4,16]],sub:[[2,6,3,12],[4,9,3,12],[5,12,4,16]],mul:[[12,20,2,12],[24,40,3,12],[24,60,3,16]]};
function calc(op,x,y){return op==='add'?x+y:op==='sub'?Math.abs(x-y):x*y}
function count(op,t,nums){var c=0;for(var i=0;i<nums.length;i++)for(var j=i+1;j<nums.length;j++)if(calc(op,nums[i],nums[j])===t)c++;return c}
function tryMake(op,c){
  var N=rnd(c[0],c[1]),k=c[2],cand=[],used={},pairs=[],i,x;
  if(op==='add'){for(x=1;x<N-x;x++)cand.push([x,N-x])}
  else if(op==='sub'){for(x=1;x<=14;x++)cand.push([x+N,x])}
  else{for(x=2;x<=12;x++)if(N%x===0&&N/x<=12&&x<N/x)cand.push([x,N/x])}
  cand=K.shuffle(cand);
  for(i=0;i<cand.length&&pairs.length<k;i++){var p=cand[i];if(!used[p[0]]&&!used[p[1]]){used[p[0]]=1;used[p[1]]=1;pairs.push(p)}}
  if(pairs.length<Math.min(k,2))return null;
  var nums=[];pairs.forEach(function(p){nums.push(p[0],p[1])});
  var hi=op==='mul'?20:op==='sub'?N+14:N+12,lo=op==='mul'?2:1,g=0;
  while(nums.length<c[3]&&g++<400){
    var d=rnd(lo,hi);if(nums.indexOf(d)>=0)continue;
    var ok=true;for(i=0;i<nums.length;i++)if(calc(op,d,nums[i])===N){ok=false;break}
    if(ok)nums.push(d);
  }
  if(count(op,N,nums)!==pairs.length)return null;
  return {op:op,t:N,pairs:pairs,nums:K.shuffle(nums)};
}
function make(op,r){var q=null,g=0;while(!q&&g++<200)q=tryMake(op,CFG[op][r]);return q}
function start(){
  K=window.KK;token++;var tk=token;document.body.classList.add('wide');
  var run=[];['add','sub','mul'].forEach(function(op){for(var r=0;r<3;r++)run.push(make(op,r))});
  var st={i:0,hearts:LIVES,score:0};
  function ask(){
    window.scrollTo(0,0);
    if(st.i>=run.length)return win();
    var q=run[st.i],sel=[],found=0,Y=q.pairs.length;
    window.__num={t:q.t,op:q.op,pairs:q.pairs,total:Y};
    var dots='';for(var k=0;k<run.length;k++)dots+='<div class="dot '+(k<st.i?'done':k===st.i?'now':'')+'">'+(k<st.i?'✓':'')+'</div>';
    var n=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="hud"><span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span></div><div class="path">'+dots+'</div><div class="card"><div class="q oq" dir="ltr"><span id="s1" class="slot">_</span> '+SYM[q.op]+' <span id="s2" class="slot">_</span> = '+q.t+'<br><span style="font-size:.5em;font-weight:600;opacity:.8">لاقي كل الأزواج اللي '+TXT[q.op]+' '+q.t+'</span></div></div><div class="found" id="cnt">لقيت 0 من '+Y+'</div><div class="og ng"></div><div id="fb"></div></div>');
    n.querySelector('#bk').onclick=leave;
    var box=n.querySelector('.og'),btns=[];
    function paint(){
      var vs=sel.map(function(x){return x.v});if(q.op==='sub'&&vs.length>1&&vs[0]<vs[1])vs.reverse();
      n.querySelector('#s1').textContent=vs.length>0?vs[0]:'_';
      n.querySelector('#s2').textContent=vs.length>1?vs[1]:'_';
      btns.forEach(function(b){b.classList.toggle('pick',sel.some(function(s){return s.b===b}))});
    }
    function hud(){n.querySelector('.hud').innerHTML='<span>'+hearts(st.hearts)+'</span><span>⭐ '+st.score+'</span>'}
    q.nums.forEach(function(v){var b=K.el('<button class="opt oc">'+v+'</button>');btns.push(b);
      b.onclick=function(){
        if(box.dataset.done||b.classList.contains('fd'))return;
        var ix=-1;sel.forEach(function(s,j){if(s.b===b)ix=j});
        if(ix>=0){sel.splice(ix,1);return paint()}
        sel.push({v:v,b:b});paint();
        if(sel.length<2)return;
        var pair=sel.slice();
        if(calc(q.op,pair[0].v,pair[1].v)===q.t){
          pair.forEach(function(s){s.b.classList.remove('pick');s.b.classList.add('fd','f'+(found%5))});
          found++;st.score+=P;sel=[];hud();
          n.querySelector('#cnt').textContent='لقيت '+found+' من '+Y;
          setTimeout(function(){if(!box.dataset.done){n.querySelector('#s1').textContent='_';n.querySelector('#s2').textContent='_'}},500);
          if(found>=Y){
            box.dataset.done=1;st.i++;
            var last=st.i>=run.length;
            n.querySelector('#fb').innerHTML='<div class="ref bref">برافو! لقيت كل الأزواج 🎉</div><button class="next">'+(last?'خلصنا 🏁':'اللي بعده ←')+'</button>';
            n.querySelector('.next').onclick=ask;
          }
        }else{
          st.hearts--;hud();sel=[];
          pair.forEach(function(s){s.b.classList.add('bad','shake')});
          if(st.hearts<=0){
            box.dataset.done=1;st.i++;
            n.querySelector('#fb').innerHTML='<div class="ref bref">غلط 💔</div><button class="next">كمّل</button>';
            n.querySelector('.next').onclick=over;
          }else setTimeout(function(){pair.forEach(function(s){s.b.classList.remove('bad','shake')});if(tk===token)paint()},600);
        }
      };box.appendChild(b)});
    K.show(n);
  }
  function over(){
    var isNew=st.score>bestGet();if(isNew)bestSet(st.score);
    var g=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">💔</div><h1>خلصت القلوب!</h1><p class="sub">وصلت لمسألة '+st.i+' من '+run.length+'<br>نقطك: <b>'+st.score+'</b> ⭐'+(isNew?'<br>🏆 رقم قياسي جديد!':'<br>أحسن نتيجة: '+bestGet())+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);setTimeout(function(){if(tk===token&&document.getElementById('hm'))leave()},7000);
  }
  function win(){
    var bonus=st.hearts*P,total=st.score+bonus,isNew=total>bestGet();if(isNew)bestSet(total);
    var g=K.el('<div class="odd"><div class="top"><button class="back" id="bk">→ الرئيسية</button><div></div></div><div class="bigemoji">🔢🎉</div><h1>برافو عليك!</h1><div class="card center" style="line-height:2"><div>أزواج صح: '+st.score+'</div><div>قلوب باقية '+hearts(st.hearts)+': +'+bonus+'</div><div style="font-size:26px;font-weight:800">المجموع: '+total+' ⭐</div></div><p class="sub">'+(isNew?'🏆 رقم قياسي جديد!':'أحسن نتيجة: '+bestGet())+'</p><button class="next" id="again">العب تاني 🔁</button><button class="ghost" id="hm" style="margin-top:10px">الرئيسية</button></div>');
    g.querySelector('#bk').onclick=leave;g.querySelector('#hm').onclick=leave;g.querySelector('#again').onclick=start;
    K.show(g);
  }
  ask();
}
window.numgame=start;
})();
