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
    document.body.classList.toggle("past-landing", pastLanding);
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
});
