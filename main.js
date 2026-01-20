// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const body = document.body;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    body.classList.toggle("nav-open");
  });
}

// Close nav when clicking a link (mobile)
const navLinks = document.querySelectorAll("#mainNav a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
  });
});
