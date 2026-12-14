// DEVNIX website interactions — no external libraries required.
const PHONE = "916382038837"; // 6382038837 with India country code

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    mainNav.classList.toggle("open", !open);
  });
}

// Portfolio filter
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");
filters.forEach((btn) => btn.addEventListener("click", () => {
  filters.forEach((b) => b.classList.toggle("active", b === btn));
  cards.forEach((c) => c.classList.toggle("is-hidden", btn.dataset.filter !== "all" && c.dataset.category !== btn.dataset.filter));
}));

// Scroll reveal
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
  }), { threshold: 0.1 });
  items.forEach((i) => io.observe(i));
} else items.forEach((i) => i.classList.add("visible"));

// Footer year
const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();

// Contact form -> opens WhatsApp with a ready message
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const text = `Hello Devnix! I'm ${d.get("name")}.\nService: ${d.get("service")}\n${d.get("message")}`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}
