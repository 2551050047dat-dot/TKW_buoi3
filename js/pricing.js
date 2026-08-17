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
  
    // Hàm cập nhật giao diện (Giá tiền, Đơn vị, Ghi chú, Nút trượt, Màu chữ nhãn)
    function updateUI(isYearly) {
      // 1. Cập nhật aria-checked
      toggle.setAttribute("aria-checked", String(isYearly));
  
      // 2. Hoạt ảnh trượt nút (Switch) & Đổi màu nền nút
      if (isYearly) {
        toggle.classList.remove("bg-slate-300", "dark:bg-slate-700");
        toggle.classList.add("bg-brand-600");
  
        if (toggleDot) {
          toggleDot.classList.remove("translate-x-0");
          toggleDot.classList.add("translate-x-5");
        }
  
        // Đổi màu chữ active cho nhãn
        if (labelMonthly && labelYearly) {
          labelMonthly.className = "text-sm font-semibold transition-colors duration-200 text-slate-500 cursor-pointer";
          labelYearly.className = "text-sm font-semibold transition-colors duration-200 text-brand-600 dark:text-brand-400 cursor-pointer";
        }
      } else {
        toggle.classList.remove("bg-brand-600");
        toggle.classList.add("bg-slate-300", "dark:bg-slate-700");
  
        if (toggleDot) {
          toggleDot.classList.remove("translate-x-5");
          toggleDot.classList.add("translate-x-0");
        }
  
        // Đổi màu chữ active cho nhãn
        if (labelMonthly && labelYearly) {
          labelMonthly.className = "text-sm font-semibold transition-colors duration-200 text-brand-600 dark:text-brand-400 cursor-pointer";
          labelYearly.className = "text-sm font-semibold transition-colors duration-200 text-slate-500 cursor-pointer";
        }
      }
  
      // 3. Hoạt ảnh đổi số tiền, đơn vị và ghi chú mượt mà (Fade Out -> Đổi số -> Fade In)
      priceElements.forEach((el) => {
        // Tìm thẻ cha của từng gói để truy cập các thẻ con tương ứng
        const card = el.closest(".rounded-xl");
        const cycleEl = card?.querySelector(".billing-cycle");
        const noteEl = card?.querySelector(".billing-note");
  
        el.classList.add("opacity-0", "scale-95");
  
        setTimeout(() => {
          const monthly = Number(el.dataset.monthly);
          const yearly = Number(el.dataset.yearly) || monthly * 10;
          const price = isYearly ? yearly : monthly;
  
          // Cập nhật số tiền
          el.textContent = dong.format(price);
  
          // Cập nhật đơn vị / tháng -> / năm
          if (cycleEl) {
            cycleEl.textContent = isYearly ? "/ năm" : "/ tháng";
          }
  
          // Cập nhật dòng ghi chú tiết kiệm
          if (noteEl) {
            if (isYearly) {
              const perMonth = dong.format(monthly * 0.8);
              noteEl.textContent = `Chỉ còn ${perMonth} / tháng (Tiết kiệm 20%)`;
              noteEl.className = "billing-note text-[12px] text-brand-600 dark:text-brand-400 font-medium mt-1 min-h-[18px]";
            } else {
              noteEl.textContent = "Thanh toán theo từng tháng";
              noteEl.className = "billing-note text-[12px] text-slate-400 mt-1 min-h-[18px]";
            }
          }
  
          el.classList.remove("opacity-0", "scale-95");
        }, 150);
      });
    }
  
    // Khởi tạo trạng thái ban đầu
    const initialYearly = toggle.getAttribute("aria-checked") === "true";
    updateUI(initialYearly);
  
    // Lắng nghe sự kiện click
    toggle.addEventListener("click", () => {
      const isChecked = toggle.getAttribute("aria-checked") === "true";
      updateUI(!isChecked);
    });
  }