export function initNav() {
  const toggle = document.querySelector('[aria-controls="nav-mobile"]') || document.getElementById("hamburger-btn");
  const menu = document.getElementById("nav-mobile");
  if (!toggle || !menu) return;

  function setOpen(open) {
    // Ẩn / hiện menu Mobile
    menu.classList.toggle("hidden", !open);
    
    // Cập nhật thuộc tính hỗ trợ đọc màn hình
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    
    // Khóa cuộn trang khi đang mở menu trên mobile
    document.body.classList.toggle("overflow-hidden", open);
  }

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  // Bấm nút Hamburger để bật/tắt (dùng stopPropagation để tránh va chạm sự kiện click outside)
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  // Nhấn phím ESC để đóng menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Bấm ra ngoài vùng header để tự đóng menu
  document.addEventListener("click", (e) => {
    if (!isOpen()) return;
    if (!e.target.closest("header") && !e.target.closest("#nav-mobile")) {
      setOpen(false);
    }
  });

  // Tự đóng menu khi phóng to màn hình lên Desktop (>= 1024px)
  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  const handleResize = (e) => {
    if (e.matches && isOpen()) setOpen(false);
  };
  
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", handleResize);
  } else {
    desktopQuery.addListener(handleResize);
  }

  // Tự đóng menu khi bấm vào liên kết trong menu
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  });
}