const header = document.querySelector(".site-header");
const loader = document.querySelector(".loader");
const menuToggle = document.querySelector(".menu-toggle");
const progress = document.querySelector(".scroll-progress");
const cursorGlow = document.querySelector(".cursor-glow");
const railLinks = [...document.querySelectorAll(".section-rail a")];
const observedSections = railLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const typedFocus = document.querySelector("#typed-focus");
const focusPhrases = [
  "shipping full-stack systems",
  "solving DSA with discipline",
  "building dev tools",
  "training practical ML pipelines",
];

let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

document.body.classList.add("is-loading");

function hideLoader() {
  if (!loader) return;
  loader.classList.add("is-hidden");
  document.body.classList.remove("is-loading");
}

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, 3200);
});

window.setTimeout(hideLoader, 5200);

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${progressValue})`;
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    document.activeElement.blur();
    header.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 880) {
    header.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }
});

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      railLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -46% 0px" }
);

observedSections.forEach((section) => sectionObserver.observe(section));

function typeFocus() {
  if (!typedFocus) return;

  const phrase = focusPhrases[phraseIndex];
  typedFocus.textContent = phrase.slice(0, letterIndex);

  if (!deleting && letterIndex < phrase.length) {
    letterIndex += 1;
    window.setTimeout(typeFocus, 54);
    return;
  }

  if (!deleting && letterIndex === phrase.length) {
    deleting = true;
    window.setTimeout(typeFocus, 1100);
    return;
  }

  if (deleting && letterIndex > 0) {
    letterIndex -= 1;
    window.setTimeout(typeFocus, 28);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % focusPhrases.length;
  window.setTimeout(typeFocus, 180);
}

typeFocus();
