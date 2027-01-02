const depth = document.body.dataset.depth === "root" ? "" : "../";
const topShell = document.getElementById("site-shell-top");
const bottomShell = document.getElementById("site-shell-bottom");
const pages = [
  ["home", "Home", `${depth}home/index.html`],
  ["programs", "Programs", `${depth}programs/index.html`],
  ["project-samples", "Projects", `${depth}project-samples/index.html`],
  ["sponsors", "Sponsors", `${depth}sponsors/index.html`],
  ["events", "Events", `${depth}events/index.html`],
  ["testimonials", "Testimonials", `${depth}testimonials/index.html`],
  ["about", "About Us", `${depth}about/index.html`],
];
const enroll = "https://forms.gle/LGbbzjfVSJiERgML7";
const join = "https://forms.gle/i4YVVrik8Y7SeXNp6";
const contact = "https://forms.gle/NMccEcTzwVXDVzf1A";
const brandMark = `<img class="brand-logo" src="${depth}shared/logo-mark.webp" width="36" height="36" alt="">`;
const actions = `<a class="button outline" href="${enroll}" target="_blank" rel="noopener noreferrer">Enroll Now</a><a class="button primary" href="${join}" target="_blank" rel="noopener noreferrer" aria-label="Join Now — apply as staff (opens in a new tab)">Join Now</a>`;
if (topShell) {
  topShell.insertAdjacentHTML(
    "beforebegin",
    '<a class="skip-link" href="#main-content">Skip to content</a>',
  );
  topShell.innerHTML = `<nav class="site-nav" aria-label="Primary navigation" data-site-nav><div class="nav-inner"><a class="brand" href="${depth}home/index.html" aria-label="CodeUnity home">${brandMark}<span>CodeUnity</span></a><div class="nav-links" id="nav-menu" data-menu>${pages.map(([id, label, href]) => `<a href="${href}" data-page-link="${id}">${label}</a>`).join("")}<div class="nav-mobile-cta">${actions}</div></div><div class="nav-actions">${actions}</div><button class="menu-toggle" type="button" data-menu-toggle aria-controls="nav-menu" aria-expanded="false" aria-label="Open navigation menu"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div></nav>`;
}
const emails = [
  "codeunity.contact@gmail.com",
  "lashika.codeunity@gmail.com",
  "saanvi.codeunity@gmail.com",
  "sneha.codeunity@gmail.com",
];
if (bottomShell) {
  bottomShell.innerHTML = `<footer class="site-footer"><div class="footer-inner"><div class="footer-grid"><section><a class="footer-brand" href="${depth}home/index.html">${brandMark}<span>CodeUnity</span></a><p>Code Together. Grow Together. Free, inclusive coding education, built around community.</p><a class="footer-instagram" href="https://www.instagram.com/codeunity_official/" target="_blank" rel="noopener noreferrer">Instagram</a></section><section><h2>Explore</h2><ul>${pages.map(([, label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></section><section><h2>Our community</h2><p>Alaska, Florida, Massachusetts, Minnesota, New Jersey, Ohio, and Wisconsin.</p><p class="mt-4">Students in the United States, India, and Thailand.</p></section><section><h2>Contact</h2><ul>${emails.map((email) => `<li><a href="mailto:${email}">${email}</a></li>`).join("")}<li><a href="${contact}" target="_blank" rel="noopener noreferrer">Contact form</a></li></ul></section></div><div class="footer-bottom"><p>&copy; 2026 CodeUnity. All rights reserved. 501(c)(3) Nonprofit Organization.</p><a href="${join}" target="_blank" rel="noopener noreferrer">Join our team</a></div></div></footer>`;
}
const nav = document.querySelector("[data-site-nav]");
const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const main = document.querySelector("main");
if (main) main.id = "main-content";
function updateNavState() {
  nav?.classList.toggle("is-scrolled", window.scrollY > 20);
}
function closeMenu(restoreFocus = false) {
  document.body.classList.remove("menu-open");
  nav?.classList.remove("menu-active");
  menu?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation menu");
  if (restoreFocus) menuButton?.focus();
}
function openMenu() {
  document.body.classList.add("menu-open");
  nav?.classList.add("menu-active");
  menu?.classList.add("open");
  menuButton?.setAttribute("aria-expanded", "true");
  menuButton?.setAttribute("aria-label", "Close navigation menu");
  menu?.querySelector("a")?.focus();
}
for (const link of document.querySelectorAll("[data-page-link]")) {
  if (link.dataset.pageLink === document.body.dataset.page) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
}
menuButton?.addEventListener("click", () =>
  menu?.classList.contains("open") ? closeMenu() : openMenu(),
);
menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("click", (event) => {
  if (menu?.classList.contains("open") && !nav?.contains(event.target))
    closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (!menu?.classList.contains("open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu(true);
    return;
  }
  if (event.key !== "Tab") return;
  const items = [...menu.querySelectorAll("a"), menuButton].filter(Boolean);
  const first = items[0],
    last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
window.addEventListener("scroll", updateNavState, { passive: true });
updateNavState();
closeMenu();
window.matchMedia("(min-width:1200px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}
