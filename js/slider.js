export function initSlider() {
    const root = document.getElementById("slider");
    if (!root) return;
  
    const track = root.querySelector("[data-slider-track]");
    const slides = root.querySelectorAll("[data-slider-slide]");
    const dotsContainer = root.querySelector("[data-slider-dots]");
    if (!track || !slides.length) return;
  
    let index = 0;
    let timer = null;
  
    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        // Đã cập nhật class màu hỗ trợ Dark mode & Thương hiệu mới
        dot.className = "h-3 w-3 rounded-full transition-all bg-slate-300 dark:bg-slate-700 aria-selected:bg-brand-600 dark:aria-selected:bg-brand-400 aria-selected:w-6";
        dot.setAttribute("aria-label", `Slide ${i + 1}`);
        dot.addEventListener("click", () => go(i));
        dotsContainer.appendChild(dot);
      });
    }
  
    const dots = dotsContainer ? dotsContainer.children : [];
  
    function go(next) {
      index = (next + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
  
      slides.forEach((s, i) => s.toggleAttribute("inert", i !== index));
      Array.from(dots).forEach((dot, i) => dot.setAttribute("aria-selected", String(i === index)));
    }
  
    function start() { stop(); timer = setInterval(() => go(index + 1), 4000); }
    function stop() { if (timer) clearInterval(timer); }
  
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  
    go(0);
    start();
}