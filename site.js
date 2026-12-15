(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* scroll-progress train */
var rail=document.createElement('div');rail.className='rail';rail.setAttribute('aria-hidden','true');
rail.innerHTML='<b></b><svg viewBox="0 0 64 20"><rect x="2" y="5" width="44" height="11" rx="3" fill="#101b33"/><rect x="6" y="7" width="7" height="5" fill="#f4b63f"/><rect x="16" y="7" width="7" height="5" fill="#f4b63f"/><rect x="26" y="7" width="7" height="5" fill="#f4b63f"/><rect x="46" y="3" width="15" height="13" rx="3" fill="#e8553d"/><rect x="52" y="6" width="6" height="5" fill="#fffbf2"/><circle cx="12" cy="17" r="2.6" fill="#101b33"/><circle cx="26" cy="17" r="2.6" fill="#101b33"/><circle cx="40" cy="17" r="2.6" fill="#101b33"/><circle cx="54" cy="17" r="2.6" fill="#101b33"/></svg>';
document.body.insertBefore(rail,document.body.firstChild);
var tick=false;function prog(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;rail.style.setProperty('--p',m>0?Math.min(1,h.scrollTop/m):0);tick=false}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});window.addEventListener('resize',prog);prog();
/* reveal on scroll */
var rv=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},4000);
/* boarding pass tilt */
var t=document.querySelector('[data-tilt]');
if(t&&!reduce&&window.matchMedia&&matchMedia('(hover:hover)').matches){var st=t.parentNode;st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*8)+'deg) translateZ(0)'});st.addEventListener('pointerleave',function(){t.style.transform=''})}
/* punch the ticket */
[].forEach.call(document.querySelectorAll('.card[data-punch]'),function(c){
 c.setAttribute('tabindex','0');c.setAttribute('role','button');c.setAttribute('aria-pressed','false');
 var p=document.createElement('span');p.className='punch';p.textContent='Tap to punch';c.insertBefore(p,c.firstChild);
 function go(){var on=c.classList.toggle('punched');c.setAttribute('aria-pressed',on?'true':'false');p.textContent=on?'Punched':'Tap to punch'}
 c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
})();
(function(){var n=document.getElementById('next-url');if(n){n.value=new URL('thanks.html',location.href).href}})();
