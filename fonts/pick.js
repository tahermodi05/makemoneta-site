/* font tester: only shows when the address has ?f= */
(function(){var m=/[?&]f=([0-6])/.exec(location.search);if(!m)return;var n=+m[1],N=["Final", "Shop sign", "Big poster", "Good book", "Made in India", "Account book", "Newspaper"];if(n)document.write('<link rel="stylesheet" href="fonts/f'+n+'.css?v=1">');
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('a[href^="story-"],a[href^="client-"]').forEach(function(a){var p=a.getAttribute('href').split('#');a.href=p[0]+'?f='+n+(p[1]?'#'+p[1]:'')});
var b=document.createElement('div');b.className='fpick';b.innerHTML='<span>Font: <b>'+N[n]+'</b></span>'+N.map(function(t,i){return'<a href="?f='+i+'" aria-label="'+t+'"'+(i===n?' aria-current="true"':'')+'>'+i+'</a>'}).join('');document.body.appendChild(b);
b.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;try{sessionStorage.setItem('fy',scrollY/document.body.scrollHeight)}catch(x){}});
addEventListener('load',function(){setTimeout(function(){try{var y=sessionStorage.getItem('fy');if(y){scrollTo(0,y*document.body.scrollHeight);sessionStorage.removeItem('fy')}}catch(x){}},900)})})})();
