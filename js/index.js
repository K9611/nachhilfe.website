function initializeLetterMotion() {
  const landing = document.querySelector(".landing-artwork");
  const artwork = landing?.querySelector(".hero-letters");
  const footer = document.querySelector(".footer-artwork");
  const footerStage = footer?.querySelector(".footer-motion");
  if (!artwork || !footerStage) return;

  const random = (min, max) => min + Math.random() * (max - min);
  const setPose = (letter, group, x, y, angle, size) => {
    letter.style.setProperty(`--${group}-x`, x);
    letter.style.setProperty(`--${group}-y`, y);
    letter.style.setProperty(`--${group}-angle`, angle);
    letter.style.setProperty(`--${group}-size`, size);
  };

  artwork.querySelectorAll(".hero-letter").forEach((letter) => {
    const varyMovement = () => {
      setPose(letter, "float", `${random(-2, 2)}px`, `${random(-6, -2)}px`,
        `${random(-3, 3)}deg`, random(1.025, 1.075));
      setPose(letter, "sway", `${random(-3, 3)}px`, `${random(-2, 3)}px`,
        `${random(-4, 4)}deg`, random(0.95, 1.025));
    };

    varyMovement();
    letter.addEventListener("animationiteration", varyMovement);
  });

  const footerLetters = artwork.cloneNode(true);
  const pile = [
    [42, 63, -24], [55, 37, 19], [49, 55, -22], [45, 70, 18], [36, 57, -12],
    [61, 43, 10], [46, 48, -19], [65, 69, -11], [58, 52, -29], [55, 72, 15],
  ];

  footerLetters.querySelectorAll(".hero-letter").forEach((letter, index) => {
    const origin = Number.parseFloat(letter.style.getPropertyValue("--letter-center"));
    const [x, y, angle] = pile[index];
    const varyPile = () => {
      setPose(letter, "pile", `${x - origin + random(-3, 3)}%`,
        `${y - 30 + random(-7, 7)}%`, `${angle + random(-12, 12)}deg`, random(0.72, 1));
    };

    varyPile();
    letter.addEventListener("animationiteration", varyPile);
  });
  footerStage.append(footerLetters);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.classList.toggle("motion-offscreen", !isIntersecting);
      });
    });
    observer.observe(landing);
    observer.observe(footer);
  }

  const toggles = document.querySelectorAll(".motion-toggle");
  toggles.forEach((button) => {
    button.addEventListener("click", () => {
      const paused = document.body.classList.toggle("motion-paused");
      toggles.forEach((toggle) => {
        toggle.setAttribute("aria-pressed", String(paused));
        toggle.title = paused ? "Animation fortsetzen" : "Animation pausieren";
      });
    });
  });
  document.body.classList.add("letter-motion-ready");
}

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector("#navbar");
  const sidebar = document.querySelector("#sidebar");

  const sidebarLinks = [...document.querySelectorAll("#sidebar .sidebar-link")];

  const sections = sidebarLinks
    .map((link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }))
    .filter((item) => item.section);

  const updateNavbar = () => {
    const scrolled = window.scrollY > 8;
    const pastLanding = window.scrollY >= window.innerHeight * 0.9;

    document.body.classList.toggle("has-scrolled", scrolled);
    navbar?.classList.toggle("is-compact", scrolled);
    sidebar?.classList.toggle("sidebar-open", pastLanding);
  };

  const updateActiveLink = () => {
    if (!sections.length) return;

    const activationPoint = window.innerHeight * 0.25;

    let activeSection = sections[0];

    sections.forEach((item) => {
      if (item.section.getBoundingClientRect().top <= activationPoint) {
        activeSection = item;
      }
    });

    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;

    if (atBottom) {
      activeSection = sections[sections.length - 1];
    }

    sections.forEach((item) => {
      const isActive = item === activeSection;

      item.link.classList.toggle("sidebar-link-active", isActive);

      if (isActive) {
        item.link.setAttribute("aria-current", "location");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  };

  const menuButton = document.querySelector(".navbar-btn-menu");
  const menuOverlay = document.querySelector("#menu-overlay");
  const menuLinks = document.querySelectorAll(".menu-link");
  const menuClose = document.querySelector(".menu-close");

  if (menuButton && menuOverlay instanceof HTMLDialogElement) {
    menuButton.addEventListener("click", () => {
      menuOverlay.showModal();
      menuButton.setAttribute("aria-expanded", "true");
    });

    menuOverlay.addEventListener("close", () => {
      menuButton.setAttribute("aria-expanded", String(menuOverlay.open));
    });

    menuOverlay.addEventListener("click", (event) => {
      if (event.target !== menuOverlay) return;

      const { left, right, top, bottom } = menuOverlay.getBoundingClientRect();
      const outside = event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom;
      if (outside) menuOverlay.close();
    });

    menuLinks.forEach((link) => {
      link.addEventListener("click", () => menuOverlay.close());
    });
    menuClose?.addEventListener("click", () => menuOverlay.close());
  }

  const currentYear = document.querySelector("#current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  window.addEventListener(
    "scroll",
    () => {
      updateNavbar();
      updateActiveLink();
    },
    { passive: true },
  );

  window.addEventListener("resize", () => {
    updateNavbar();
    updateActiveLink();
  });

  updateNavbar();
  updateActiveLink();
  initializeLetterMotion();
});
