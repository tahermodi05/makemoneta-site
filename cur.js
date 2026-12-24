/* rupees inside India, dollars everywhere else. The country comes from the visitor's connection; the time zone is only a first guess. */
(function(){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
var K='moneta-country',c=null;try{c=sessionStorage.getItem(K)}catch(e){}
var M=window.MCUR={v:(c?c==='IN':/Kolkata|Calcutta/.test(z))?'₹':'$'};
function paint(){var i=M.v==='₹';document.querySelectorAll('[data-r]').forEach(function(e){var t=i?e.dataset.r:e.dataset.d;if(e.textContent!==t)e.textContent=t});document.querySelectorAll('[data-m]').forEach(function(e){var t=M.v+e.dataset.m;if(e.textContent!==t)e.textContent=t})}
M.paint=paint;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
function set(x){try{sessionStorage.setItem(K,x)}catch(e){}M.v=x==='IN'?'₹':'$';if(document.readyState!=='loading')paint()}
function get(u,f){var a=new AbortController(),t=setTimeout(function(){a.abort()},2500);return fetch(u,{signal:a.signal,credentials:'omit',referrerPolicy:'no-referrer'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(s){clearTimeout(t);var m=f.exec(s);if(!m)throw 0;return m[1]})}
M.ready=c?Promise.resolve():get('https://www.cloudflare.com/cdn-cgi/trace',/^loc=([A-Z]{2})$/m).catch(function(){return get('https://api.country.is/',/"country":"([A-Z]{2})"/)}).then(set).catch(function(){});
})();
