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

  let sidebarTimeout;

  const updateNavbar = () => {
    const compact = window.scrollY >= window.innerHeight * 0.9;

    navbar?.classList.toggle("is-compact", compact);

    clearTimeout(sidebarTimeout);

    sidebarTimeout = setTimeout(() => {
      sidebar?.classList.toggle("sidebar-open", compact);
    }, 15);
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

  const toggleMenu = (open) => {
    if (!menuButton || !menuOverlay) return;

    menuOverlay.classList.toggle("menu-open", open);

    menuButton.setAttribute("aria-expanded", String(open));

    menuButton.setAttribute(
      "aria-label",
      open ? "Menü schließen" : "Menü öffnen",
    );

    menuOverlay.setAttribute("aria-hidden", String(!open));

    document.body.classList.toggle("menu-active", open);

    if (!open) {
      menuButton.focus();
    }
  };

  if (menuButton && menuOverlay) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuOverlay.classList.contains("menu-open");

      toggleMenu(!isOpen);
    });

    menuOverlay.addEventListener("click", (event) => {
      if (event.target === menuOverlay) {
        toggleMenu(false);
      }
    });

    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        toggleMenu(false);
      });
    });

    menuClose?.addEventListener("click", () => {
      toggleMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuOverlay.classList.contains("menu-open")
      ) {
        toggleMenu(false);
      }
    });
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
});
