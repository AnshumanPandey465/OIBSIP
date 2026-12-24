/**
 * Anshuman Pandey - Personal Portfolio Script
 * Oasis Infobyte (OIBSIP) - Web Development Level 1, Task 2
 * Handles mobile menu toggle, active section link highlighting,
 * and frontend-only contact form demo validation.
 */

(function () {
  "use strict";

  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // 1. Mobile navigation menu toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // 2. Highlight active nav link as user scrolls through sections
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute("href") === "#" + activeId;
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // 3. Frontend-only contact form demo validation (no backend)
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameValue = document.getElementById("contact-name").value.trim();
      const emailValue = document.getElementById("contact-email").value.trim();
      const messageValue = document.getElementById("contact-message").value.trim();

      formStatus.classList.remove("success", "error");

      if (!nameValue || !emailValue || !messageValue) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        formStatus.classList.add("error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailValue)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("error");
        return;
      }

      formStatus.textContent =
        "Demo validation passed! Note: No message was actually sent because this portfolio has no backend server.";
      formStatus.classList.add("success");
      contactForm.reset();
    });
  }
})();
