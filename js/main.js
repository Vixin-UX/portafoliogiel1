(function(){
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var cur=document.getElementById('cur'),dot=document.getElementById('dot'),mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
if(fine)document.body.classList.add('fine');
var pl=document.getElementById('pl'),stage=document.getElementById('stage'),lays=document.querySelectorAll('#stage [data-d]');
function loop(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;
cur.style.transform='translate('+cx+'px,'+cy+'px)';dot.style.transform='translate('+mx+'px,'+my+'px)';
if(pl&&stage){var r=stage.getBoundingClientRect(),sc=r.width/961.77,ox=r.left+r.width/2,oy=r.top+r.height*.56,dx=mx-ox,dy=my-oy,a=Math.atan2(dy,dx),d=Math.min(4.5,Math.hypot(dx,dy)/(85*sc));
pl.style.transform='translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px)';}
if(!reduce)lays.forEach(function(l){var k=+l.dataset.d;l.style.transform='translate('+(mx-innerWidth/2)*k+'px,'+(my-innerHeight/2)*k+'px)'});
requestAnimationFrame(loop)}
loop();
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY});
document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('[data-c],a,button'),lt=e.target.closest&&e.target.closest('[data-l]');
cur.classList.toggle('lt',!!lt);dot.classList.toggle('lt',!!lt);
if(!t){cur.classList.remove('big','drag');cur.textContent='';return}
var c=t.dataset.c;cur.classList.add('big');cur.classList.toggle('drag',c==='arrastra');cur.textContent=c||''});
var cs=getComputedStyle(document.documentElement),cols=[];function pc(){var o=cs.getPropertyValue('--or').trim()||'#ff551a',i=cs.getPropertyValue('--in').trim()||'#2f196d';cols=[o,i,'#ffffff',o]}pc();
document.addEventListener('pointerdown',function(e){if(reduce)return;
for(var i=0;i<10;i++){var s=document.createElement('i'),z=7+Math.random()*12;s.className='burst';
s.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;width:'+z+'px;height:'+z+'px;background:'+cols[i%4]+';border:1px solid rgba(47,25,109,.35);'+(i%2?'border-radius:50%':'');
document.body.appendChild(s);var a=Math.random()*6.28,d=40+Math.random()*70;
s.animate([{transform:'translate(0,0) rotate(45deg)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d+30)+'px) rotate(300deg) scale(.2)',opacity:0}],{duration:700+Math.random()*300,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=function(){this.effect.target.remove()}}});
/* filtros */
var fb=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('.tilt');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cards.forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.t===b.dataset.f)})})});
/* tilt */
cards.forEach(function(c){
c.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||reduce)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.transform='rotateY('+(x-.5)*14+'deg) rotateX('+(.5-y)*14+'deg) scale(1.03)';c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
c.addEventListener('pointerleave',function(){c.style.transform=''})});
/* sliders */
window.initRev=function(root){(root||document).querySelectorAll('.rev').forEach(function(rev,k){
function mv(e){var r=rev.getBoundingClientRect();rev.style.setProperty('--x',Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))+'%')}
var busy=false;
rev.addEventListener('pointerdown',function(e){busy=true;rev.setPointerCapture(e.pointerId);mv(e);rev.onpointermove=mv});
rev.addEventListener('pointerup',function(){rev.onpointermove=null});
if(!reduce){var t=k*2,iv=setInterval(function(){t+=.04;if(busy){clearInterval(iv);return}rev.style.setProperty('--x',50+Math.sin(t)*32+'%')},30)}});};initRev();
/* copiar color */
document.querySelectorAll('.sw').forEach(function(b){b.addEventListener('click',function(){var s=b.querySelector('small'),o=s.textContent;try{navigator.clipboard.writeText(b.dataset.hex)}catch(e){}s.textContent='¡Copiado!';setTimeout(function(){s.textContent=o},1200)})});
/* imán */
var m=document.getElementById('mag');
if(m)m.parentNode.addEventListener('pointermove',function(e){if(!fine||reduce)return;var r=m.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);m.style.transform=Math.hypot(x,y)<220?'translate('+x*.3+'px,'+y*.3+'px)':''});
/* aparición */
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('on')});
var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return f.elements[n].value};
var body='Nombre: '+g('nombre')+'\nCorreo: '+g('correo')+'\nServicio: '+g('servicio')+'\n\n'+g('mensaje');
location.href='mailto:giaselvioleta22feb@gmail.com?subject='+encodeURIComponent('Consulta desde tu portafolio: '+g('servicio'))+'&body='+encodeURIComponent(body)});
})();