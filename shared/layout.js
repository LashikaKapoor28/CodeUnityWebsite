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
  ["team", "Team", `${depth}team/index.html`],
];

const brandMark = `
  <img class="brand-logo" src="${depth}shared/logo-transparent.png" alt="" aria-hidden="true">
`;

if (topShell) {
  topShell.innerHTML = `
    <nav class="site-nav" data-site-nav aria-label="Primary navigation">
      <div class="nav-inner">
        <a class="brand" href="${depth}index.html" aria-label="CodeUnity home">
          ${brandMark}
          <span>CodeUnity</span>
        </a>
        <div class="nav-links" data-menu id="navigation-menu">
          ${pages.map(([id, label, href]) => `<a href="${href}" data-page-link="${id}">${label}</a>`).join("")}
          <div class="nav-mobile-actions">
            <a class="button primary" href="https://forms.gle/LGbbzjfVSJiERgML7" target="_blank" rel="noopener noreferrer">Enroll Now</a>
            <a class="button outline" href="https://forms.gle/i4YVVrik8Y7SeXNp6" target="_blank" rel="noopener noreferrer" aria-label="Join Now — staff application">Join Now</a>
          </div>
        </div>
        <div class="nav-actions">
          <a class="button primary" href="https://forms.gle/LGbbzjfVSJiERgML7" target="_blank" rel="noreferrer">Enroll Now</a>
          <a class="button outline" href="https://forms.gle/i4YVVrik8Y7SeXNp6" target="_blank" rel="noopener noreferrer" aria-label="Join Now — staff application">Join Now</a>
        </div>
        <button class="menu-toggle" type="button" data-menu-toggle aria-controls="navigation-menu" aria-expanded="false" aria-label="Open navigation menu"></button>
      </div>
    </nav>
  `;
}

if (bottomShell) {
  bottomShell.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <section>
            <a class="footer-brand" href="${depth}index.html">
              ${brandMark}
              <span>CodeUnity</span>
            </a>
            <p>Code Together. Grow Together. Breaking barriers in tech education across Alaska, Florida, Massachusetts, Minnesota, New Jersey, Ohio, and Wisconsin.</p>
            <div class="footer-social" aria-label="Social links">
              <a href="https://www.instagram.com/codeunity_official/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="TikTok">TT</a>
            </div>
          </section>
          <section>
            <h2>Quick Links</h2>
            <ul>
              <li><a href="${depth}programs/index.html">C.O.R.E Program</a></li>
              <li><a href="${depth}programs/index.html">TurtleLab Program</a></li>
              <li><a href="${depth}project-samples/index.html">Student Projects</a></li>
              <li><a href="${depth}testimonials/index.html">Student Message Board</a></li>
              <li><a href="${depth}events/index.html">Events</a></li>
              <li><a href="${depth}sponsors/index.html">Sponsors</a></li>
              <li><a href="${depth}about/index.html">About Us</a></li>
              <li><a href="${depth}team/index.html">Our Team</a></li>
              <li><a href="https://forms.gle/LGbbzjfVSJiERgML7" target="_blank" rel="noreferrer">Student Enrollment</a></li>
            </ul>
          </section>
          <section>
            <h2>Where We Are</h2>
            <ul class="dot-list">
              <li>Alaska</li>
              <li>Florida</li>
              <li>Massachusetts</li>
              <li>Minnesota</li>
              <li>New Jersey</li>
              <li>Ohio</li>
              <li>Wisconsin</li>
            </ul>
            <p class="mt-4"><em>...and expanding!</em></p>
          </section>
          <section>
            <h2>Contact Us</h2>
            <ul>
              <li><a href="mailto:codeunity.contact@gmail.com">codeunity.contact@gmail.com</a></li>
              <li><a href="mailto:lashika.codeunity@gmail.com">lashika.codeunity@gmail.com</a></li>
              <li><a href="mailto:saanvi.codeunity@gmail.com">saanvi.codeunity@gmail.com</a></li>
              <li><a href="mailto:sneha.codeunity@gmail.com">sneha.codeunity@gmail.com</a></li>
              <li><a href="https://forms.gle/NMccEcTzwVXDVzf1A" target="_blank" rel="noreferrer">Contact Form</a></li>
            </ul>
          </section>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 CodeUnity. All rights reserved. 501(c)(3) Nonprofit Organization.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

const nav = document.querySelector("[data-site-nav]");
const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const pageName = document.body.dataset.page;

function updateNavState() {
  nav?.classList.toggle("is-scrolled", window.scrollY > 20);
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  nav?.classList.remove("menu-active");
  menu?.classList.remove("open");
  menu?.style.removeProperty("max-height");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation menu");
  if (menuButton) {
    menuButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  }
}

function openMenu() {
  if (menu && nav) {
    const menuTop = nav.getBoundingClientRect().bottom;
    menu.style.maxHeight = `calc(100dvh - ${menuTop}px)`;
  }
  document.body.classList.add("menu-open");
  nav?.classList.add("menu-active");
  menu?.classList.add("open");
  menuButton?.setAttribute("aria-expanded", "true");
  menuButton?.setAttribute("aria-label", "Close navigation menu");
  if (menuButton) {
    menuButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  }
}

document.querySelectorAll("[data-page-link]").forEach((link) => {
  link.classList.toggle("active", link.dataset.pageLink === pageName);
  if (link.dataset.pageLink === pageName) link.setAttribute("aria-current", "page");
});

menuButton?.addEventListener("click", () => {
  if (menu?.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page-link]");
  if (link && menu?.classList.contains("open")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu?.classList.contains("open")) {
    closeMenu();
    menuButton?.focus();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", updateNavState, { passive: true });
window.matchMedia("(min-width: 1360px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});
updateNavState();
closeMenu();
