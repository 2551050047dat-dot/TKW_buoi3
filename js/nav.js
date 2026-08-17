export function initNav() {
    const toggle = document.querySelector('[aria-controls="nav-mobile"]');
    const menu = document.getElementById("nav-mobile");
    if (!toggle || !menu) return;
  
    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
      document.body.classList.toggle("overflow-hidden", open);
    }
  
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  
    // TODO 2 – Bấm nút thì đảo trạng thái (Thêm e.stopPropagation() để không bị tự đóng)
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!isOpen());
    });
  
    // TODO 3a - Phím ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
  
    // TODO 3b - Bấm ra ngoài vùng header
    document.addEventListener("click", (e) => {
      if (!isOpen()) return;
      if (!e.target.closest("header")) {
        setOpen(false);
      }
    });
  
    // TODO 3c - Màn hình phóng lên desktop
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  
    // Tự đóng khi bấm vào link <a> trong menu
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
  }