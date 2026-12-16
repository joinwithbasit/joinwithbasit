/* Approved portrait: responsive alpha light, pointer parallax, CSS idle motion. */
(() => {
 const card=document.querySelector('#jwb-hero-v3 .jhpv-card');
 if(!card||card.dataset.opticalReady)return;
 card.dataset.opticalReady='true';
 const subject=card.querySelector('.jhpv-subject'),portrait=subject.querySelector('img');
 function syncLight(){
   // Reuse the exact image already selected by the browser; no duplicate full-resolution download.
   if(!portrait.currentSrc||!portrait.naturalWidth)return;
   subject.style.setProperty('--subject-mask','url('+JSON.stringify(portrait.currentSrc)+')');
   subject.classList.add('jhpv-has-light');
 }
 portrait.addEventListener('load',syncLight);
 if(portrait.complete)syncLight();
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let raf=0,x=0,y=0;
 function render(){
   raf=0;
   card.style.setProperty('--x',x.toFixed(3));
   card.style.setProperty('--y',y.toFixed(3));
 }
 function reset(){
   if(raf)cancelAnimationFrame(raf);
   raf=0;x=y=0;card.classList.remove('jhpv-is-hovered');render();
 }
 card.addEventListener('pointermove',event=>{
   if(!hover.matches||reduce.matches||event.pointerType!=='mouse')return;
   const rect=card.getBoundingClientRect();
   if(!rect.width||!rect.height)return;
   x=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
   y=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
   card.classList.add('jhpv-is-hovered');
   if(!raf)raf=requestAnimationFrame(render);
 },{passive:true});
 card.addEventListener('pointerleave',reset);
 card.addEventListener('pointercancel',reset);
 hover.addEventListener?.('change',reset);
 reduce.addEventListener?.('change',reset);
 window.addEventListener('blur',reset);
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
       card.toggleAttribute('data-optical-paused',!entry.isIntersecting);
       if(!entry.isIntersecting)reset();
     }
   },{rootMargin:'0px',threshold:0});
   observer.observe(card);
 }
})();
