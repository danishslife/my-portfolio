const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

function setMenu(open) {
  siteNav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(!siteNav.classList.contains("open"));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Highlight the menu link for the section currently in view
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = siteNav.querySelector(`a[href="#${entry.target.id}"]`);
      if (entry.isIntersecting) link?.setAttribute("aria-current", "true");
      else link?.removeAttribute("aria-current");
    }
  },
  { rootMargin: "-40% 0px -60% 0px" },
);

document
  .querySelectorAll("main > section, #contact")
  .forEach((section) => sectionObserver.observe(section));
