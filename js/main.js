(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelectorAll(".primary-nav a");

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.querySelector(".sr-only").textContent = open ? "Otwórz menu" : "Zamknij menu";
    document.body.classList.toggle("menu-open", !open);
  });

  navLinks.forEach((link) => link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.querySelector(".sr-only") && (menuButton.querySelector(".sr-only").textContent = "Otwórz menu");
    document.body.classList.remove("menu-open");
  }));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.querySelector(".sr-only") && (menuButton.querySelector(".sr-only").textContent = "Otwórz menu");
      document.body.classList.remove("menu-open");
      menuButton?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && document.body.classList.contains("menu-open")) {
      menuButton?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }
  });

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  document.querySelectorAll(".accordion details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
      if (!detail.open) return;
      document.querySelectorAll(".accordion details").forEach((other) => {
        if (other !== detail) other.open = false;
      });
    });
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
