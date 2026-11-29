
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
     INTERACTIVE WEBSITE BUILDER
  ===================================== */

  const canvas = $("#js-added-elements");

  let elementCount = 0;

  const elements = {

    heading: `
      <div class="js-added js-added-heading">
        Your next big idea.
      </div>
    `,

    image: `
      <div class="js-added js-added-image">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="3"/>
          <circle cx="8" cy="8" r="2"/>
          <path d="m3 17 6-6 5 5 3-3 4 4"/>
        </svg>
      </div>
    `,

    button: `
      <div class="js-added js-added-button">
        Explore your imagination ↗
      </div>
    `,

    layout: `
      <div class="js-added js-added-layout">
        <i></i><i></i>
      </div>
    `

  };

  $$("[data-add]").forEach(button => {

    button.addEventListener("click",()=>{

      if(elementCount >= 4){

        $("#js-builder-status").textContent =
          "Canvas full. Reset to build again.";

        return;

      }

      const type = button.dataset.add;

      canvas.insertAdjacentHTML("beforeend",elements[type]);

      elementCount++;

      $("#js-builder-status").textContent =
        elementCount + " element" +
        (elementCount === 1 ? "" : "s") +
        " added successfully.";

    });

  });

  $("#js-builder-reset").addEventListener("click",()=>{

    canvas.innerHTML = "";
    elementCount = 0;

    $("#js-builder-status").textContent =
      "Select an element to start building.";

  });


  /* =====================================
     DESIGN COMPARISON SLIDER
  ===================================== */

  const comparison = $("#js-comparison");
  const slider = $("#js-compare-slider");

  slider.addEventListener("input",()=>{

    comparison.style.setProperty(
      "--compare",
      slider.value + "%"
    );

  });


  /* =====================================
     INTERACTIVE CODE EDITOR
  ===================================== */

  const snippets = {

    html: [
      '<button class="experience">',
      '  Make something real.',
      '</button>'
    ],

    css: [
      '.experience {',
      '  background: #0066D9;',
      '  border-radius: 20px;',
      '  color: white;',
      '}'
    ],

    javascript: [
      'button.addEventListener("click", () => {',
      '  button.textContent = "It works!";',
      '});'
    ]

  };

  let currentLanguage = "html";

  function renderCode(language){

    const editor = $("#js-code-body");

    editor.replaceChildren();

    snippets[language].forEach((line,index)=>{

      const row = document.createElement("div");
      row.className = "js-code-line";

      const number = document.createElement("i");
      number.textContent = index + 1;

      const code = document.createElement("span");
      code.textContent = line;

      row.append(number,code);
      editor.appendChild(row);

    });

  }

  renderCode(currentLanguage);

  $$("[data-code]").forEach(button=>{

    button.addEventListener("click",()=>{

      $$("[data-code]").forEach(item=>{
        item.classList.remove("active");
      });

      button.classList.add("active");

      currentLanguage = button.dataset.code;

      renderCode(currentLanguage);

    });

  });

  $("#js-run-code").addEventListener("click",()=>{

    const output = $("#js-code-output");

    output.replaceChildren();

    const demo = document.createElement("button");

    demo.type = "button";
    demo.className = "js-executed-button";
    demo.textContent = "Make something real.";

    demo.addEventListener("click",()=>{

      demo.textContent = "It works! ✓";

      demo.style.background =
        "linear-gradient(135deg,#0066D9,#0085AD)";

    });

    output.appendChild(demo);

  });


  /* =====================================
     FUNCTIONAL DEMO CART
  ===================================== */

  let cartCount = 0;

  function updateCart(){

    $("#js-cart-count").textContent = cartCount;

    $("#js-cart-total").textContent =
      "$" + (cartCount * 24).toFixed(2);

    $("#js-cart-description").textContent =
      cartCount > 0
      ? "Everyday Tote × " + cartCount
      : "Your bag is empty.";

  }

  $("#js-add-cart").addEventListener("click",()=>{

    cartCount++;

    updateCart();

    $("#js-shop-hint").textContent =
      "Added successfully! " +
      cartCount +
      " item" +
      (cartCount === 1 ? "" : "s") +
      " in your demo bag.";

    const badge = $("#js-cart-count");

    if(badge.animate && !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches){

      badge.animate([
        {transform:"scale(1)"},
        {transform:"scale(1.5)"},
        {transform:"scale(1)"}
      ],{
        duration:350
      });

    }

  });

  $("#js-cart-toggle").addEventListener("click",()=>{

    const panel = $("#js-cart-panel");

    panel.hidden = !panel.hidden;

    $("#js-cart-toggle").setAttribute(
      "aria-expanded",
      String(!panel.hidden)
    );

  });

  $("#js-clear-cart").addEventListener("click",()=>{

    cartCount = 0;

    updateCart();

    $("#js-shop-hint").textContent =
      "Your demo bag has been cleared.";

  });


  /* =====================================
     RESPONSIVE DEVICE SWITCHER
  ===================================== */

  $$("[data-device]").forEach(button=>{

    button.addEventListener("click",()=>{

      $$("[data-device]").forEach(item=>{

        item.classList.remove("active");
        item.setAttribute("aria-pressed","false");

      });

      button.classList.add("active");
      button.setAttribute("aria-pressed","true");

      const device = button.dataset.device;

      $("#js-device").className = device;

      $("#js-device-label").textContent =
        device.charAt(0).toUpperCase() +
        device.slice(1) +
        " experience";

    });

  });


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

      $("#js-tool-description").textContent =
        button.dataset.tool +
        " — " +
        button.dataset.detail;

    });

  });

})();
