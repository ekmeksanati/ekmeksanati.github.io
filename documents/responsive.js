(function(){
 function init(){
  var s=document.getElementById('sidebar'),m=document.getElementById('smenu');
  if(!s||!m||s.querySelector('.m-toggle'))return;
  var b=document.createElement('button');b.type='button';b.className='m-toggle';b.textContent='☰ Bu bölümün menüsü';
  s.classList.add('m-closed');
  b.onclick=function(){s.classList.toggle('m-closed')};
  s.insertBefore(b,s.firstChild);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
