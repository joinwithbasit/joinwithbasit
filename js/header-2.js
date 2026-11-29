

(function () {

    "use strict";

    if (window.jwbNightUniverseReady) return;

    window.jwbNightUniverseReady = true;

    function initializeNightSky() {

        const root = document.documentElement;

        const canvas = document.createElement("canvas");

        canvas.id = "jwb-night-universe";

        canvas.setAttribute("aria-hidden", "true");

        document.body.appendChild(canvas);

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        let width = 0;
        let height = 0;

        let stars = [];
        let shootingStars = [];

        let animationFrame = null;
        let shootingTimer = null;
        let stopTimer = null;

        let dark = false;
        let lastFrame = 0;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const random = (min, max) =>
            Math.random() * (max - min) + min;


        /* =================================
           GENERATE NATURAL STAR FIELD
        ================================= */

        function createStars() {

            stars = [];

            const mobile = width < 768;

            const count = mobile
                ? 75
                : Math.min(
                    230,
                    Math.max(
                        120,
                        Math.floor(width * height / 8500)
                    )
                );

            for (let i = 0; i < count; i++) {

                const bright = Math.random() > 0.86;

                stars.push({

                    x: Math.random() * width,
                    y: Math.random() * height,

                    radius: bright
                        ? random(1.1, 1.8)
                        : random(0.35, 0.95),

                    phase: random(0, Math.PI * 2),

                    speed: random(0.0005, 0.0015),

                    brightness: bright
                        ? random(0.75, 1)
                        : random(0.35, 0.75),

                    glow: bright
                        ? random(9, 16)
                        : random(3, 7),

                    bright: bright,

                    color: Math.random() > 0.5
                        ? "205,228,255"
                        : "255,255,255"

                });

            }

        }


        /* =================================
           RESPONSIVE FULL SCREEN CANVAS
        ================================= */

        function resize() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(
                dpr, 0, 0, dpr, 0, 0
            );

            createStars();

            if (dark && reducedMotion.matches) {

                drawStars(performance.now());

            }

        }


        /* =================================
           NATURAL GLOWING STARS
        ================================= */

        function drawStars(time) {

            ctx.clearRect(0, 0, width, height);

            stars.forEach(star => {

                const wave = (

                    Math.sin(
                        time * star.speed + star.phase
                    ) + 1

                ) / 2;

                const pulse = Math.pow(wave, 1.7);

                const opacity = Math.min(

                    1,

                    star.brightness *
                    (0.18 + pulse * 1.15)

                );

                const radius = star.radius *
                    (0.8 + pulse * 0.25);


                /* Soft atmospheric halo */

                if (star.bright) {

                    const haloRadius =
                        star.glow * (0.6 + pulse * 0.6);

                    const halo = ctx.createRadialGradient(

                        star.x,
                        star.y,
                        0,

                        star.x,
                        star.y,
                        haloRadius

                    );

                    halo.addColorStop(

                        0,

                        `rgba(125,190,255,${opacity * 0.25})`

                    );

                    halo.addColorStop(

                        0.35,

                        `rgba(110,175,255,${opacity * 0.09})`

                    );

                    halo.addColorStop(

                        1,

                        "rgba(110,175,255,0)"

                    );

                    ctx.fillStyle = halo;

                    ctx.beginPath();

                    ctx.arc(

                        star.x,
                        star.y,
                        haloRadius,
                        0,
                        Math.PI * 2

                    );

                    ctx.fill();

                }


                /* Bright luminous star core */

                ctx.save();

                ctx.beginPath();

                ctx.arc(

                    star.x,
                    star.y,
                    radius,
                    0,
                    Math.PI * 2

                );

                ctx.fillStyle =

                    `rgba(${star.color},${opacity})`;

                ctx.shadowBlur =

                    star.glow * pulse;

                ctx.shadowColor =

                    `rgba(150,205,255,${opacity})`;

                ctx.fill();

                ctx.restore();


                /* Rare subtle star diffraction */

                if (star.bright && pulse > 0.88) {

                    const ray = radius * 2.8;

                    ctx.save();

                    ctx.strokeStyle =

                        `rgba(210,235,255,${opacity * 0.32})`;

                    ctx.lineWidth = 0.5;

                    ctx.beginPath();

                    ctx.moveTo(star.x - ray, star.y);
                    ctx.lineTo(star.x + ray, star.y);

                    ctx.moveTo(star.x, star.y - ray);
                    ctx.lineTo(star.x, star.y + ray);

                    ctx.stroke();

                    ctx.restore();

                }

            });

        }


        /* =================================
           RANDOM SHOOTING STARS
        ================================= */

        function createShootingStar() {

            const direction =
                Math.random() > 0.5 ? 1 : -1;

            shootingStars.push({

                x: random(width * 0.1, width * 0.9),

                y: random(-40, height * 0.4),

                direction: direction,

                speed: random(550, 850),

                angle: random(25, 45) * Math.PI / 180,

                length: random(90, 160),

                duration: random(1100, 1700),

                start: performance.now()

            });

        }

        function scheduleShootingStar() {

            clearTimeout(shootingTimer);

            if (!dark || reducedMotion.matches) return;

            shootingTimer = setTimeout(() => {

                if (dark && !document.hidden) {

                    createShootingStar();

                }

                scheduleShootingStar();

            }, random(9000, 23000));

        }


        function drawShootingStars(time) {

            shootingStars = shootingStars.filter(star => {

                const elapsed = time - star.start;

                const progress = elapsed / star.duration;

                if (progress >= 1) return false;

                const distance =

                    star.speed * elapsed / 1000;

                const dx =

                    Math.cos(star.angle) * star.direction;

                const dy = Math.sin(star.angle);

                const x = star.x + dx * distance;

                const y = star.y + dy * distance;

                const tailX = x - dx * star.length;

                const tailY = y - dy * star.length;

                const opacity =

                    Math.min(progress * 5, 1) *

                    Math.min((1 - progress) * 4, 1);


                const gradient = ctx.createLinearGradient(

                    tailX,
                    tailY,
                    x,
                    y

                );

                gradient.addColorStop(

                    0,
                    "rgba(150,200,255,0)"

                );

                gradient.addColorStop(

                    0.6,
                    `rgba(150,205,255,${opacity * 0.3})`

                );

                gradient.addColorStop(

                    1,
                    `rgba(255,255,255,${opacity})`

                );

                ctx.save();

                ctx.beginPath();

                ctx.moveTo(tailX, tailY);
                ctx.lineTo(x, y);

                ctx.strokeStyle = gradient;

                ctx.lineWidth = 1.5;

                ctx.shadowBlur = 14;

                ctx.shadowColor = "#9ed4ff";

                ctx.stroke();


                /* Glowing shooting star head */

                ctx.beginPath();

                ctx.arc(x, y, 1.5, 0, Math.PI * 2);

                ctx.fillStyle =

                    `rgba(255,255,255,${opacity})`;

                ctx.fill();

                ctx.restore();

                return true;

            });

        }


        /* =================================
           OPTIMIZED ANIMATION LOOP
        ================================= */

        function animate(time) {

            animationFrame = null;

            if (!dark || document.hidden) return;

            animationFrame = requestAnimationFrame(animate);

            /* Limit to approximately 30 FPS */

            if (time - lastFrame < 33) return;

            lastFrame = time;

            drawStars(time);

            drawShootingStars(time);

        }


        function stopAnimation() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }

            clearTimeout(shootingTimer);

            shootingStars = [];

        }


        /* =================================
           EXISTING DARK MODE INTEGRATION
        ================================= */

        function syncTheme() {

            const nextDark =

                root.getAttribute("data-theme") === "dark";

            if (nextDark === dark) return;

            dark = nextDark;

            clearTimeout(stopTimer);

            if (dark) {

                drawStars(performance.now());

                if (!reducedMotion.matches) {

                    if (animationFrame === null) {

                        animationFrame =

                            requestAnimationFrame(animate);

                    }

                    scheduleShootingStar();

                }

            } else {

                stopAnimation();

                /* Let the stars fade naturally */

                stopTimer = setTimeout(() => {

                    if (!dark) {

                        ctx.clearRect(

                            0, 0, width, height

                        );

                    }

                }, 1600);

            }

        }


        /* Watch existing theme controller */

        const observer = new MutationObserver(syncTheme);

        observer.observe(root, {

            attributes: true,

            attributeFilter: ["data-theme"]

        });


        /* Pause when browser tab is inactive */

        document.addEventListener(

            "visibilitychange",

            function () {

                if (document.hidden) {

                    stopAnimation();

                } else if (dark) {

                    if (!reducedMotion.matches) {

                        if (animationFrame === null) {

                            animationFrame =

                                requestAnimationFrame(animate);

                        }

                        scheduleShootingStar();

                    }

                }

            }

        );


        reducedMotion.addEventListener("change", () => {

            stopAnimation();

            if (!dark) return;

            drawStars(performance.now());

            if (!reducedMotion.matches) {

                animationFrame = requestAnimationFrame(animate);

                scheduleShootingStar();

            }

        });


        window.addEventListener(

            "resize",

            resize,

            { passive: true }

        );


        resize();

        syncTheme();

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeNightSky,

            { once: true }

        );

    } else {

        initializeNightSky();

    }

})();

