(function(){
 function search(){
  var d=document.getElementById('search');if(!d||d.querySelector('form'))return;
  var base=(document.querySelector('link[href$="responsive.css"]')||{}).getAttribute?document.querySelector('link[href$="responsive.css"]').getAttribute('href').replace('documents/responsive.css',''):'';
  d.innerHTML='<form action="'+base+'arama.html" method="get" style="margin:8px 4px"><input name="q" type="search" placeholder="Tarif ara…" aria-label="Tarif ara" style="width:62%;padding:6px"> <button style="padding:6px 8px">Ara</button></form>';
  d.style.display='block';
 }
 function init(){search();
  var s=document.getElementById('sidebar'),m=document.getElementById('smenu');
  if(!s||!m||s.querySelector('.m-toggle'))return;
  var b=document.createElement('button');b.type='button';b.className='m-toggle';b.textContent='☰ Bu bölümün menüsü';
  s.classList.add('m-closed');
  b.onclick=function(){s.classList.toggle('m-closed')};
  s.insertBefore(b,s.firstChild);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
