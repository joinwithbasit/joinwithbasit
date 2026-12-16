(()=>{
  const root=document.querySelector('#bwb-launch');
  if(!root)return;
  const wrap=root.querySelector('.bwb-frame-wrap'),frame=root.querySelector('iframe');
  const invite=document.getElementById('bwb-feedback'),dialog=document.getElementById('bwb-mobile-dialog');
  const phone=matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse) and (max-height: 500px)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let inviteShown=false,dismissed=false,trigger=null,observer=null;
  function dismiss(){
    dismissed=true;
    if(invite)invite.hidden=true;
    observer?.disconnect();
  }
  function showInvite(){
    if(dismissed||inviteShown||!wrap.hidden||dialog?.open||!invite)return;
    inviteShown=true;invite.hidden=false;
  }
  if(invite&&'IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.18)){showInvite();observer.disconnect()}
    },{threshold:[.18]});
    observer.observe(root);
  }
  document.getElementById('bwb-feedback-close')?.addEventListener('click',dismiss);
  document.addEventListener('pointerdown',e=>{if(invite&&!invite.hidden&&!invite.contains(e.target))dismiss()},{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&invite&&!invite.hidden)dismiss()});
  function showDeviceNotice(button){
    trigger=button;
    if(dialog?.showModal&&!dialog.open)dialog.showModal();
    else if(dialog&&!dialog.open)dialog.setAttribute('open','');
  }
  function closeDeviceNotice(){
    if(dialog?.close&&dialog.open)dialog.close();
    else dialog?.removeAttribute('open');
    trigger?.focus({preventScroll:true});
  }
  document.getElementById('bwb-mobile-close')?.addEventListener('click',closeDeviceNotice);
  document.getElementById('bwb-mobile-ok')?.addEventListener('click',closeDeviceNotice);
  dialog?.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDeviceNotice()});
  dialog?.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
  function launch(button){
    dismiss();
    if(phone.matches){showDeviceNotice(button);return}
    const theme=document.documentElement.dataset.theme==='dark'?'dark':'light';
    const mode=button.dataset.bwbMode==='guide'?'guide':'free';
    frame.src='builder/?mode='+mode+'&theme='+theme;
    wrap.hidden=false;root.classList.add('bwb-open');
    frame.addEventListener('load',()=>frame.focus(),{once:true});
    wrap.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
  }
  root.querySelectorAll('[data-bwb-mode]').forEach(b=>b.addEventListener('click',()=>launch(b)));
  root.querySelector('#bwb-close')?.addEventListener('click',()=>{frame.src='about:blank';wrap.hidden=true;root.classList.remove('bwb-open');root.querySelector('[data-bwb-mode]')?.focus()});
  wrap.querySelector('a')?.addEventListener('click',e=>{if(phone.matches){e.preventDefault();showDeviceNotice(e.currentTarget)}});
  new MutationObserver(()=>{if(!wrap.hidden)frame.contentWindow?.postMessage({type:'bwb-theme',theme:document.documentElement.dataset.theme},location.origin)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();

(()=>{
  const demo=document.getElementById('bwb-demo');
  if(!demo)return;
  const button=demo.querySelector('.bwb-demo-control');
  const caption=button.querySelector('span');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false,paused=false;
  function sync(){
    const active=!reduce.matches;
    demo.toggleAttribute('data-animated',active);
    demo.toggleAttribute('data-playing',active&&visible&&!paused&&!document.hidden);
    button.setAttribute('aria-pressed',String(paused));
    button.setAttribute('aria-label',paused?'Resume builder demonstration':'Pause builder demonstration');
    caption.textContent=paused?'Play':'Pause';
  }
  button.addEventListener('click',()=>{paused=!paused;sync()});
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener?.('change',sync);
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync()},{threshold:.12}).observe(demo);
  }else{visible=true;sync()}
})();
