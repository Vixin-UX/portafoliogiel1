/* Sección "Proceso": muestra automáticamente las imágenes/videos que guardes en la carpeta indicada.
   Nómbralos 1.jpg, 2.jpg, 3.jpg... (también sirven .png, .webp, .jpeg y .mp4). */
(function(){
var EXT=['jpg','png','webp','jpeg','mp4'];
var dir=(location.pathname.split('/').slice(-2,-1)[0]||'');
var dev=location.protocol==='file:'||/^(localhost|127\.0\.0\.1)/.test(location.hostname);
function probe(base,k,done){
  if(k>=EXT.length)return done(null);
  var e=EXT[k],next=function(){probe(base,k+1,done)};
  if(e==='mp4'){var v=document.createElement('video');v.preload='metadata';v.muted=true;v.playsInline=true;v.controls=true;v.onloadedmetadata=function(){done(v)};v.onerror=next;v.src=base+'.mp4'}
  else{var im=new Image();im.onload=function(){done(im)};im.onerror=next;im.src=base+'.'+e}
}
var lb;
function zoom(src,alt){
  if(!lb){lb=document.createElement('div');lb.className='pz-lb';lb.innerHTML='<button type="button" aria-label="Cerrar">✕</button><img alt="">';document.body.appendChild(lb);
    lb.addEventListener('click',function(){lb.classList.remove('on')});addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
  var i=lb.querySelector('img');i.src=src;i.alt=alt||'';lb.classList.add('on')
}
document.querySelectorAll('.pz-grid').forEach(function(g){
  var path=g.dataset.path,max=parseInt(g.dataset.max||'8',10),name=g.dataset.name||'este proyecto',found=0;
  (function step(i){
    if(i>max)return end();
    probe(path+i,0,function(el){
      if(!el)return end();
      found++;
      var f=document.createElement('figure');f.className='pz-item';
      var n=document.createElement('span');n.className='pz-n';n.textContent='Paso '+i;
      f.appendChild(n);
      if(el.tagName==='IMG'){el.alt='Proceso de '+name+' · paso '+i;el.loading='lazy';el.setAttribute('data-c','ampliar');el.addEventListener('click',function(){zoom(el.src,el.alt)})}
      f.appendChild(el);g.appendChild(f);step(i+1)
    })
  })(1);
  function end(){
    if(found)return;
    var d=document.createElement('div');d.className='pz-empty';
    d.innerHTML='Próximamente: el proceso de <b>'+name+'</b>.'+(dev?'<small>Para agregarlo, guarda tus imágenes o videos como <code>1.jpg</code>, <code>2.jpg</code>, <code>3.mp4</code>… en la carpeta <code>'+(dir?dir+'/':'')+path+'</code></small>':'');
    g.appendChild(d)
  }
});
})();
