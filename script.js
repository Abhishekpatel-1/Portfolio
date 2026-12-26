// Replace this placeholder with your real email address before submitting.
const CONTACT_EMAIL = "YOUR_EMAIL@example.com";

const menu = document.getElementById("menu");
const links = document.getElementById("links");
menu.addEventListener("click", () => {
  links.classList.toggle("open");
  menu.setAttribute("aria-expanded", links.classList.contains("open"));
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const hint = document.getElementById("hint");
  if (CONTACT_EMAIL === "YOUR_EMAIL@example.com") {
    hint.textContent = "Please add your real email address in script.js before using this form.";
    hint.style.color = "#ffd18a";
    return;
  }
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
