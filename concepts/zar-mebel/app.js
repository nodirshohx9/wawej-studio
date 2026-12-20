(()=>{'use strict';
const menu=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
if(menu&&nav){
 menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
 });
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
 }));
}
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
filters.forEach(button=>button.addEventListener('click',()=>{
 const selected=button.dataset.filter;
 filters.forEach(item=>item.classList.toggle('active',item===button));
 cards.forEach(card=>{
  const visible=selected==='all'||card.dataset.category===selected;
  card.classList.toggle('is-hidden',!visible);
 });
}));
const progress=document.getElementById('readingProgress');
const backTop=document.getElementById('backTop');
let ticking=false;
const updateScroll=()=>{
 const max=document.documentElement.scrollHeight-window.innerHeight;
 const percent=max>0?(window.scrollY/max)*100:0;
 if(progress)progress.style.width=percent+'%';
 if(backTop)backTop.classList.toggle('visible',window.scrollY>520);
 ticking=false;
};
window.addEventListener('scroll',()=>{
 if(!ticking){window.requestAnimationFrame(updateScroll);ticking=true;}
},{passive:true});
if(backTop)backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const revealItems=[...document.querySelectorAll('.reveal')];
revealItems.forEach(item=>{
 const delay=Number(item.dataset.delay||0);
 item.style.setProperty('--delay',Math.min(delay,260)+'ms');
});
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('in-view');
    observer.unobserve(entry.target);
   }
  });
 },{threshold:.13,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(item=>observer.observe(item));
}else{
 revealItems.forEach(item=>item.classList.add('in-view'));
}
updateScroll();
})();