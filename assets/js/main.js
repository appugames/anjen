
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    })
  );
}

document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal animation
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Hero artwork movement
const art = document.querySelector(".hero-art");

if (
  art &&
  window.matchMedia("(pointer:fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  art.addEventListener("pointermove", event => {
    const rect = art.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    art.querySelector(".shape-blue").style.transform =
      `translate(${x * 18}px, ${y * 14}px) rotate(-28deg)`;

    art.querySelector(".shape-green").style.transform =
      `translate(${x * -14}px, ${y * -18}px) rotate(18deg)`;
  });

  art.addEventListener("pointerleave", () => {
    art.querySelector(".shape-blue").style.transform = "rotate(-28deg)";
    art.querySelector(".shape-green").style.transform = "rotate(18deg)";
  });
}

// =====================================
// MAGICAL PENCIL CURSOR
// =====================================

(() => {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!finePointer || reducedMotion) return;

  document.documentElement.classList.add("magical-cursor");

  // Create cartoon yellow pencil
  const brush = document.createElement("div");
  brush.className = "magic-pencil-cursor";
  brush.setAttribute("aria-hidden", "true");

  brush.innerHTML = `
    <svg viewBox="0 0 58 58" width="58" height="58">
      <defs>
        <linearGradient id="magicPencilBody"
          x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#d98a32"/>
          <stop offset=".48" stop-color="#ffd66b"/>
          <stop offset="1" stop-color="#f5b83f"/>
        </linearGradient>

        <linearGradient id="magicPencilEdge"
          x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff0b2"/>
          <stop offset="1" stop-color="#bd762d"/>
        </linearGradient>
      </defs>

      <!-- Pink eraser -->
      <path d="M39 8 Q43 4 48 9 L51 12 Q54 16 49 20 L45 23 L35 13 Z"
        fill="#ef8da1" stroke="#9e5364" stroke-width="1.1"/>

      <!-- Metal ferrule -->
      <path d="M32 16 L39 8 L49 18 L42 26 Z"
        fill="#c5cbd0" stroke="#7e8991" stroke-width="1"/>

      <path d="M34 15 L42 23 M38 11 L46 19"
        stroke="#f8fbfc" stroke-width="1.2"/>

      <!-- Yellow pencil shaft -->
      <path d="M10 42 L35 13 L44 22 L19 49 Z"
        fill="url(#magicPencilBody)"
        stroke="#9b6428" stroke-width="1.2"/>

      <path d="M14 40 L38 17"
        stroke="#fff0a8" stroke-width="1.5"/>

      <path d="M18 47 L43 19"
        stroke="#b9762c" stroke-width="1"/>

      <!-- Sharpened wooden tip -->
      <path d="M10 42 L19 49 L7 55 Q5 56 6 53 Z"
        fill="#e8c18b" stroke="#9c7448" stroke-width=".9"/>

      <!-- Graphite point -->
      <path d="M6 53 L7 55 L9 52 Z"
        fill="#343943"/>

      <path d="M10 43 L17 48"
        stroke="#fff0ce" stroke-width="1"/>
    </svg>
  `;

  document.body.appendChild(brush);

  // Magical particle colours
  const colors = [
    "#79c94f",
    "#69b8f0",
    "#f5c85d",
    "#f28caa",
    "#c5a0f5"
  ];

  let lastParticleAt = 0;
  let lastX = 0;
  let lastY = 0;
  let framePending = false;
  let pointerX = 0;
  let pointerY = 0;

  // Create paint particles and sparkles
  const createParticle = (x, y, sparkle = false) => {
    const particle = document.createElement("span");

    const color = colors[
      Math.floor(Math.random() * colors.length)
    ];

    const size = sparkle
      ? 9 + Math.random() * 7
      : 3 + Math.random() * 5;

    particle.className = sparkle
      ? "magic-particle is-sparkle"
      : "magic-particle";

    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    particle.style.setProperty("--particle-color", color);
    particle.style.setProperty("--particle-size", `${size}px`);

    particle.style.setProperty(
      "--particle-x",
      `${(Math.random() - 0.5) * 42}px`
    );

    particle.style.setProperty(
      "--particle-y",
      `${-12 - Math.random() * 34}px`
    );

    particle.style.setProperty(
      "--particle-life",
      `${sparkle ? 850 : 620 + Math.random() * 300}ms`
    );

    if (sparkle) {
      particle.textContent = Math.random() > 0.5 ? "✦" : "✧";
    }

    document.body.appendChild(particle);

    particle.addEventListener(
      "animationend",
      () => particle.remove(),
      { once: true }
    );
  };

  // Smooth pencil movement
  const moveBrush = () => {
    brush.style.transform =
      `translate3d(${pointerX - 6}px, ${pointerY - 53}px, 0) rotate(-8deg)`;

    framePending = false;
  };

  // Mouse movement and sparkle trail
  document.addEventListener("pointermove", event => {
    const target = event.target;

    const isTextField =
      target instanceof Element &&
      target.closest('input, textarea, [contenteditable="true"]');

    if (isTextField) {
      brush.classList.remove("is-visible");
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;

    brush.classList.add("is-visible");

    if (!framePending) {
      framePending = true;
      requestAnimationFrame(moveBrush);
    }

    const now = performance.now();

    const distance = Math.hypot(
      pointerX - lastX,
      pointerY - lastY
    );

    if (now - lastParticleAt > 24 && distance > 2) {
      createParticle(pointerX - 3, pointerY - 4, false);

      if (Math.random() > 0.72) {
        createParticle(pointerX + 3, pointerY - 7, true);
      }

      lastParticleAt = now;
      lastX = pointerX;
      lastY = pointerY;
    }
  }, { passive: true });

  // Sparkles when clicking
  document.addEventListener("pointerdown", event => {
    if (
      event.pointerType === "mouse" ||
      event.pointerType === "pen"
    ) {
      createParticle(event.clientX, event.clientY, true);

      createParticle(
        event.clientX + 5,
        event.clientY - 3,
        false
      );
    }
  }, { passive: true });

  // Hide pencil when leaving page
  document.addEventListener("pointerleave", () => {
    brush.classList.remove("is-visible");
  });

  document.addEventListener("pointerenter", () => {
    brush.classList.add("is-visible");
  });

})();
