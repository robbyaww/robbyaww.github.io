// Per-item cascade: index feeds the transition-delay in styles.css.
document.querySelectorAll(".reveal").forEach((section) => {
  section
    .querySelectorAll(".timeline__item, .skills__row, .stat")
    .forEach((el, i) => el.style.setProperty("--i", i));
});

// Scroll reveals — fire once, small negative margin so elements are already
// partly in view when they animate (feels intentional, not laggy).
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { rootMargin: "-80px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Theme toggle — flips data-theme, persists the choice, and briefly enables
// a color crossfade (skipped under reduced motion). Initial theme is set in
// the <head> to avoid a flash before this runs.
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function themeLabel(theme) {
  return theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
}

if (themeToggle) {
  themeToggle.setAttribute("aria-label", themeLabel(root.getAttribute("data-theme")));

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-transition");
      setTimeout(() => root.classList.remove("theme-transition"), 320);
    }

    root.setAttribute("data-theme", next);
    themeToggle.setAttribute("aria-label", themeLabel(next));
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* private mode / storage blocked — theme still applies for this session */
    }
  });
}

// Jakarta local time (WIB, UTC+7) — updates on the minute.
const timeEl = document.getElementById("local-time");

function renderTime() {
  const now = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
  });
  timeEl.textContent = `${now} WIB`;
}

renderTime();
setInterval(renderTime, 30_000);
