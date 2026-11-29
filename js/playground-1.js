

(function(){

  const root=document.getElementById("jwb-playground");

  if(!root || root.dataset.initialized) return;

  root.dataset.initialized="true";

  const $=selector=>root.querySelector(selector);

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const options=root.querySelectorAll(".pg-option");
  const range=$("#pg-range");
  const name=$("#pg-name");
  const idea=$("#pg-idea");
  const ticket=$("#pg-ticket");
  const send=$("#pg-send");

  let project="Website";

  const budgets=[
    "Let's discuss",
    "Under $300",
    "$300 – $500",
    "$500 – $1,000",
    "$1,000 – $2,000",
    "$2,000+"
  ];

  $("#pg-ticket-id").textContent=
    String(Math.floor(1000+Math.random()*9000));


  /* LIVE TICKET GENERATOR */

  function updateTicket(){

    const budget=budgets[Number(range.value)];
    const person=name.value.trim();
    const description=idea.value.trim();

    $("#pg-budget-value").textContent=budget;
    $("#pg-ticket-budget").textContent=budget;
    $("#pg-ticket-project").textContent=project;

    $("#pg-passenger").textContent=person
      ? person+"'s next big thing."
      : "Your next big thing.";

    range.style.setProperty(
      "--pg-fill",
      Number(range.value)/5*100+"%"
    );

    let message="Hey Basit! 👋\n\n";

    if(person){
      message+="I'm "+person+".\n\n";
    }

    message+="I just created a project ticket on your portfolio!\n\n";

    message+="Project: "+project+"\n";

    if(project!=="Hiring or collaboration"){
      message+="Estimated budget: "+budget+"\n";
    }

    if(description){
      message+="My idea: "+description+"\n";
    }

    message+="\nLet's discuss how we can make it happen.";

    send.href=
      "https://wa.me/923184955570?text="+
      encodeURIComponent(message);
    $("#pg-finish-send").href=send.href;
    $("#pg-summary-project").textContent=project;
    $("#pg-summary-budget").textContent=budget;
    $("#pg-summary-budget-box").hidden=project==="Hiring or collaboration";

  }

  function stamp(){

    ticket.classList.remove("pg-updated");
    void ticket.offsetWidth;
    ticket.classList.add("pg-updated");

  }

  options.forEach(button=>{

    button.addEventListener("click",()=>{

      options.forEach(item=>{

        item.classList.remove("active","pg-pop");
        item.setAttribute("aria-pressed","false");

      });

      button.classList.add("active","pg-pop");
      button.setAttribute("aria-pressed","true");

      project=button.dataset.project;

      $(".pg-budget-section").hidden=
        project==="Hiring or collaboration";

      updateTicket();
      stamp();

    });

  });

  range.addEventListener("input",updateTicket);
  range.addEventListener("change",stamp);

  name.addEventListener("input",updateTicket);
  idea.addEventListener("input",updateTicket);

  updateTicket();


  $("#pg-reset").addEventListener("click",()=>{
    name.value="";
    idea.value="";
    range.value="0";
    options[0].click();
  });
  $("#pg-finish-send").addEventListener("click",()=>{updateTicket();});

  /* 3D HOLOGRAPHIC TICKET */

  const stage=$(".pg-ticket-stage");

  stage.addEventListener("pointermove",event=>{

    if(reduced.matches ||
       event.pointerType==="touch") return;

    const rect=stage.getBoundingClientRect();

    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;

    ticket.style.setProperty(
      "--rx",(0.5-y)*16+"deg"
    );

    ticket.style.setProperty(
      "--ry",(x-0.5)*20+"deg"
    );

    ticket.style.setProperty("--sx",x*100+"%");
    ticket.style.setProperty("--sy",y*100+"%");

  });

  stage.addEventListener("pointerleave",()=>{

    ticket.style.setProperty("--rx","0deg");
    ticket.style.setProperty("--ry","0deg");
    ticket.style.setProperty("--sx","50%");
    ticket.style.setProperty("--sy","50%");

  });


  /* CONFETTI BURST */

  function burst(container,x,y,count){

    if(reduced.matches) return;

    const colors=[
      "#ffffff",
      "#80d7ff",
      "#b5f7ec",
      "#64a8ff",
      "#0066d9",
      "#b9d8ff"
    ];

    for(let i=0;i<count;i++){

      const particle=document.createElement("i");

      particle.className="pg-particle";

      particle.style.left=x+"px";
      particle.style.top=y+"px";

      particle.style.background=
        colors[i%colors.length];

      const angle=Math.random()*Math.PI*2;
      const distance=45+Math.random()*180;

      particle.style.setProperty(
        "--dx",Math.cos(angle)*distance+"px"
      );

      particle.style.setProperty(
        "--dy",Math.sin(angle)*distance+"px"
      );

      particle.style.setProperty(
        "--spin",(Math.random()*720-360)+"deg"
      );

      container.appendChild(particle);

      setTimeout(()=>particle.remove(),1200);

    }

  }

  send.addEventListener("click",()=>{

    updateTicket();

    const card=$(".pg-ticket-card");
    const rect=card.getBoundingClientRect();
    const buttonRect=send.getBoundingClientRect();

    burst(
      $(".pg-confetti"),
      buttonRect.left-rect.left+buttonRect.width/2,
      buttonRect.top-rect.top+buttonRect.height/2,
      38
    );

  });


  /* COPY EMAIL */

  let copyTimer;

  $("#pg-copy").addEventListener("click",async()=>{

    const email="joinwithbasit@gmail.com";

    let success=false;

    try{

      await navigator.clipboard.writeText(email);
      success=true;

    }catch(error){

      const field=document.createElement("textarea");

      field.value=email;
      field.style.position="fixed";
      field.style.opacity="0";

      document.body.appendChild(field);
      field.select();

      try{
        success=document.execCommand("copy");
      }catch(error){
        success=false;
      }

      field.remove();

    }

    $("#pg-copy-text").textContent=success
      ? "Copied! Talk soon."
      : email;

    $("#pg-copy-status").textContent=success
      ? "Email address copied."
      : "Copy unavailable. Please copy the email manually.";

    clearTimeout(copyTimer);

    copyTimer=setTimeout(()=>{

      $("#pg-copy-text").textContent=email;

    },2500);

  });


  /* PLAYFUL GOODBYE */

  const wave=$("#pg-wave");

  const farewells=[

    [
      "Well, hello there!",
      "Consider that a virtual handshake. Hope we get to build something together."
    ],

    [
      "Okay, we're friends now.",
      "The internet feels a little smaller today."
    ],

    [
      "Still here? I like your curiosity.",
      "Curious people usually make the best things."
    ],

    [
      "Sending good vibes your way.",
      "Whatever you're building next, I hope it's something wonderful."
    ],

    [
      "See you on the other side.",
      "Thanks for making it all the way to the end."
    ]

  ];

  let waveCount=0;

  wave.addEventListener("click",()=>{

    const message=farewells[
      waveCount%farewells.length
    ];

    waveCount++;

    $("#pg-goodbye-title").textContent=message[0];
    $("#pg-goodbye-text").textContent=message[1];

    $("#pg-wave-label").textContent=
      waveCount===1 ? "HI BACK!" : "GOOD VIBES";

    wave.classList.remove("pg-waving");
    void wave.offsetWidth;
    wave.classList.add("pg-waving");

    if(reduced.matches) return;
    celebrate(wave.getBoundingClientRect());

  });


  function celebrate(rect){
    const old=document.getElementById('pg-screen-confetti');
    if(old) old.remove();
    const canvas=document.createElement('canvas');
    canvas.id='pg-screen-confetti';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;pointer-events:none!important;z-index:2147483647!important;background:transparent!important;';
    document.body.appendChild(canvas);
    const ctx=canvas.getContext('2d');
    if(!ctx){canvas.remove();return;}
    const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
    const colors=['#0066d9','#49c9e9','#75aaff','#ffd166','#ffffff','#a78bfa','#2dd4bf'];
    const particles=Array.from({length:w<600?120:220},(_,i)=>{
      const side=i%3, x=side===0?rect.left+rect.width/2:side===1?0:w;
      const y=side===0?rect.top+rect.height/2:h*.72;
      return {x,y,vx:side===0?(Math.random()-.5)*22:(side===1?1:-1)*(5+Math.random()*15),vy:-8-Math.random()*18,angle:Math.random()*6.28,spin:(Math.random()-.5)*.28,phase:Math.random()*6.28,size:5+Math.random()*8,color:colors[i%colors.length]};
    });
    let start=performance.now(),last=start;
    function frame(now){
      if(!canvas.isConnected)return;
      const dt=Math.min((now-last)/16.67,2);last=now;
      const age=now-start;
      ctx.clearRect(0,0,w,h);
      for(const p of particles){
        p.vx*=Math.pow(.988,dt);p.vy+=.22*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.angle+=p.spin*dt;p.phase+=.11*dt;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.scale(Math.cos(p.phase),1);ctx.globalAlpha=Math.max(0,Math.min(1,(4200-age)/850));ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size*.7,p.size,p.size*1.4);ctx.restore();
      }
      if(age<4200)requestAnimationFrame(frame);else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  /* EXISTING DARK MODE SYNC */

  function syncTheme(){

    let dark=false;
    let node=root.parentElement;

    while(node){

      if(
        node.classList.contains("dark") ||
        node.classList.contains("dark-mode") ||
        node.classList.contains("is-dark") ||
        node.classList.contains("jwb-dark") ||
        node.getAttribute("data-theme")==="dark" ||
        node.getAttribute("data-mode")==="dark"
      ){
        dark=true;
        break;
      }

      node=node.parentElement;

    }

    const portrait=document.getElementById("jwb-portrait");
    const work=document.getElementById("jwb-work");

    if(portrait && portrait.classList.contains("jp-dark")){
      dark=true;
    }

    if(work && work.classList.contains("jw-dark")){
      dark=true;
    }

    root.classList.toggle("pg-dark",dark);

  }

  const observer=new MutationObserver(()=>{

    if(!root.isConnected){
      observer.disconnect();
      return;
    }

    syncTheme();

  });

  let node=root.parentElement;

  while(node){

    observer.observe(node,{
      attributes:true,
      attributeFilter:[
        "class","style","data-theme","data-mode"
      ]
    });

    node=node.parentElement;

  }

  [
    document.getElementById("jwb-portrait"),
    document.getElementById("jwb-work")
  ].forEach(element=>{

    if(element){

      observer.observe(element,{
        attributes:true,
        attributeFilter:["class","style"]
      });

    }

  });

  syncTheme();

})();

