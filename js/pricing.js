export function initPricing() {
  const root = document.getElementById("pricing");
  if (!root) return;

  const toggle = root.querySelector("#pricing-toggle") || root.querySelector('[role="switch"]');
  const toggleDot = root.querySelector("#pricing-toggle-dot") || toggle?.querySelector("span");
  const labelMonthly = root.querySelector("#label-monthly");
  const labelYearly = root.querySelector("#label-yearly");
  const priceElements = root.querySelectorAll("[data-monthly]");

  if (!toggle || !priceElements.length) return;

  const dong = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });

  function updateUI(isPromo) {
    // 1. Cập nhật aria-checked
    toggle.setAttribute("aria-checked", String(isPromo));

    // 2. Ép trực tiếp style gạt công tắc (Phòng trường hợp Tailwind CLI bỏ qua class)
    if (isPromo) {
      toggle.style.backgroundColor = "var(--color-brand-600, #14705a)";
      if (toggleDot) toggleDot.style.transform = "translateX(1.25rem)";

      if (labelMonthly && labelYearly) {
        labelMonthly.className = "text-sm font-semibold transition-colors duration-200 text-muted cursor-pointer";
        labelYearly.className = "text-sm font-semibold transition-colors duration-200 text-brand-600 dark:text-brand-300 cursor-pointer";
      }
    } else {
      toggle.style.backgroundColor = "";
      if (toggleDot) toggleDot.style.transform = "translateX(0px)";

      if (labelMonthly && labelYearly) {
        labelMonthly.className = "text-sm font-semibold transition-colors duration-200 text-brand-600 dark:text-brand-300 cursor-pointer";
        labelYearly.className = "text-sm font-semibold transition-colors duration-200 text-muted cursor-pointer";
      }
    }

    // 3. Hoạt ảnh đổi giá & dòng ghi chú ưu đãi
    priceElements.forEach((el) => {
      const card = el.closest(".card") || el.closest(".rounded-2xl") || el.closest(".rounded-xl") || el.parentElement.parentElement;
      const cycleEl = card?.querySelector(".billing-cycle");
      const noteEl = card?.querySelector(".billing-note");

      // Slide & Fade Out nhẹ
      el.style.opacity = "0";
      el.style.transform = "scale(0.95)";
      el.style.transition = "all 0.15s ease";

      setTimeout(() => {
        const normalPrice = Number(el.dataset.monthly);
        // Lấy giá ưu đãi từ data-yearly hoặc tự tính giảm 5%
        const promoPrice = Number(el.dataset.yearly) || normalPrice * 0.95;
        const price = isPromo ? promoPrice : normalPrice;

        // Đổi số tiền
        el.textContent = dong.format(price);

        // Đổi đơn vị
        if (cycleEl) {
          cycleEl.textContent = "/ lượt";
        }

        // Đổi dòng ghi chú
        if (noteEl) {
          if (isPromo) {
            const discountPercent = Math.round(((normalPrice - promoPrice) / normalPrice) * 100) || 5;
            noteEl.textContent = `🎁 Ưu đãi Tân thủ / Mời bạn (Giảm ${discountPercent}%)`;
            noteEl.className = "billing-note text-[12px] text-brand-600 dark:text-brand-300 font-medium mt-1 min-h-[18px]";
          } else {
            noteEl.textContent = "Thanh toán theo lượt nạp";
            noteEl.className = "billing-note text-[12px] text-muted mt-1 min-h-[18px]";
          }
        }

        // Slide & Fade In
        el.style.opacity = "1";
        el.style.transform = "scale(1)";
      }, 150);
    });
  }

  // Khởi tạo trạng thái ban đầu
  const initialPromo = toggle.getAttribute("aria-checked") === "true";
  updateUI(initialPromo);

  // Sự kiện click
  toggle.addEventListener("click", () => {
    const isChecked = toggle.getAttribute("aria-checked") === "true";
    updateUI(!isChecked);
  });
}