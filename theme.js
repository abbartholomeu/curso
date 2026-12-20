(function(){
  var saved=null; try{saved=localStorage.getItem('mm-theme')}catch(e){}
  var theme=saved||(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
  document.documentElement.setAttribute('data-theme',theme);
  function label(b){var light=document.documentElement.getAttribute('data-theme')==='light';b.innerHTML=light?'🌙 <span>Escuro</span>':'☀️ <span>Claro</span>';b.setAttribute('aria-label',light?'Ativar modo escuro':'Ativar modo claro');b.setAttribute('aria-pressed',light?'true':'false')}
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('button');b.type='button';b.className='theme-toggle';label(b);
    b.addEventListener('click',function(){var next=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',next);try{localStorage.setItem('mm-theme',next)}catch(e){}label(b)});
    document.body.appendChild(b);
  });
})();
