
(function(){

  const root = document.getElementById("jwb-skills");

  if(!root || root.dataset.initialized) return;

  root.dataset.initialized = "true";

  const $ = selector => root.querySelector(selector);
  const $$ = selector => root.querySelectorAll(selector);


  /* =====================================
     DARK / LIGHT MODE SYNCHRONIZATION
  ===================================== */

  function syncTheme(){

    const workSection = document.getElementById("jwb-work");

    if(workSection){

      const workColor = getComputedStyle(workSection)
        .getPropertyValue("--jw-text")
        .trim()
        .toLowerCase();

      const dark =
        workSection.classList.contains("jw-dark") ||
        workColor === "#eaf3ff" ||
        workColor === "#f1f3f5";

      root.classList.toggle("js-dark",dark);

      return;

    }

    let dark = false;
    let node = root.parentElement;

    while(node){

      if(
        node.classList.contains("dark") ||
        node.classList.contains("dark-mode") ||
        node.classList.contains("is-dark") ||
        node.getAttribute("data-theme") === "dark" ||
        node.getAttribute("data-mode") === "dark"
      ){

        dark = true;
        break;

      }

      node = node.parentElement;

    }

    root.classList.toggle("js-dark",dark);

  }

  syncTheme();

  const themeObserver = new MutationObserver(syncTheme);

  let parent = root.parentElement;

  while(parent){

    themeObserver.observe(parent,{
      attributes:true,
      attributeFilter:["class","style","data-theme","data-mode"]
    });

    parent = parent.parentElement;

  }

  const workSection = document.getElementById("jwb-work");

  if(workSection){

    themeObserver.observe(workSection,{
      attributes:true,
      attributeFilter:["class","style"]
    });

  }


  /* =====================================
     TECHNOLOGY EXPLORER
  ===================================== */

  $$("[data-tool]").forEach(button=>{

    button.addEventListener("click",()=>{

      $$("[data-tool]").forEach(item=>{

        item.classList.remove("active");
        item.setAttribute("aria-pressed","false");

      });

      button.classList.add("active");
      button.setAttribute("aria-pressed","true");

      const description = $("#js-tool-description");
      description.querySelector("strong").textContent = button.dataset.tool;
      description.querySelector("span").textContent = button.dataset.detail;

    });

  });

})();
