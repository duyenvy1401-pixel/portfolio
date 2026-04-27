// Loader
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('out'),2000));

// Cursor
const cur=document.getElementById('cur'),curR=document.getElementById('curR');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;curR.style.left=rx+'px';curR.style.top=ry+'px';requestAnimationFrame(loop)})();

// Nav shrink
window.addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('s',scrollY>60));

// Scroll reveal
const rvEls=document.querySelectorAll('.rv');
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v')}),{threshold:.08}).observe&&rvEls.forEach(el=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v')}),{threshold:.08}).observe(el));

// Counters
document.querySelectorAll('.cnum[data-t]').forEach(el=>{
  new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;
    const t=+el.dataset.t,d=2000,s=performance.now();
    (function tick(n){const p=Math.min((n-s)/d,1),ease=1-Math.pow(1-p,3);el.textContent=Math.floor(ease*t).toLocaleString();if(p<1)requestAnimationFrame(tick);else el.textContent=t.toLocaleString()})( performance.now());
    el.removeAttribute('data-t');
  },{threshold:.5}).observe(el);
});

// Skill bars
document.querySelectorAll('.sk-bar').forEach(b=>{
  b.style.animationPlayState='paused';
  new IntersectionObserver(([e])=>{if(e.isIntersecting)b.style.animationPlayState='running'},{threshold:.3}).observe(b);
});