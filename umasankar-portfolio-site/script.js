const LINKEDIN_URL = "https://www.linkedin.com/in/your-linkedin-here/";
const year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();
const linkedin = document.getElementById("linkedinLink");
if (linkedin) { linkedin.href = LINKEDIN_URL; linkedin.textContent = LINKEDIN_URL.includes("your-linkedin-here") ? "Add your LinkedIn URL" : "Open LinkedIn"; }

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }));
}

const form = document.getElementById("contactForm");
const hint = document.getElementById("formHint");
function validateEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v||"").trim()); }

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name")?.value?.trim();
    const email = document.getElementById("email")?.value?.trim();
    const message = document.getElementById("message")?.value?.trim();
    if (!name || !email || !message || !validateEmail(email)) { if (hint) hint.textContent = "Please fill all fields with a valid email, then try again."; return; }
    const text = `Hi Uma,\n\n${message}\n\n— ${name} (${email})`;
    try { await navigator.clipboard.writeText(text); if (hint) hint.textContent = "Copied to clipboard! Paste into an email or LinkedIn message."; form.reset(); }
    catch { if (hint) hint.textContent = "Could not access clipboard. Copy manually: " + text; }
  });
}
