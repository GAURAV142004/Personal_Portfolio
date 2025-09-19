// Main interaction: mobile nav toggle, scroll spy, smooth anchor offset
(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".primary-nav ul");
  const header = document.querySelector(".site-header");
  const links = Array.from(
    document.querySelectorAll('.primary-nav a[href^="#"]')
  );

  function toggleNav() {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("open");
  }

  if (navToggle) navToggle.addEventListener("click", toggleNav);
  navMenu &&
    navMenu.addEventListener("click", (e) => {
      if (e.target.tagName === "A" && navMenu.classList.contains("open"))
        toggleNav();
    });

  // Scroll spy
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) =>
            l.classList.toggle(
              "is-active",
              l.getAttribute("href") === `#${entry.target.id}`
            )
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
  );

  document
    .querySelectorAll("section[id]")
    .forEach((sec) => observer.observe(sec));

  // Smooth scroll offset fix
  links.forEach((link) =>
    link.addEventListener("click", (e) => {
      const hash = link.getAttribute("href");
      if (hash.startsWith("#")) {
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          const y =
            target.getBoundingClientRect().top +
            window.scrollY -
            (header?.offsetHeight || 0) +
            4;
          window.scrollTo({ top: y, behavior: "smooth" });
          history.replaceState(null, "", hash);
        }
      }
    })
  );
})();
