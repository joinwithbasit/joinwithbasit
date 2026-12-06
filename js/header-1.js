

(function(){

  const header=document.getElementById("jwb-header");

  if(!header || header.dataset.ready) return;

  header.dataset.ready="true";

  const root=document.documentElement;

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const desktop=window.matchMedia(
    "(min-width:901px)"
  );

  const themeButton=header.querySelector(
    ".jwh-theme-toggle"
  );

  const themeSwitch=header.querySelector(
    "#basitThemeSwitch"
  );


  /* =================================
     EXISTING THEME INTEGRATION
  ================================= */

  function syncTheme(){

    const dark=root.getAttribute("data-theme")==="dark";

    themeButton.setAttribute(
      "aria-checked",
      String(dark)
    );

    themeSwitch.classList.toggle(
      "is-dark",
      dark
    );

    themeButton.classList.toggle(
      "is-dark",
      dark
    );

  }

  function applyTheme(theme){

    const dark=theme==="dark";

    root.setAttribute("data-theme",theme);

    root.classList.toggle("dark-mode",dark);
    root.classList.toggle("light-mode",!dark);

    if(document.body){

      document.body.classList.toggle(
        "dark-mode",dark
      );

      document.body.classList.toggle(
        "light-mode",!dark
      );

    }

    try{

      localStorage.setItem(
        "basit-website-theme",
        theme
      );

    }catch(error){}

    syncTheme();

  }

  if(!root.hasAttribute("data-theme")){

    let saved="light";

    try{

      saved=localStorage.getItem(
        "basit-website-theme"
      ) || "light";

    }catch(error){}

    applyTheme(
      saved==="dark" ? "dark" : "light"
    );

  }

  applyTheme(root.getAttribute("data-theme")==="dark" ? "dark" : "light");

  const themeObserver=new MutationObserver(
    syncTheme
  );

  themeObserver.observe(root,{

    attributes:true,
    attributeFilter:["data-theme"]

  });


  themeButton.addEventListener("click",function(){
    const next=root.getAttribute("data-theme")==="dark" ? "light" : "dark";
    applyTheme(next);
    if(!reduced.matches){
      const sweep=document.createElement("div");
      sweep.className="jwh-theme-sweep";
      document.body.appendChild(sweep);
      setTimeout(()=>sweep.remove(),850);
    }
  });

  const spacer=document.getElementById("jwh-space");
  const editing=document.body.classList.contains("elementor-editor-active");
  if(!editing){
    // Standalone markup already places the fixed header directly in the body.
    // CSS reserves its height before paint, avoiding a full-page synchronous reflow.
    if(header.parentNode!==document.body)document.body.appendChild(header);
  }else{
    header.style.position="relative";
    header.style.top="auto";
    spacer.style.display="none";
  }

  /* =================================
     DESKTOP LIQUID NAVIGATION
  ================================= */

  const nav=header.querySelector(".jwh-nav");

  const glass=header.querySelector(
    ".jwh-nav-glass"
  );

  const links=header.querySelectorAll(
    ".jwh-nav .jwh-link"
  );

  function moveGlass(link){

    if(!link || !desktop.matches){

      glass.style.opacity="0";
      return;

    }

    const navRect=nav.getBoundingClientRect();

    const rect=link.getBoundingClientRect();

    glass.style.width=rect.width+"px";

    glass.style.height=rect.height+"px";

    glass.style.transform=

      "translate("+
      (rect.left-navRect.left)+"px,"+
      (rect.top-navRect.top)+"px)";

    glass.style.opacity="1";

  }

  links.forEach(function(link){

    link.addEventListener("mouseenter",function(){

      moveGlass(link);

    });

    link.addEventListener("focus",function(){

      moveGlass(link);

    });

  });

  nav.addEventListener("mouseleave",function(){

    moveGlass(
      nav.querySelector(".jwh-active")
    );

  });

  nav.addEventListener("focusout",function(e){

    if(!nav.contains(e.relatedTarget)){

      moveGlass(
        nav.querySelector(".jwh-active")
      );

    }

  });


  /* =================================
     DROPDOWN
  ================================= */

  const dropdown=header.querySelector(
    ".jwh-dropdown"
  );

  const workTrigger=header.querySelector(
    ".jwh-work-trigger"
  );

  const workMenu=header.querySelector(
    ".jwh-dropdown-panel"
  );

  let dropdownTimer;

  function setDropdown(open){

    clearTimeout(dropdownTimer);

    dropdown.classList.toggle(
      "jwh-open",open
    );

    workTrigger.setAttribute(
      "aria-expanded",
      String(open)
    );

    workMenu.inert=!open;

  }

  workTrigger.addEventListener("click",function(){

    setDropdown(
      !dropdown.classList.contains("jwh-open")
    );

  });

  dropdown.addEventListener("pointerenter",function(e){

    if(e.pointerType==="mouse" && desktop.matches){

      clearTimeout(dropdownTimer);

      dropdownTimer=setTimeout(function(){

        setDropdown(true);

      },140);

    }

  });

  dropdown.addEventListener("pointerleave",function(e){

    if(e.pointerType==="mouse"){

      clearTimeout(dropdownTimer);

      dropdownTimer=setTimeout(function(){

        if(!dropdown.contains(document.activeElement)){

          setDropdown(false);

        }

      },180);

    }

  });

  dropdown.addEventListener("focusout",function(e){

    if(!dropdown.contains(e.relatedTarget)){

      setDropdown(false);

    }

  });


  /* =================================
     MOBILE MENU
  ================================= */

  const mobileButton=header.querySelector(
    ".jwh-menu-toggle"
  );

  const mobileMenu=header.querySelector(
    ".jwh-mobile-panel"
  );

  function setMobile(open){

    header.classList.toggle(
      "jwh-mobile-open",open
    );

    mobileButton.setAttribute(
      "aria-expanded",
      String(open)
    );

    mobileButton.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );

    mobileMenu.inert=!open;

  }

  mobileButton.addEventListener("click",function(){

    setMobile(
      !header.classList.contains("jwh-mobile-open")
    );

  });

  document.addEventListener("click",function(e){

    if(!dropdown.contains(e.target)){

      setDropdown(false);

    }

    if(!header.contains(e.target)){

      setMobile(false);

    }

  });

  document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

      if(dropdown.classList.contains("jwh-open")){

        setDropdown(false);
        workTrigger.focus();

      }

      if(header.classList.contains("jwh-mobile-open")){

        setMobile(false);
        mobileButton.focus();

      }

    }

  });


  /* =================================
     SECTION TARGETS
  ================================= */

  const targets={

    "#basit-about":[
      "basit-about",
      "about"
    ],

    "#jwb-work":[
      "jwb-work",
      "projects"
    ],

    "#jwb-skills":[
      "jwb-skills",
      "services"
    ],

    "#jwb-playground":[
      "jwb-playground",
      "contact"
    ]

  };

  function findTarget(href){

    const ids=targets[href] || [
      href.replace("#","")
    ];

    for(const id of ids){

      const element=document.getElementById(id);

      if(element) return element;

    }

    return null;

  }

  header.querySelectorAll('a[href^="#"]')
    .forEach(function(link){

      link.addEventListener("click",function(e){

        const href=link.getAttribute("href");

        const target=findTarget(href);

        if(!target){

          /*
            Supports navigation from other
            WordPress pages to the homepage.
          */

          if(location.pathname!=="/"){

            e.preventDefault();

            location.href="/"+href;

          }

          return;

        }

        e.preventDefault();

        setDropdown(false);
        setMobile(false);

        requestAnimationFrame(function(){

          const bar=header.querySelector(".jwh-bar");

          const offset=

            bar.getBoundingClientRect().bottom+24;

          const top=

            target.getBoundingClientRect().top+
            window.scrollY-offset;

          window.scrollTo({

            top:Math.max(0,top),

            behavior:reduced.matches
              ? "auto"
              : "smooth"

          });

          try{

            history.replaceState(
              null,"",href
            );

          }catch(error){}

        });

      });

    });


  /* =================================
     SCROLL SPY & READING PROGRESS
  ================================= */

  const progress=header.querySelector(
    ".jwh-progress span"
  );

  const sectionMap=[

    ["#basit-about",links[0]],
    ["#jwb-work",links[1]],
    ["#jwb-skills",links[2]],
    ["#jwb-playground",links[3]]

  ];

  let activeLink=null;
  let scrollFrame=null;

  function updateScroll(){

    const y=window.scrollY;

    header.classList.toggle(
      "jwh-scrolled",y>35
    );

    const total=

      document.documentElement.scrollHeight-
      window.innerHeight;

    const ratio=total>0

      ? Math.max(0,Math.min(1,y/total))
      : 0;

    progress.style.transform=

      "scaleX("+ratio+")";

    let current=location.pathname.startsWith("/about") ? links[0] : null;

    sectionMap.forEach(function(item){

      const section=findTarget(item[0]);

      if(section &&

        section.getBoundingClientRect().top<=180

      ){

        current=item[1];

      }

    });

    if(current!==activeLink){

      links.forEach(function(link){

        link.classList.toggle(
          "jwh-active",link===current
        );

        if(link===current){

          link.setAttribute(
            "aria-current","location"
          );

        }else{

          link.removeAttribute("aria-current");

        }

      });

      activeLink=current;

      if(!nav.matches(":hover")){

        moveGlass(current);

      }

    }

    scrollFrame=null;

  }

  window.addEventListener("scroll",function(){

    if(scrollFrame===null){

      scrollFrame=requestAnimationFrame(
        updateScroll
      );

    }

  },{passive:true});

  window.addEventListener("resize",function(){

    if(desktop.matches){

      setMobile(false);

    }else{

      setDropdown(false);

    }

    moveGlass(activeLink);

    updateScroll();

  });

  if(window.scrollY>0)requestAnimationFrame(updateScroll);


  /* =================================
     MAGNETIC HIRE ME BUTTON
  ================================= */

  const hire=header.querySelector(".jwh-hire");

  hire.addEventListener("pointermove",function(e){

    if(reduced.matches || e.pointerType==="touch"){

      return;

    }

    const rect=hire.getBoundingClientRect();

    const x=e.clientX-rect.left-rect.width/2;

    const y=e.clientY-rect.top-rect.height/2;

    hire.style.transform=

      "translate("+x*.13+"px,"+y*.18+"px)";

  });

  hire.addEventListener("pointerleave",function(){

    hire.style.transform="translate(0,0)";

  });


  /* =================================
     BRAND — BACK TO TOP
  ================================= */

  header.querySelector(".jwh-brand")
    .addEventListener("click",function(e){

      if(location.pathname==="/"){

        e.preventDefault();

        setDropdown(false);
        setMobile(false);

        window.scrollTo({

          top:0,

          behavior:reduced.matches
            ? "auto"
            : "smooth"

        });

      }

    });

})();

