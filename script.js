const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const copyBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");

if (copyBtn && copyStatus) {
  copyBtn.addEventListener("click", async () => {
    const email = "humamoazam1257@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email copied!";
    } catch {
      copyStatus.textContent = email;
    }
  });
}
