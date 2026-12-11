function track(event, context={}) {
 const payload={event,page:location.pathname,...context};
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push(payload);
 window.dispatchEvent(new CustomEvent('marine:analytics',{detail:payload}));
 // A consent-aware analytics adapter can listen to marine:analytics.
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[data-telegram]');
 if(link)track('telegram_click',{section:link.dataset.section,category:link.dataset.category||'general',button_text:link.textContent.trim(),placement:link.dataset.placement});
});
const menu=document.querySelector('[data-menu]');
const nav=document.querySelector('#navigation');
menu?.addEventListener('click',()=>{
 const expanded=menu.getAttribute('aria-expanded')!=='true';
 menu.setAttribute('aria-expanded',String(expanded));nav.classList.toggle('open',expanded);
});
nav?.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu?.setAttribute('aria-expanded','false');nav?.classList.remove('open');}});
document.querySelectorAll('video[data-src]').forEach(video=>{
 const load=()=>{if(!video.src){video.src=video.dataset.src;video.load();}};
 video.addEventListener('pointerenter',load,{once:true});
 video.addEventListener('focus',load,{once:true});
 video.addEventListener('touchstart',load,{once:true,passive:true});
 video.addEventListener('play',()=>{load();track('video_play',{section:'lamut'});},{once:true});
 if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){load();obs.disconnect();}},{rootMargin:'200px'});obs.observe(video);}else load();
});
const category=document.body.dataset.category;
if(category)track('category_view',{section:'category',category});
const certificateDialog=document.querySelector('.certificate-dialog');
document.querySelector('[data-certificate-zoom]')?.addEventListener('click',event=>{
 if(certificateDialog&&typeof certificateDialog.showModal==='function'){
  event.preventDefault();certificateDialog.showModal();
  track('certificate_view',{section:'certificate'});
 }
});
document.querySelector('[data-certificate-close]')?.addEventListener('click',()=>certificateDialog.close());
certificateDialog?.addEventListener('click',event=>{if(event.target===certificateDialog)certificateDialog.close();});
