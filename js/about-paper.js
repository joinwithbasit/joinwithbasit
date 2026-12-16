(()=>{
  const cta=document.querySelector('.ap-home-cta');
  if(!cta)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!reduced.matches&&'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      cta.classList.add('ap-cta-visible');
      observer.disconnect();
    },{threshold:.35});
    observer.observe(cta);
  }
  let overlay=null,leaving=false,timer;
  cta.addEventListener('click',event=>{
    if(reduced.matches||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    if(leaving)return;
    leaving=true;
    overlay=document.createElement('div');
    overlay.className='ap-transition';
    overlay.setAttribute('aria-hidden','true');
    const wordmark=document.createElement('span');
    wordmark.textContent='joinwithbasit.';
    overlay.append(wordmark);
    const bounds=cta.getBoundingClientRect();
    overlay.style.setProperty('--ap-exit-x',Math.max(0,Math.min(innerWidth,bounds.right-50))+'px');
    overlay.style.setProperty('--ap-exit-y',Math.max(0,Math.min(innerHeight,bounds.top+bounds.height/2))+'px');
    document.body.append(overlay);
    requestAnimationFrame(()=>requestAnimationFrame(()=>overlay?.classList.add('ap-transition-active')));
    timer=setTimeout(()=>location.assign(cta.href),490);
  });
  window.addEventListener('pageshow',()=>{clearTimeout(timer);leaving=false;overlay?.remove();overlay=null;});
})();
