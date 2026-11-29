
(function () {

  const root = document.getElementById("jwb-work");

  if (!root || root.dataset.initialized) return;

  root.dataset.initialized = "true";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =========================================
     PROJECT DATABASE
  ========================================= */

  const projects = [

    {
      name: "Finspark Finance",
      brand: "finspark.",
      industry: "Finance & Technology",
      category: "business",
      url: "https://finspark.finance/",
      bg: "#102e31",
      glow: "#286c60",
      text: "#d5fff4"
    },

    {
      name: "10X Rising",
      brand: "10X RISING",
      industry: "Real Estate",
      category: "business",
      url: "https://10xrising.com/",
      bg: "#242722",
      glow: "#646b48",
      text: "#eee9d8"
    },

    {
      name: "Synovus Energy",
      brand: "synovus.",
      industry: "Energy & Business",
      category: "business",
      url: "https://synovusenergy.com/",
      bg: "#122c25",
      glow: "#2e7054",
      text: "#d6f5e4"
    },

    {
      name: "The Vista",
      brand: "THE VISTA",
      industry: "Website Development",
      category: "business",
      url: "https://thevista.one/",
      bg: "#25223c",
      glow: "#64559b",
      text: "#ece5ff"
    },

    {
      name: "Catersource",
      brand: "Catersource.",
      industry: "Food & Catering",
      category: "commerce",
      url: "https://catersourcetx.com/",
      bg: "#38231b",
      glow: "#a56639",
      text: "#ffead7"
    },

    {
      name: "Allora Eyewear",
      brand: "ALLORA",
      industry: "Eyewear & Lifestyle",
      category: "commerce",
      url: "https://alloraeyewear.com/",
      bg: "#bcb4a5",
      glow: "#f3e6cf",
      text: "#25221e"
    },

    {
      name: "Zediwear",
      brand: "ZEDIWEAR",
      industry: "Fashion E-commerce",
      category: "commerce",
      url: "https://zediwear.com/",
      bg: "#1a1a1a",
      glow: "#454545",
      text: "#ffffff"
    },

    {
      name: "Daniha",
      brand: "DANIHA",
      industry: "Fashion & E-commerce",
      category: "commerce",
      url: "https://daniha.shop/",
      bg: "#e0d8ca",
      glow: "#ffffff",
      text: "#24211e"
    },

    {
      name: "Dietitian Dur-e-Sameen",
      brand: "Dur-e-Sameen",
      industry: "Health & Personal Branding",
      category: "personal",
      url: "https://dietitianduresameen.com/",
      bg: "#263a2b",
      glow: "#64886a",
      text: "#e1f4d8"
    }

  ];

  const grid = root.querySelector("#jw-project-grid");
  const showButton = root.querySelector("#jw-show-all");

  let currentFilter = "all";
  let expanded = false;

  /* =========================================
     PROJECT CARD GENERATION
  ========================================= */

  function renderProjects() {

    let visibleProjects = projects.filter(function (project) {
      return currentFilter === "all" ||
             project.category === currentFilter;
    });

    if (currentFilter === "all" && !expanded) {

      const featuredOrder = [
        "10X Rising",
        "Catersource",
        "Zediwear"
      ];

      visibleProjects = featuredOrder.map(function (name) {
        return projects.find(function (project) {
          return project.name === name;
        });
      });

    }

    grid.querySelectorAll('iframe').forEach(f => { if(f._previewResize) f._previewResize.disconnect(); if(f._previewObserver) f._previewObserver.disconnect(); });
    grid.innerHTML = visibleProjects.map(function (project, index) {

      const projectNumber = String(
        projects.indexOf(project) + 1
      ).padStart(2, "0");

      const domain = new URL(project.url).hostname;

      return `
        <article
          class="jw-card jw-project"
          style="
            --project-bg:${project.bg};
            --project-glow:${project.glow};
            --project-text:${project.text};
            animation-delay:${Math.min(index * 65, 300)}ms;
          ">

          <div class="jw-project-visual jw-live-card">
            <div class="jw-mini-bar"><span>● ● ●</span><span>${domain}</span></div>
            <div class="jw-mini-screen">
              <span class="jw-project-brand">${project.brand}</span>
              <iframe title="${project.name} live preview" data-src="${project.url}" loading="lazy" tabindex="-1" referrerpolicy="strict-origin-when-cross-origin"></iframe>
              <a class="jw-mini-open" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.name}">Open website ↗</a>
            </div>
          </div>

          <div class="jw-project-info">

            <div>
              <h4>${project.name}</h4>
              <p>${project.industry}</p>
            </div>

            <a
              class="jw-project-link"
              href="${project.url}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open ${project.name}">
              ↗
            </a>

          </div>

        </article>
      `;

    }).join("");

    // Load only archive previews approaching the viewport.
    grid.querySelectorAll('.jw-mini-screen').forEach(function (screen) {
      const frame = screen.querySelector('iframe');
      function sizePreview() {
        const scale = screen.clientWidth / 1280;
        if (scale > 0) { frame.style.transform = 'scale(' + scale + ')'; frame.style.height = (screen.clientHeight / scale) + 'px'; }
      }
      sizePreview();
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(sizePreview); ro.observe(screen);
        frame._previewResize = ro;
      }
      function load() { frame.src = frame.dataset.src; }
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => { if (entries[0].isIntersecting) { io.disconnect(); load(); } }, {rootMargin:'100px'});
        io.observe(screen); frame._previewObserver = io;
      } else load();
    });

    showButton.style.display =
      currentFilter === "all" ? "flex" : "none";

    showButton.setAttribute(
      "aria-expanded",
      String(expanded)
    );

    showButton.querySelector("strong").textContent =
      expanded
        ? "Back to selected work."
        : "There's more to explore.";

    showButton.querySelector("small").textContent =
      expanded
        ? "Collapse project archive"
        : "Discover all 9 projects";

    /* Mouse-responsive card lighting */

    if (!reducedMotion) {

      grid.querySelectorAll(".jw-project-visual").forEach(function (card) {

        card.addEventListener("pointermove", function (event) {

          if (event.pointerType === "touch") return;

          const rect = card.getBoundingClientRect();

          const x = (event.clientX - rect.left) / rect.width * 100;
          const y = (event.clientY - rect.top) / rect.height * 100;

          card.style.setProperty("--mx", x + "%");
          card.style.setProperty("--my", y + "%");

        });

        card.addEventListener("pointerleave", function () {
          card.style.setProperty("--mx", "50%");
          card.style.setProperty("--my", "50%");
        });

      });

    }

  }

  renderProjects();

  /* =========================================
     CATEGORY FILTERS
  ========================================= */

  root.querySelectorAll(".jw-filter").forEach(function (button) {

    button.addEventListener("click", function () {

      root.querySelectorAll(".jw-filter").forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      currentFilter = button.dataset.filter;

      renderProjects();

    });

  });

  /* EXPAND / COLLAPSE */

  showButton.addEventListener("click", function () {

    expanded = !expanded;

    renderProjects();

    if (!expanded) {
      root.querySelector(".jw-gallery-header").scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }

  });

  /* =========================================
     FEATURED WEBSITE PREVIEW
  ========================================= */

  const featured = root.querySelector('.jw-featured');
  const screen = featured.querySelector('.jw-browser-screen');
  const template = screen.firstElementChild.cloneNode(true);
  const descriptions = [
    'A digital experience for financial services, built around clarity and customer enquiries.',
    'A digital presence for real estate, designed around property discovery and enquiries.',
    'A business website presenting energy services and company information.',
    'A digital experience focused on website development and online presence.',
    'A catering website presenting food services and customer enquiries.',
    'An eyewear shopping experience focused on products and lifestyle.',
    'A fashion storefront designed around product discovery and shopping.',
    'An online fashion destination for discovering and shopping collections.',
    'A personal brand website focused on nutrition and health services.'
  ];
  let active = 0, timer, hovered = false, focused = false, visible = true, preview = false, paused = reducedMotion;
  const controls = document.createElement('div');
  controls.className = 'jw-rotation-controls';
  controls.innerHTML = '<button type="button" aria-label="Previous project">‹</button><button type="button" aria-label="Pause rotation">Ⅱ</button><button type="button" aria-label="Next project">›</button>';
  featured.querySelector('.jw-card-top').append(controls);
  const [prev, pause, next] = controls.children;
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hovered && !focused && visible && !preview && !document.hidden && root.isConnected) timer = setTimeout(() => render(active + 1), 3000);
  }
  function render(index) {
    active = (index + projects.length) % projects.length;
    preview = false;
    const p = projects[active], n = String(active + 1).padStart(2,'0');
    featured.querySelector('.jw-index').textContent = n + ' / ' + String(projects.length).padStart(2,'0');
    featured.querySelector('.jw-eyebrow').textContent = p.industry.toUpperCase();
    const heading = featured.querySelector('h3');
    const dot = document.createElement('span'); dot.textContent = '.';
    heading.replaceChildren(document.createTextNode(p.name), dot);
    featured.querySelector('.jw-feature-text p').textContent = descriptions[active];
    const address = featured.querySelector('.jw-address');
    address.replaceChildren(address.querySelector('svg'), document.createTextNode(new URL(p.url).hostname));
    const placeholder = template.cloneNode(true);
    placeholder.querySelector('.jw-preview-label').textContent = 'PROJECT ' + n + ' — ' + p.industry.toUpperCase();
    placeholder.querySelector('strong').textContent = p.brand;
    const button = placeholder.querySelector('.jw-load-preview'); button.dataset.preview = p.url;
    screen.replaceChildren(placeholder);
    const pills = featured.querySelector('.jw-pills');
    pills.replaceChildren(...[p.industry, p.category === 'commerce' ? 'E-commerce' : 'Website', 'Web Development'].map(t => { const el = document.createElement('span'); el.textContent = t; return el; }));
    const link = featured.querySelector('.jw-round-link'); link.href = p.url; link.setAttribute('aria-label','Visit ' + p.name);
    if (!paused && !reducedMotion && featured.querySelector('.jw-feature-content').animate) featured.querySelector('.jw-feature-content').animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'ease-out'});
    schedule();
  }
  featured.addEventListener('click', e => {
    const button = e.target.closest('.jw-load-preview');
    if (!button) return;
    if (paused) { window.open(projects[active].url, '_blank', 'noopener,noreferrer'); return; }
    preview = true; schedule();
    const p = projects[active], iframe = document.createElement('iframe');
    iframe.src = p.url; iframe.title = p.name + ' live website preview'; iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    const fallback = document.createElement('a'); fallback.href = p.url; fallback.target = '_blank'; fallback.rel = 'noopener noreferrer'; fallback.textContent = 'Open website ↗';
    const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Close preview ×'; close.onclick = () => render(active);
    const bar = document.createElement('div'); bar.className = 'jw-preview-actions'; bar.append(close, fallback);
    screen.replaceChildren(iframe, bar); close.focus();
  });
  prev.onclick = () => render(active - 1); next.onclick = () => render(active + 1);
  let frozenAnimations = [];
  function syncPause(){
    featured.classList.toggle('jw-motion-paused', paused);
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Resume animations' : 'Pause animations');
    pause.setAttribute('aria-pressed', String(paused));
    if (paused) {
      frozenAnimations = (featured.getAnimations ? featured.getAnimations({subtree:true}) : []).filter(a => a.playState === 'running' && !(typeof CSSAnimation !== 'undefined' && a instanceof CSSAnimation));
      frozenAnimations.forEach(a => a.pause());
      if (preview) render(active);
    } else {
      frozenAnimations.forEach(a => { if (a.playState === 'paused') a.play(); });
      frozenAnimations = [];
    }
  }
  pause.onclick = () => { paused = !paused; syncPause(); schedule(); }; syncPause();
  featured.addEventListener('pointerenter', e => { if(e.pointerType !== 'touch'){hovered = true; schedule();} });
  featured.addEventListener('pointerleave', () => {hovered = false; schedule();});
  featured.addEventListener('focusin', () => {focused = !controls.contains(document.activeElement); schedule();});
  featured.addEventListener('focusout', e => {focused = featured.contains(e.relatedTarget) && !controls.contains(e.relatedTarget); schedule();});
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => {visible = entries[0].isIntersecting; schedule();}); observer.observe(featured); }
  render(0);

  /* =========================================
     ANIMATED COUNTER
  ========================================= */

  const counter = root.querySelector(".jw-counter");

  if (!reducedMotion && "IntersectionObserver" in window) {

    counter.textContent = "00";

    const counterObserver = new IntersectionObserver(function (entries) {

      entries.forEach(function (entry) {

        if (!entry.isIntersecting) return;

        const target = Number(counter.dataset.count);
        const duration = 1100;
        const start = performance.now();

        function animateCounter(now) {

          const progress = Math.min(
            (now - start) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 3);

          counter.textContent = String(
            Math.round(target * eased)
          ).padStart(2, "0");

          if (progress < 1) {
            requestAnimationFrame(animateCounter);
          }

        }

        requestAnimationFrame(animateCounter);
        counterObserver.disconnect();

      });

    }, { threshold: .4 });

    counterObserver.observe(counter);

  }

  /* =========================================
     INTELLIGENT DARK / LIGHT MODE
  ========================================= */

  function syncTheme() {

    const themeNodes = [
      document.documentElement,
      document.body
    ];

    let parent = root.parentElement;

    while (parent) {
      themeNodes.push(parent);
      parent = parent.parentElement;
    }

    const explicitDark = themeNodes.some(function (element) {

      return element.classList.contains("dark") ||
             element.classList.contains("dark-mode") ||
             element.classList.contains("is-dark") ||
             element.classList.contains("jwb-dark") ||
             element.getAttribute("data-theme") === "dark" ||
             element.getAttribute("data-mode") === "dark";

    });

    let darkBackground = false;

    let node = root.parentElement;

    while (node) {

      const background = getComputedStyle(node).backgroundColor;
      const values = background.match(/[\d.]+/g);

      if (values && values.length >= 3) {

        const alpha = values.length > 3
          ? Number(values[3])
          : 1;

        if (alpha > .85) {

          const brightness =
            Number(values[0]) * .299 +
            Number(values[1]) * .587 +
            Number(values[2]) * .114;

          darkBackground = brightness < 115;

          break;

        }

      }

      node = node.parentElement;

    }

    root.classList.toggle(
      "jw-dark",
      explicitDark || darkBackground
    );

  }

  syncTheme();

  const themeObserver = new MutationObserver(syncTheme);

  let themeParent = root.parentElement;

  while (themeParent) {

    themeObserver.observe(themeParent, {
      attributes: true,
      attributeFilter: [
        "class",
        "style",
        "data-theme",
        "data-mode"
      ]
    });

    themeParent = themeParent.parentElement;

  }

  /* =========================================
     LOAD THREE.JS ONLY WHEN NEEDED
  ========================================= */

  const globeContainer = root.querySelector("#jw-globe");

  function loadThree() {

    if (window.THREE) {
      initializeGlobe();
      return;
    }

    const script = document.createElement("script");

    script.src =
      "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";

    script.onload = initializeGlobe;

    script.onerror = function () {
      root.querySelector(".jw-globe-hint").style.display = "none";
    };

    document.head.appendChild(script);

  }

  /* =========================================
     INTERACTIVE 3D GLOBE
  ========================================= */

  function initializeGlobe() {

    if (!window.THREE) return;

    const THREE = window.THREE;

    let renderer;

    try {

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power"
      });

    } catch (error) {

      root.querySelector(".jw-globe-hint").style.display = "none";
      return;

    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      1,
      .1,
      100
    );

    camera.position.set(0, 0, 5.5);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.6)
    );

    renderer.setClearColor(0x000000, 0);

    globeContainer.appendChild(renderer.domElement);

    globeContainer.parentElement.classList.add(
      "jw-globe-ready"
    );

    const globe = new THREE.Group();

    scene.add(globe);

    globe.rotation.x = .12;
    globe.rotation.y = -.9;

    const radius = 1.28;

    /* Translucent sphere */

    const sphere = new THREE.Mesh(

      new THREE.SphereGeometry(radius, 48, 32),

      new THREE.MeshBasicMaterial({
        color: 0x159c91,
        transparent: true,
        opacity: .055
      })

    );

    globe.add(sphere);

    /* Latitude and longitude lines */

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x24b5a6,
      transparent: true,
      opacity: .24
    });

    function pointOnGlobe(lat, lon, r) {

      const latitude = lat * Math.PI / 180;
      const longitude = lon * Math.PI / 180;

      return new THREE.Vector3(
        r * Math.cos(latitude) * Math.cos(longitude),
        r * Math.sin(latitude),
        -r * Math.cos(latitude) * Math.sin(longitude)
      );

    }

    for (let lat = -75; lat <= 75; lat += 15) {

      const points = [];

      for (let lon = 0; lon <= 360; lon += 4) {
        points.push(pointOnGlobe(lat, lon, radius));
      }

      globe.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          lineMaterial
        )
      );

    }

    for (let lon = 0; lon < 360; lon += 20) {

      const points = [];

      for (let lat = -90; lat <= 90; lat += 3) {
        points.push(pointOnGlobe(lat, lon, radius));
      }

      globe.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          lineMaterial
        )
      );

    }

    /* Optional geographic texture */

    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(

      "https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-dark.jpg",

      function (texture) {

        texture.colorSpace = THREE.SRGBColorSpace;

        const earth = new THREE.Mesh(

          new THREE.SphereGeometry(radius - .008, 48, 32),

          new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: .65
          })

        );

        earth.rotation.y = Math.PI;

        globe.add(earth);

      },

      undefined,

      function () {
        /* Wireframe remains functional if texture fails. */
      }

    );

    /* Pakistan connection origin */

    const origin = pointOnGlobe(
      33.6,
      73.0,
      radius + .015
    );

    /* Illustrative international market locations */

    const locations = [
      { lat: 51.5, lon: -.12 },
      { lat: 30.27, lon: -97.74 },
      { lat: 9.08, lon: 8.67 },
      { lat: 39.0, lon: 35.0 },
      { lat: -25.27, lon: 133.77 }
    ];

    const markerMaterial = new THREE.MeshBasicMaterial({
      color: 0x73ffe0
    });

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: 0x20c7b0,
      transparent: true,
      opacity: .15
    });

    const halos = [];

    function createMarker(position) {

      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(.026, 12, 12),
        markerMaterial
      );

      marker.position.copy(position);

      globe.add(marker);

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(.062, 12, 12),
        haloMaterial
      );

      halo.position.copy(position);

      globe.add(halo);

      halos.push(halo);

    }

    createMarker(origin);

    locations.forEach(function (location) {

      const destination = pointOnGlobe(
        location.lat,
        location.lon,
        radius + .015
      );

      createMarker(destination);

      const points = [];

      const start = origin.clone().normalize();
      const end = destination.clone().normalize();

      const angle = start.angleTo(end);

      for (let i = 0; i <= 60; i++) {

        const t = i / 60;

        const direction = start.clone()
          .multiplyScalar(
            Math.sin((1 - t) * angle) / Math.sin(angle)
          )
          .add(
            end.clone().multiplyScalar(
              Math.sin(t * angle) / Math.sin(angle)
            )
          )
          .normalize();

        const altitude =
          Math.sin(Math.PI * t) * .35;

        points.push(
          direction.multiplyScalar(radius + altitude)
        );

      }

      const arc = new THREE.Line(

        new THREE.BufferGeometry().setFromPoints(points),

        new THREE.LineBasicMaterial({
          color: 0x65efd2,
          transparent: true,
          opacity: .65
        })

      );

      globe.add(arc);

    });

    /* Mouse and touch interaction */

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotationX = globe.rotation.x;
    let targetRotationY = globe.rotation.y;

    globeContainer.addEventListener("pointerdown", function (event) {

      dragging = true;

      lastX = event.clientX;
      lastY = event.clientY;

      globeContainer.setPointerCapture(event.pointerId);

    });

    globeContainer.addEventListener("pointermove", function (event) {

      if (!dragging) return;

      targetRotationY += (event.clientX - lastX) * .008;
      targetRotationX += (event.clientY - lastY) * .006;

      targetRotationX = Math.max(
        -1.1,
        Math.min(1.1, targetRotationX)
      );

      lastX = event.clientX;
      lastY = event.clientY;

    });

    function stopDragging() {
      dragging = false;
    }

    globeContainer.addEventListener("pointerup", stopDragging);
    globeContainer.addEventListener("pointercancel", stopDragging);
    globeContainer.addEventListener("lostpointercapture", stopDragging);

    /* Responsive renderer */

    function resizeGlobe() {

      const width = globeContainer.clientWidth;
      const height = globeContainer.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.position.z = width < height
        ? 5.5 * height / width
        : 5.5;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height);

      renderer.render(scene, camera);

    }

    resizeGlobe();

    if ("ResizeObserver" in window) {

      const resizeObserver = new ResizeObserver(resizeGlobe);

      resizeObserver.observe(globeContainer);

    } else {

      window.addEventListener("resize", resizeGlobe);

    }

    /* Pause animation when outside viewport */

    let visible = true;

    if ("IntersectionObserver" in window) {

      const visibilityObserver = new IntersectionObserver(
        function (entries) {

          visible = entries[0].isIntersecting;

        },
        { threshold: .01 }
      );

      visibilityObserver.observe(globeContainer);

    }

    let previousTime = performance.now();

    function animate(now) {

      if (!root.isConnected) {

        renderer.dispose();
        return;

      }

      requestAnimationFrame(animate);

      const delta = Math.min(
        (now - previousTime) / 1000,
        .05
      );

      previousTime = now;

      if (!visible || document.hidden) return;

      if (!dragging && !reducedMotion) {
        targetRotationY += delta * .15;
      }

      globe.rotation.x +=
        (targetRotationX - globe.rotation.x) * .09;

      globe.rotation.y +=
        (targetRotationY - globe.rotation.y) * .09;

      if (!reducedMotion) {

        halos.forEach(function (halo, index) {

          const scale =
            1 + Math.sin(now * .002 + index) * .25;

          halo.scale.setScalar(scale);

        });

      }

      renderer.render(scene, camera);

    }

    requestAnimationFrame(animate);

  }

  /* Lazy initialize globe */

  if ("IntersectionObserver" in window) {

    const globeObserver = new IntersectionObserver(
      function (entries) {

        if (entries[0].isIntersecting) {

          loadThree();

          globeObserver.disconnect();

        }

      },
      { rootMargin: "150px" }
    );

    globeObserver.observe(globeContainer);

  } else {

    loadThree();

  }

})();
