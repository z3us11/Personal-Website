document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const indicator = document.getElementById("nav-indicator");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  function setIndicator(el, animate = true) {
    if (!el || !indicator) return;
    indicator.style.transition = animate
      ? "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1), height 0.35s cubic-bezier(0.4, 0, 0.2, 1)"
      : "none";
    indicator.style.width = `${el.offsetWidth}px`;
    indicator.style.height = `${el.offsetHeight}px`;
    indicator.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    if (!animate) {
      indicator.getBoundingClientRect();
    }
  }

  // Remember the previous page so the black background slides across on load
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const currentActive = document.querySelector(".nav-link.active");
      if (currentActive) {
        sessionStorage.setItem("prevNavPage", currentActive.dataset.page);
      }
    });
  });

  const activeLink = document.querySelector(".nav-link.active");
  const prevPage = sessionStorage.getItem("prevNavPage");
  const prevLink = prevPage ? document.querySelector(`.nav-link[data-page="${prevPage}"]`) : null;

  if (prevLink && activeLink && prevLink !== activeLink) {
    setIndicator(prevLink, false);
    requestAnimationFrame(() => setIndicator(activeLink, true));
  } else {
    setIndicator(activeLink, false);
  }
  sessionStorage.removeItem("prevNavPage");

  window.addEventListener("resize", () => {
    setIndicator(document.querySelector(".nav-link.active"), false);
  });

  // Mobile hamburger toggle
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      requestAnimationFrame(() => setIndicator(document.querySelector(".nav-link.active"), false));
    }
  });

  // Home page quick form feedback
  const quickForm = document.getElementById("quick-form");
  const quickNote = document.getElementById("quick-form-note");
  if (quickForm) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      quickNote.textContent = "Thanks! Your email has been received.";
      quickForm.reset();
    });
  }

  // Contact page form feedback
  const contactForm = document.getElementById("contact-form");
  const contactNote = document.getElementById("contact-form-note");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactNote.textContent = "Form submitted! Thank you for connecting.";
      contactForm.reset();
    });
    contactForm.addEventListener("reset", () => {
      contactNote.textContent = "";
    });
  }
});
