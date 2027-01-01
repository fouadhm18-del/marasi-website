(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.rail'),function(t,order){
var n=t.children.length;if(n<2)return;
var step=+t.getAttribute('data-ms')||4500,i=0,hold=false,seen=false,timer,deb,first=t.children[0],own=[].slice.call(t.children);
var ltr=getComputedStyle(t).direction==='ltr';function off(e){return ltr?e.offsetLeft-first.offsetLeft:(first.offsetLeft+first.offsetWidth)-(e.offsetLeft+e.offsetWidth)}
function clone(before){var f=document.createDocumentFragment();own.forEach(function(e){var c=e.cloneNode(true);c.setAttribute('aria-hidden','true');
[].forEach.call(c.matches('a')?[c]:c.querySelectorAll('a'),function(a){a.tabIndex=-1});f.appendChild(c)});t.insertBefore(f,before||null)}
clone(first);first=t.children[0];
do{clone()}while(t.children.length<n*9&&t.scrollWidth-t.clientWidth<off(t.children[2*n])+4);
function go(k,smooth){t.scrollTo({left:(ltr?1:-1)*off(t.children[k]),behavior:smooth?'smooth':'instant'})}
i=n;go(n,false);
function plan(ms){clearTimeout(timer);if(calm||hold||!seen||document.hidden)return;timer=setTimeout(function(){go(i+1,true)},ms||step)}
t.addEventListener('scroll',function(){clearTimeout(timer);clearTimeout(deb);deb=setTimeout(function(){
var x=Math.abs(t.scrollLeft),best=1e9;for(var k=0;k<=2*n;k++){var d=Math.abs(off(t.children[k])-x);if(d<best){best=d;i=k}}
if(i>=2*n){i-=n;go(i,false)}else if(i<n){i+=n;go(i,false)}plan()},150)},{passive:true});
if(t.classList.contains('acts')){t.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hold=true;plan()}});t.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hold=false;plan(1500)}})}
t.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){hold=true;plan()}});t.addEventListener('focusout',function(){hold=false;plan()});
t.addEventListener('touchstart',function(){hold=true;plan()},{passive:true});
['touchend','touchcancel'].forEach(function(e){t.addEventListener(e,function(){hold=false;plan(step)},{passive:true})});
document.addEventListener('visibilitychange',function(){plan()});
addEventListener('resize',function(){go(i,false)});
new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;
if(seen)[].forEach.call(t.querySelectorAll('img'),function(m){m.loading='eager'});plan(t.closest('.stage')?step:1600+order%3*500)},{threshold:.25}).observe(t);
});
if(!calm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var b=e.target,end=b.textContent,n=+end.replace(/[^0-9]/g,''),pre=end.charAt(0)==='+'?'+':'',t0;
requestAnimationFrame(function f(t){t0=t0||t;var x=Math.min(1,(t-t0)/1300);b.textContent=x<1?pre+Math.round(n*(1-Math.pow(1-x,3))).toLocaleString('en-US'):end;if(x<1)requestAnimationFrame(f)})})},{threshold:.6});
[].forEach.call(document.querySelectorAll('.num bdi'),function(b){io.observe(b)})}
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!calm){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause()})},{threshold:.35});
[].forEach.call(document.querySelectorAll('video'),function(v){v.muted=true;vo.observe(v)});
})();
