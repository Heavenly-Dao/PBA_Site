// Shared mobile navigation toggle (used on all pages)
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Home page: Course filter buttons
const courseButtons = document.querySelectorAll("[data-course-filter]");
const courseCards = document.querySelectorAll("#course-grid .course-card");

if (courseButtons.length && courseCards.length) {
  courseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-course-filter");

      courseButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      courseCards.forEach((card) => {
        const match =
          value === "all" || card.getAttribute("data-course-type") === value;
        card.hidden = !match;
      });
    });
  });
}

// Home page: Staff directory live search
const staffSearch = document.getElementById("staff-search");
const staffCards = document.querySelectorAll("#staff-grid .staff-card");
const staffEmpty = document.getElementById("staff-empty");

if (staffSearch) {
  staffSearch.addEventListener("input", () => {
    const query = staffSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    staffCards.forEach((card) => {
      const haystack = (
        card.getAttribute("data-search") +
        " " +
        card.textContent
      ).toLowerCase();
      const match = haystack.includes(query);
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (staffEmpty) {
      staffEmpty.hidden = visibleCount > 0;
    }
  });
}

// Home page: Demo contact form feedback
const contactForm = document.getElementById("demo-contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill out all fields.";
      formStatus.style.color = "#9b1c1c";
      return;
    }

    formStatus.textContent = `Thanks, ${name}! This is a demo form—no message was actually sent.`;
    formStatus.style.color = "#2f855a";
    contactForm.reset();
  });
}
