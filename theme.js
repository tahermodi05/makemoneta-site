/* dark by default; the visitor can switch, and the choice is remembered on their device */
(function(){var d=document.documentElement,k='moneta-theme',t;try{t=localStorage.getItem(k)}catch(e){}
function set(v){d.dataset.theme=v;var m=document.querySelector('meta[name=theme-color]');if(m)m.content=v==='dark'?'#101118':'#879AF8'}
set(t==='light'?'light':'dark');
document.addEventListener('DOMContentLoaded',function(){var a=document.querySelector('.nav>.btn');if(!a)return;var b=document.createElement('button');b.type='button';b.className='th';
b.innerHTML='<svg class="su" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg><svg class="mo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>';
function lab(){b.setAttribute('aria-label',d.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode')}lab();
b.addEventListener('click',function(){set(d.dataset.theme==='dark'?'light':'dark');lab();try{localStorage.setItem(k,d.dataset.theme)}catch(e){}document.dispatchEvent(new Event('theme'))});a.before(b)})})();
