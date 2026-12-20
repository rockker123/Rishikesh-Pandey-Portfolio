/* =========================================================
   Rishikesh Pandey — Portfolio scripts
   ========================================================= */

/* ---- Contact form setup ----------------------------------
   By default, "Send message" opens the visitor's email app with
   the message already filled in, addressed to you.

   To receive messages directly (no email app needed):
   1. Create a free form at https://formspree.io
   2. Paste its endpoint below, e.g. "https://formspree.io/f/abcdwxyz"
----------------------------------------------------------- */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "pandeyrishikesh198@gmail.com";

document.documentElement.classList.add("js");

/* Footer year */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Header style on scroll + active nav link */
const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
const sections = navLinks
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  let current = "";
  sections.forEach(s => { if (y >= s.offsetTop - 140) current = "#" + s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === current && !a.classList.contains("nav-cta")));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Mobile menu */
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  document.body.classList.toggle("menu-open", open);
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* Reveal on scroll */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el, i) => {
    el.style.transitionDelay = (el.closest(".hero") ? i * 0.12 : 0) + "s";
    io.observe(el);
  });
} else {
  reveals.forEach(el => el.classList.add("is-visible"));
}

/* Contact form */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

function setNote(text, type) {
  note.textContent = text;
  note.className = "form-note" + (type ? " " + type : "");
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const message = data.get("message").trim();
  if (!name || !email || !message) return setNote("Please fill in all three fields.", "error");

  if (FORM_ENDPOINT) {
    const btn = form.querySelector("button");
    btn.disabled = true;
    setNote("Sending…");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });
      if (!res.ok) throw new Error();
      form.reset();
      setNote("Thanks, " + name + "! Your message has been sent.", "success");
    } catch {
      setNote("Something went wrong. Please email me at " + CONTACT_EMAIL + ".", "error");
    } finally {
      btn.disabled = false;
    }
    return;
  }

  const subject = encodeURIComponent("Portfolio enquiry from " + name);
  const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  setNote("Opening your email app… If nothing happens, write to " + CONTACT_EMAIL + ".", "success");
});
