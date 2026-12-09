(function(){
var menu=document.querySelector('.menu'),sheet=document.getElementById('sheet');
if(menu)menu.addEventListener('click',function(){var o=sheet.hidden;sheet.hidden=!o;menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu'});
document.querySelectorAll('.ba.slider input').forEach(function(i){var f=function(){i.parentNode.style.setProperty('--x',i.value+'%')};i.addEventListener('input',f);f()});
document.querySelectorAll('form[data-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(f.reportValidity())location.href='/thank-you'})});
document.addEventListener('click',function(e){var a=e.target.closest('a[href="/contact"]');if(!a||location.pathname==='/contact')return;var est=document.querySelector('main .est');if(est){e.preventDefault();est.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
})();
document.addEventListener('click',e=>{const a=e.target.closest('a[data-jump]');if(!a)return;e.preventDefault();const el=document.getElementById(a.dataset.jump);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
document.querySelectorAll('.rcar').forEach(c=>{const t=c.querySelector('.rtrack');const step=()=>{const card=t.querySelector('.rcard');return card?card.getBoundingClientRect().width+24:300};const sm=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
 c.querySelector('.rnext').addEventListener('click',()=>{if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)t.scrollTo({left:0,behavior:sm});else t.scrollBy({left:step(),behavior:sm})});
 c.querySelector('.rprev').addEventListener('click',()=>{if(t.scrollLeft<=4)t.scrollTo({left:t.scrollWidth,behavior:sm});else t.scrollBy({left:-step(),behavior:sm})});});