(function(){
var menu=document.querySelector('.menu'),sheet=document.getElementById('sheet');
if(menu)menu.addEventListener('click',function(){var o=sheet.hidden;sheet.hidden=!o;menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu'});
document.querySelectorAll('.ba.slider input').forEach(function(i){var f=function(){i.parentNode.style.setProperty('--x',i.value+'%')};i.addEventListener('input',f);f()});
function shrink(file){return new Promise(function(res){if(!/^image\//.test(file.type))return res(null);var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var s=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res({data:c.toDataURL('image/jpeg',.8).split(',')[1]})};i.onerror=function(){res(null)};i.src=u})}
document.querySelectorAll('form[data-form]').forEach(function(f){var t0=Date.now(),st=document.createElement('p');st.className='fstat';st.setAttribute('role','status');f.appendChild(st);
f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;var b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Sending...';st.textContent='';
var d={};new FormData(f).forEach(function(v,k){if(typeof v==='string')d[k]=v});d.page=location.pathname;d.t=t0;
var fi=f.querySelector('input[type=file]'),files=fi&&fi.files?[].slice.call(fi.files,0,3):[];
Promise.all(files.map(shrink)).then(function(ph){d.photos=ph.filter(Boolean);return fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})}).then(function(r){if(!r.ok)throw 0;location.href='/thank-you'}).catch(function(){b.disabled=false;b.textContent='Send';st.innerHTML='It didn\'t send. Please call or text us at <a href="tel:+14132971403">413-297-1403</a>.'})})});
document.addEventListener('click',function(e){var a=e.target.closest('a[href="/contact"]');if(!a||location.pathname==='/contact')return;var est=document.querySelector('main .est');if(est){e.preventDefault();est.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
})();
(function(){var vs=document.querySelectorAll('.clip video');if(!vs.length)return;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
vs.forEach(function(v){if(still){v.controls=true;v.preload='none';return}
if(!('IntersectionObserver' in window)){v.preload='auto';v.play().catch(function(){});return}
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){v.play().catch(function(){})}else{v.pause()}})},{rootMargin:'200px'}).observe(v)})})();
document.addEventListener('click',e=>{const a=e.target.closest('a[data-jump]');if(!a)return;e.preventDefault();const el=document.getElementById(a.dataset.jump);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
document.querySelectorAll('.rcar').forEach(c=>{const t=c.querySelector('.rtrack');const step=()=>{const card=t.querySelector('.rcard');return card?card.getBoundingClientRect().width+24:300};const sm=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
 c.querySelector('.rnext').addEventListener('click',()=>{if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)t.scrollTo({left:0,behavior:sm});else t.scrollBy({left:step(),behavior:sm})});
 c.querySelector('.rprev').addEventListener('click',()=>{if(t.scrollLeft<=4)t.scrollTo({left:t.scrollWidth,behavior:sm});else t.scrollBy({left:-step(),behavior:sm})});});