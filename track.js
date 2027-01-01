/* Google Analytics + Meta pixel. Every tap that opens WhatsApp counts as a lead.
   Europe, UK, Switzerland, or an unknown country: asks first. Anywhere else: on, and can be turned off on the cookie page. */
(function(){
var PIXEL='1086177841165763',GA='G-FTKPVGSJYL',KEY='moneta-track',d=document,w=window,on=false,held=[],last=0;
if(!/(^|\.)makemoneta\.com$/.test(location.hostname))return;
var ASK=' AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH GI JE GG IM ';
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function add(u){var s=d.createElement('script');s.async=true;s.src=u;d.head.appendChild(s)}
function start(){if(on)return;on=true;
  w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA,{transport_type:'beacon'});add('https://www.googletagmanager.com/gtag/js?id='+GA);
  var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};w._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
  fbq('set','autoConfig',false,PIXEL);fbq('init',PIXEL);fbq('track','PageView');add('https://connect.facebook.net/en_US/fbevents.js');
  held.splice(0).forEach(send)}
function send(t){gtag('event','generate_lead',{method:'WhatsApp',button:t});fbq('track','Lead',{content_name:t,content_category:'WhatsApp'})}
function lead(t){var n=Date.now();if(n-last<800)return;last=n;if(on)send(t);else if(get()!=='no'&&held.length<5)held.push(t)}
function isWa(u){return /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(u||'')}
function tap(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&isWa(a.href)&&(e.type==='click'||e.button===1))lead((a.textContent||'').replace(/\s+/g,' ').trim().slice(0,60)||a.getAttribute('aria-label')||'WhatsApp')}
d.addEventListener('click',tap,true);d.addEventListener('auxclick',tap,true);
/* the forms open WhatsApp from code, after they are filled in. A job application is not a customer, so it is not a lead. */
var wo=w.open;w.open=function(u){if(isWa(String(u))){if(/careers/.test(location.pathname)){if(on)gtag('event','job_application')}else lead('Form')};return wo.apply(w,arguments)};
function ready(f){d.readyState==='loading'?d.addEventListener('DOMContentLoaded',f):f()}
function ask(){ready(function(){if(d.querySelector('.trk'))return;var s=d.createElement('style');s.textContent='.trk{position:fixed;z-index:90;left:16px;bottom:16px;width:min(400px,calc(100vw - 32px));box-sizing:border-box;background:#fff;color:#1a1a1a;border-radius:22px;padding:20px;box-shadow:0 18px 50px -12px rgba(0,0,0,.6);font:500 16px/1.45 MBody,Jakarta,system-ui,sans-serif}.trk p{margin:0 0 14px;color:inherit;font-size:16px}.trk b{display:block;font-size:18px;margin-bottom:4px}.trk a{color:inherit;text-decoration:underline}.trk div{display:flex;gap:10px}.trk button{flex:1;height:48px;border:2px solid #1a1a1a;border-radius:99px;background:#fff;color:#1a1a1a;font:700 16px/1 inherit;font-family:inherit;cursor:pointer}.trk button:hover{background:#ffd84d}@media(max-width:860px){.trk{bottom:calc(88px + env(safe-area-inset-bottom))}}';d.head.appendChild(s);
  var b=d.createElement('div');b.className='trk';b.setAttribute('role','region');b.setAttribute('aria-label','Cookies');
  b.innerHTML='<p><b>Can we count your visit?</b>Google Analytics and Meta cookies show us which ads bring people here. <a href="/cookie-policy.html">Read more</a></p><div><button type="button">No</button><button type="button">Yes</button></div>';
  var k=b.querySelectorAll('button');k[0].onclick=function(){put('no');held=[];b.remove();paint()};k[1].onclick=function(){put('yes');b.remove();start();paint()};d.body.appendChild(b)})}
function off(){put('no');w['ga-disable-'+GA]=true;d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^(_ga|_gid|_fbp|_fbc)/.test(n))['','; domain=makemoneta.com','; domain=.makemoneta.com'].forEach(function(x){d.cookie=n+'=; path=/; max-age=0'+x})});location.reload()}
function paint(){ready(function(){var p=d.getElementById('track-choice');if(!p)return;p.hidden=false;p.querySelector('b').textContent=on?'on':'off';var b=p.querySelector('button');b.textContent=on?'Turn off':'Turn on';b.onclick=function(){if(on)off();else{put('yes');var t=d.querySelector('.trk');if(t)t.remove();start();paint()}}})}
var v=get();
if(v==='yes')start();
else if(v!=='no'&&!navigator.globalPrivacyControl){var go=function(){if(on||get()==='no')return;var c=null;try{c=sessionStorage.getItem('moneta-country')}catch(e){}if(c&&ASK.indexOf(' '+c+' ')<0)start();else ask();paint()};(w.MCUR&&w.MCUR.ready||Promise.resolve()).then(go)}
paint();
})();
