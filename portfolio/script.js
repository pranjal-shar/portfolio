document.addEventListener("DOMContentLoaded", function () {
  const toggles = document.querySelectorAll("#theme-toggle, #theme-toggle-about");

  toggles.forEach(toggleBtn => {
    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.body.classList.add("light");
      toggleBtn.checked = true;
    }

    toggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("light");
      const isLight = document.body.classList.contains("light");
      localStorage.setItem("theme", isLight ? "light" : "dark");

      // Sync all toggles
      toggles.forEach(t => t.checked = isLight);
    });
  });

  // Intersection Observer for fade animations
  const faders = document.querySelectorAll(".fade");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.25 });
  faders.forEach(el => observer.observe(el));

  // Loader
  const loader = document.querySelector(".loader");
  setTimeout(() => loader.classList.add("hidden"), 1500);
});