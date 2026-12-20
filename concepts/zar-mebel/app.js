(()=>{'use strict';
const menu=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
filters.forEach(button=>button.addEventListener('click',()=>{const selected=button.dataset.filter;filters.forEach(item=>item.classList.toggle('active',item===button));cards.forEach(card=>{const visible=selected==='all'||card.dataset.category===selected;card.classList.toggle('is-hidden',!visible);});}));
})();