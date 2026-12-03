/* الرجوع بالسحب من حافة الشاشة: نفس زرار "الرئيسية/رجوع" في كل شاشة */
(function(){
var sx=0,sy=0,st=0,ok=false,W=30;
document.addEventListener('touchstart',function(e){
  if(e.touches.length!==1){ok=false;return}
  var t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();
  ok=(sx<=W||sx>=window.innerWidth-W);
},{passive:true});
document.addEventListener('touchcancel',function(){ok=false},{passive:true});
document.addEventListener('touchend',function(e){
  if(!ok)return;ok=false;
  var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(Date.now()-st>800)return;
  if(Math.abs(dx)<80||Math.abs(dy)>Math.abs(dx)*0.5)return;
  if(sx<=W&&dx<0)return;
  if(sx>=window.innerWidth-W&&dx>0)return;
  var a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))return;
  var b=document.getElementById('bk');if(b)b.click();
},{passive:true});
})();
