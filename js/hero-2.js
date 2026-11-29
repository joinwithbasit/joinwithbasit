

(function(){

  const hero=document.getElementById("jwb-hero-v3");

  if(!hero) return;

  const portrait=hero.querySelector(".jh-portrait");

  if(!portrait || portrait.dataset.glassReady) return;

  portrait.dataset.glassReady="true";

  const background=portrait.querySelector(
    ".jh-portrait-background"
  );

  const title=portrait.querySelector(
    ".jh-portrait-type"
  );

  if(title){

    title.textContent="CREATE.";

  }


  /* Remove excess old orbital rings */

  portrait.querySelectorAll(".jh-orbit")
    .forEach(function(ring){

      ring.remove();

    });


  /* Add subtle 3D orbital element */

  if(background){

    background.insertAdjacentHTML(
      "beforeend",
      `
      <div class="jh-3d-orbit" aria-hidden="true">
        <div class="jh-orbit-ring"></div>
      </div>
      `
    );

  }


  /* Add floating glass elements */

  portrait.insertAdjacentHTML(
    "beforeend",
    `

    <div class="jh-float-anchor jh-float-left"
         aria-hidden="true">

      <div class="jh-glass-chip">

        <div class="jh-glass-icon">

          <svg viewBox="0 0 24 24">
            <path d="m8 6-6 6 6 6"/>
            <path d="m16 6 6 6-6 6"/>
            <path d="m14 4-4 16"/>
          </svg>

        </div>

        <div class="jh-glass-copy">

          <small>THINK IN</small>
          <strong>Code.</strong>

        </div>

      </div>

    </div>


    <div class="jh-float-anchor jh-float-right"
         aria-hidden="true">

      <div class="jh-glass-chip">

        <div class="jh-glass-icon">

          <svg viewBox="0 0 24 24">

            <path d="
              M12 2
              Q12 12 22 12
              Q12 12 12 22
              Q12 12 2 12
              Q12 12 12 2
            "/>

          </svg>

        </div>

        <div class="jh-glass-copy">

          <small>FEEL IN</small>
          <strong>Design.</strong>

        </div>

      </div>

    </div>


    <div class="jh-explore-hint"
         aria-hidden="true">

      <svg viewBox="0 0 24 24">

        <path d="
          M4 3
          20 12
          13 14
          10 21
          4 3Z
        "/>

      </svg>

      Move to explore

    </div>

    `
  );


  /* Refine caption */

  const caption=portrait.querySelector(
    ".jh-portrait-caption"
  );

  if(caption){

    caption.innerHTML=`

      <span class="jh-caption-line"></span>

      <strong>Powered by curiosity.</strong>

      <small>Designer. Developer. Human.</small>

    `;

  }


  /* =================================
     MULTI-LAYER 3D PARALLAX
  ================================= */

  const reduced=window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let frame=null;

  portrait.addEventListener(
    "pointermove",
    function(e){

      if(
        reduced.matches ||
        e.pointerType==="touch"
      ) return;

      const rect=portrait.getBoundingClientRect();

      const x=
        ((e.clientX-rect.left)/rect.width-.5)*2;

      const y=
        ((e.clientY-rect.top)/rect.height-.5)*2;

      if(frame){

        cancelAnimationFrame(frame);

      }

      frame=requestAnimationFrame(function(){

        portrait.style.setProperty(
          "--px",
          x.toFixed(3)
        );

        portrait.style.setProperty(
          "--py",
          y.toFixed(3)
        );

      });

    }
  );


  portrait.addEventListener(
    "pointerleave",
    function(){

      if(frame){

        cancelAnimationFrame(frame);

      }

      portrait.style.setProperty("--px","0");
      portrait.style.setProperty("--py","0");

    }
  );

})();

