

(function(){

  const hero=document.getElementById("jwb-hero-v3");

  if(!hero || hero.dataset.initialized) return;

  hero.dataset.initialized="true";

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


  /* =================================
     PORTRAIT INTERACTIVE LIGHTING
  ================================= */

  const portrait=hero.querySelector(".jh-portrait");

  portrait.addEventListener("pointermove",function(e){

    if(reduced.matches || e.pointerType==="touch"){
      return;
    }

    const rect=portrait.getBoundingClientRect();

    const x=(e.clientX-rect.left)/rect.width;
    const y=(e.clientY-rect.top)/rect.height;

    portrait.style.setProperty(
      "--jh-x",x*100+"%"
    );

    portrait.style.setProperty(
      "--jh-y",y*100+"%"
    );

  });

  portrait.addEventListener("pointerleave",function(){

    portrait.style.setProperty("--jh-x","50%");
    portrait.style.setProperty("--jh-y","50%");

  });


  /* =================================
     SMOOTH SCROLL NAVIGATION
  ================================= */

  function scrollToElement(target){

    if(!target) return;

    const headerOffset=110;

    const position=
      target.getBoundingClientRect().top+
      window.scrollY-headerOffset;

    window.scrollTo({

      top:Math.max(0,position),

      behavior:reduced.matches
        ? "auto"
        : "smooth"

    });

  }

  hero.querySelector(".jh-scroll")
    .addEventListener("click",function(){

      const about=
        document.getElementById("about") ||
        document.getElementById("basit-about");

      if(about){

        scrollToElement(about);

      }else{

        window.scrollTo({

          top:hero.getBoundingClientRect().bottom+
              window.scrollY-100,

          behavior:reduced.matches
            ? "auto"
            : "smooth"

        });

      }

    });


  hero.querySelectorAll(".jh-actions a")
    .forEach(function(link){

      link.addEventListener("click",function(e){

        const href=link.getAttribute("href");

        let target=document.querySelector(href);

        if(!target && href==="#projects"){

          target=document.getElementById("jwb-work");

        }

        if(!target && href==="#contact"){

          target=document.getElementById(
            "jwb-playground"
          );

        }

        if(target){

          e.preventDefault();
          scrollToElement(target);

        }

      });

    });


  /* =================================
     STATISTICS COUNT-UP
     Runs once when visible
  ================================= */

  const stats=hero.querySelectorAll("[data-count]");

  function animateNumber(element){

    const end=Number(element.dataset.count);

    if(reduced.matches){

      element.textContent=end;
      return;

    }

    const duration=1100;
    let start=null;

    function frame(time){

      if(start===null) start=time;

      const progress=Math.min(
        (time-start)/duration,
        1
      );

      const eased=1-Math.pow(1-progress,3);

      element.textContent=Math.round(end*eased);

      if(progress<1){

        requestAnimationFrame(frame);

      }

    }

    requestAnimationFrame(frame);

  }

  if("IntersectionObserver" in window){

    const counterObserver=new IntersectionObserver(
      function(entries){

        entries.forEach(function(entry){

          if(entry.isIntersecting){

            stats.forEach(animateNumber);

            counterObserver.disconnect();

          }

        });

      },
      {threshold:.35}
    );

    counterObserver.observe(
      hero.querySelector(".jh-stats")
    );

  }


  /* =================================
     EXISTING WEBSITE DARK MODE SYNC
  ================================= */

  function syncTheme(){

    let dark=false;
    let node=hero.parentElement;

    const darkClasses=[
      "dark",
      "dark-mode",
      "is-dark",
      "jwb-dark",
      "darkmode"
    ];

    while(node){

      if(

        darkClasses.some(function(cls){

          return node.classList.contains(cls);

        }) ||

        node.getAttribute("data-theme")==="dark" ||

        node.getAttribute("data-mode")==="dark"

      ){

        dark=true;
        break;

      }

      node=node.parentElement;

    }

    const existingSections=[

      ["jwb-work","jw-dark"],
      ["jwb-playground","pg-dark"]

    ];

    existingSections.forEach(function(item){

      const section=document.getElementById(item[0]);

      if(section && section.classList.contains(item[1])){

        dark=true;

      }

    });

    hero.classList.toggle("jh-dark",dark);

  }

  const themeObserver=new MutationObserver(function(){

    if(!hero.isConnected){

      themeObserver.disconnect();
      return;

    }

    syncTheme();

  });

  let parent=hero.parentElement;

  while(parent){

    themeObserver.observe(parent,{

      attributes:true,

      attributeFilter:[
        "class",
        "data-theme",
        "data-mode",
        "style"
      ]

    });

    parent=parent.parentElement;

  }

  ["jwb-work","jwb-playground"].forEach(function(id){

    const element=document.getElementById(id);

    if(element){

      themeObserver.observe(element,{

        attributes:true,

        attributeFilter:["class","style"]

      });

    }

  });

  syncTheme();

})();

