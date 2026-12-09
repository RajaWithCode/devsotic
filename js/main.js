/* ══════════════════════════════════════════════════════════════
   DEVSOTIC — GLOBAL JAVASCRIPT (MULTI-PAGE SYSTEM)
   Theme toggle, Navbar scroll, Mobile menu, WhatsApp helper
══════════════════════════════════════════════════════════════ */

const message =
  "Hello DevSotic team, I would like to discuss a software development project for my business.";

document.getElementById("whatsappButton").href =
  "https://wa.me/918368358298?text=" + encodeURIComponent(message);

// Init AOS
document.addEventListener("DOMContentLoaded", () => {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 750,
      once: true,
      easing: "ease-out-cubic",
      offset: 50,
    });
  }

  // Active Nav Link based on current page pathname
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mob-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.classList.add("active-link");
    }
  });
});

/* ── THEME SWITCHER (Dark/Light) ── */
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("ds-theme", theme);
  const btnDark = document.getElementById("btnDark");
  const btnLight = document.getElementById("btnLight");
  if (btnDark) btnDark.classList.toggle("on", theme === "dark");
  if (btnLight) btnLight.classList.toggle("on", theme === "light");
}

// Immediately apply saved theme
(function () {
  const saved = localStorage.getItem("ds-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  document.addEventListener("DOMContentLoaded", () => {
    const btnDark = document.getElementById("btnDark");
    const btnLight = document.getElementById("btnLight");
    if (btnDark) btnDark.classList.toggle("on", saved === "dark");
    if (btnLight) btnLight.classList.toggle("on", saved === "light");
  });
})();

/* ── NAVBAR SCROLL & BACK TO TOP ── */
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  const scrollBtn = document.getElementById("scrollTop");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
  if (scrollBtn) scrollBtn.classList.toggle("vis", window.scrollY > 300);
});

/* ── MOBILE MENU TOGGLE ── */
function toggleMob() {
  const menu = document.getElementById("mob-menu");
  const ham = document.getElementById("ham");
  if (!menu || !ham) return;
  const open = menu.classList.toggle("open");
  const sp = ham.querySelectorAll("span");
  if (sp.length >= 3) {
    sp[0].style.transform = open ? "rotate(45deg) translate(5px,5px)" : "";
    sp[1].style.opacity = open ? "0" : "";
    sp[2].style.transform = open ? "rotate(-45deg) translate(5px,-5px)" : "";
  }
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("mob-menu");
  const ham = document.getElementById("ham");
  if (
    menu &&
    ham &&
    !menu.contains(e.target) &&
    !ham.contains(e.target) &&
    menu.classList.contains("open")
  ) {
    toggleMob();
  }
});
