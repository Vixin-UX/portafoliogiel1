/* Lightbox y carrusel para las páginas de proyecto */
(function(){
var lb=document.getElementById('lb'),li=lb&&lb.querySelector('img');
document.addEventListener('click',function(e){if(!lb)return;var t=e.target;
if(t.matches&&t.matches('img[data-z]')&&!t.closest('.g')){li.src=t.src;li.alt=t.alt;lb.classList.add('on')}else if(lb.classList.contains('on'))lb.classList.remove('on')});
addEventListener('keydown',function(e){if(e.key==='Escape'&&lb)lb.classList.remove('on')});
})();
