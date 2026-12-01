/* Datos de los proyectos con página de detalle: edita aquí títulos, textos e imágenes */
var PROYECTOS=[
 {
  "t": "Gato bardo",
  "c": "ilus",
  "cn": "Ilustración",
  "img": "gato.jpg",
  "ex": 0,
  "d": "Personaje digital: un gato guitarrista de mirada tranquila, trabajado con paleta cálida y contraste fuerte.",
  "tools": "Photoshop",
  "href": "proyecto.html#proyecto-1"
 },
 {
  "t": "Chica con gesto",
  "c": "ilus",
  "cn": "Ilustración",
  "img": "sk2.jpg",
  "bg": "#ddd",
  "ct": 1,
  "ex": 0,
  "d": "Personaje trabajado desde el boceto hasta la línea limpia, buscando expresión y movimiento.",
  "tools": "Photoshop",
  "pr": [
   "sk1.jpg",
   "sk2.jpg"
  ],
  "pl": "Del boceto a la línea",
  "href": "proyecto.html#proyecto-2"
 }
];
(function(){
function im(n){return(window.IMGS&&IMGS[n])||'assets/img/'+n}
var el=document.getElementById('det');
function show(){var n=parseInt((location.hash||'#proyecto-1').replace('#proyecto-',''),10);if(!(n>=1&&n<=PROYECTOS.length))n=1;var p=PROYECTOS[n-1],pv=n>1?n-1:PROYECTOS.length,nx=n<PROYECTOS.length?n+1:1;
document.title=p.t+' · Giel';
var proc=p.pr?'<h3>Boceto y proceso creativo</h3><div class="rev" data-c="arrastra"><img src="'+im(p.pr[0])+'" alt="Boceto"><img class="top" src="'+im(p.pr[1])+'" alt="Resultado"><div class="bar"></div></div><p class="lbl">'+p.pl+'</p>':'<h3>Boceto y proceso creativo</h3><p>Aquí puedes añadir tu boceto y las etapas del proyecto.</p>';
el.innerHTML='<div><div class="art'+(p.ct?' c':'')+'"'+(p.bg?' style="background:'+p.bg+'"':'')+'><img src="'+im(p.img)+'" alt="'+p.t+'">'+(p.ex?'<span class="ex">EJEMPLO</span>':'')+'</div></div><div><span class="tag">'+p.cn+'</span><h3 style="font-size:2.2rem;margin-top:.8rem">'+p.t+'</h3><p>'+p.d+'</p><div class="meta"><p><b>Tipo:</b> '+p.cn+'</p><p><b>Herramientas:</b> '+p.tools+'</p></div>'+proc+'</div>';
document.getElementById('pn').innerHTML='<a class="btn" href="#proyecto-'+pv+'" data-c="anterior">← Anterior</a><a class="btn" href="portafolio.html">Ver todos</a><a class="btn" href="#proyecto-'+nx+'" data-c="siguiente">Siguiente →</a>';
if(window.initRev)initRev(el);scrollTo(0,0)}
addEventListener('hashchange',show);show();
})();
