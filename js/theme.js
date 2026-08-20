export function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  // Lấy cấu hình theme đã lưu hoặc mặc định từ hệ thống
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  if (!toggle) return;

  const updateUI = () => {
    const isDark = html.classList.contains("dark");
    toggle.setAttribute("aria-pressed", String(isDark));

    // Đổi icon / nhãn trên nút bấm (xử lý cả SVG hoặc text)
    const icon = toggle.querySelector(".theme-toggle-icon") || toggle;
    if (icon && icon.tagName !== "BUTTON" && icon.tagName !== "svg") {
      icon.textContent = isDark ? "☀️" : "🌙";
    }
  };

  // Cập nhật trạng thái ban đầu
  updateUI();

  // Sự kiện click chuyển đổi Theme
  toggle.addEventListener("click", () => {
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateUI();
  });
}