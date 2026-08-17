export function initTheme() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
  
    const updateAria = () => {
      const isDark = document.documentElement.classList.contains("dark");
      toggle.setAttribute("aria-pressed", String(isDark));
    };
  
    updateAria();
  
    toggle.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      updateAria();
    });
  }