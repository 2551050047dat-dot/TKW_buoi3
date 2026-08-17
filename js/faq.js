// js/ui.js

export function initFaq() {
    const root = document.getElementById("faq");
    if (!root) return; // Nếu trang không có ID "faq" (ví dụ: contact.html) thì thoát êm
  
    const triggers = root.querySelectorAll("[data-faq-trigger]");
  
    // Hàm cập nhật trạng thái aria-expanded và đóng/mở thẻ chứa câu trả lời
    function setOpen(trigger, open) {
      const contentId = trigger.getAttribute("aria-controls");
      const content = document.getElementById(contentId);
  
      trigger.setAttribute("aria-expanded", String(open));
      if (content) {
        content.classList.toggle("hidden", !open);
      }
    }
  
    // Bắt sự kiện Click ở thẻ cha (Event Delegation)
    root.addEventListener("click", (e) => {
      // closest xử lý trường hợp người dùng bấm trúng icon SVG hoặc thẻ span bên trong button
      const trigger = e.target.closest("[data-faq-trigger]");
      if (!trigger) return;
  
      // Kiểm tra xem mục vừa bấm có đang đóng không
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
  
      // 1. Đóng sạch tất cả các mục
      triggers.forEach((t) => setOpen(t, false));
  
      // 2. Mở đúng mục vừa được bấm (nếu trước đó nó đang đóng)
      if (willOpen) {
        setOpen(trigger, true);
      }
    });
  }