document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
}
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(form);
  const message = `Bonjour Yabéné Primeposter,\n\nNom : ${data.get("name")}\nE-mail : ${data.get("email")}\nSujet : ${data.get("subject")}\n\nMessage :\n${data.get("message")}`;
  window.open(`https://wa.me/237640443223?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
