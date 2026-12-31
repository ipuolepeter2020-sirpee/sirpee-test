document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const showMessage = (formId, message) => {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const output = form.querySelector(".form-message, .newsletter-message");
      if (output) output.textContent = message;
      form.reset();
    });
  };
  showMessage("promo-form", "Thank you! Your registration details have been received on this demo website.");
  showMessage("feedback-form", "Thank you for your feedback!");
  showMessage("newsletter-form", "Thank you for subscribing!");
});
