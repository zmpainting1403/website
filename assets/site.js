(function(){
var menu=document.querySelector('.menu'),sheet=document.getElementById('sheet');
function setMenu(o){if(!menu||!sheet)return;sheet.hidden=!o;menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu';document.body.classList.toggle('menuopen',o)}
if(menu)menu.addEventListener('click',function(){setMenu(sheet.hidden)});
if(sheet)sheet.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="tel:"],a[href^="sms:"]');if(a)gtag('event',a.href.indexOf('tel:')===0?'click_call':'click_text',{link_url:a.href,page_path:location.pathname})});
if(location.pathname==='/thank-you')gtag('event','generate_lead',{method:'estimate_form'});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet&&!sheet.hidden){setMenu(false);menu.focus()}});
var sc=function(){document.body.classList.toggle('scrolled',scrollY>10)};addEventListener('scroll',sc,{passive:true});sc();
addEventListener('pageshow',function(){setMenu(false);sc()});
document.querySelectorAll('.ba.slider input').forEach(function(i){var f=function(){i.parentNode.style.setProperty('--x',i.value+'%')};i.addEventListener('input',f);f()});
function shrink(file){return new Promise(function(res){if(!/^image\//.test(file.type))return res(null);var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var k=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(x){res(x)},'image/jpeg',.8)};i.onerror=function(){res(null)};i.src=u})}
document.querySelectorAll('.estimate .drop').forEach(function(d){var i=document.getElementById(d.htmlFor);['dragenter','dragover'].forEach(function(t){d.addEventListener(t,function(e){e.preventDefault();d.classList.add('over')})});['dragleave','drop'].forEach(function(t){d.addEventListener(t,function(){d.classList.remove('over')})});d.addEventListener('drop',function(e){e.preventDefault();if(i&&e.dataTransfer&&e.dataTransfer.files.length){i.files=e.dataTransfer.files;i.dispatchEvent(new Event('change'))}})});
document.querySelectorAll('form[data-form]').forEach(function(f){var st=document.createElement('p');st.className='fstat';st.setAttribute('role','status');f.appendChild(st);
var FS='https://formsubmit.co/',TO='info@zmpainting.com';f.action=FS+TO;f.method='POST';f.enctype='multipart/form-data';
[['_subject','Estimate request from zmpainting.com'],['_template','table'],['_captcha','false'],['_next',location.origin+'/thank-you'],['Page',location.pathname]].forEach(function(h){var i=document.createElement('input');i.type='hidden';i.name=h[0];i.value=h[1];f.appendChild(i)});
f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;var b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Sending...';st.textContent='';
var fail=function(){b.disabled=false;b.textContent='Send';st.innerHTML='It didn\'t send. Please call or text us at <a href="tel:+14132971403">413-297-1403</a>.'};
var fi=f.querySelector('input[type=file]'),files=fi&&fi.files?[].slice.call(fi.files,0,3):[];
if(!files.length){var d={};new FormData(f).forEach(function(v,k){if(typeof v==='string')d[k]=v});
fetch(FS+'ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)==='false')throw 0;location.href='/thank-you'})}).catch(fail);return}
Promise.all(files.map(shrink)).then(function(bl){if(window.DataTransfer){bl.forEach(function(x,n){if(!x)return;var i=document.createElement('input');i.type='file';i.name='Photo '+(n+1);i.hidden=true;var dt=new DataTransfer();dt.items.add(new File([x],'photo-'+(n+1)+'.jpg',{type:'image/jpeg'}));i.files=dt.files;f.appendChild(i)})}else{fi.name='attachment'}HTMLFormElement.prototype.submit.call(f)}).catch(fail)})});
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