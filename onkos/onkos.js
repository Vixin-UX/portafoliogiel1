(function(){
var lb=document.getElementById('lb'),li=lb.querySelector('img');
document.addEventListener('click',function(e){var t=e.target;if(t.matches&&t.matches('img[data-z]')&&!t.closest('.trk.g')){li.src=t.src;li.alt=t.alt;lb.classList.add('on')}else if(lb.classList.contains('on'))lb.classList.remove('on')});
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
var trk=document.getElementById('trk');
function step(d){trk.scrollBy({left:d*trk.clientWidth*.7,behavior:'smooth'})}
document.getElementById('pv').onclick=function(){step(-1)};document.getElementById('nx').onclick=function(){step(1)};
var down=false,sx=0,sl=0,moved=false;
trk.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')return;down=true;moved=false;sx=e.clientX;sl=trk.scrollLeft});
addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;trk.classList.add('g')}trk.scrollLeft=sl-dx});
addEventListener('pointerup',function(){if(down){down=false;setTimeout(function(){trk.classList.remove('g')},0)}});
trk.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
})();
