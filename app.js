/* ScreenShield Neo — Landing Page Interactivity (CSP-safe external script) */
"use strict";

// Easy single-place URL config for live checkout links
const STORE_CONFIG = {
  chromeStoreUrl: "https://chromewebstore.google.com/detail/screenshield-neo-%E2%80%94-privac/ofjdkjmdingoeffnjfnikmiampehffba",
  edgeStoreUrl: "https://microsoftedge.microsoft.com/addons/detail/kblmmpkkejngllikhjbnkaijilljonbe",
  polarUrl: "https://buy.polar.sh/polar_cl_tel9yTZ5RaqKQgf0I06aQJ8vfuAsCOJAPCAvk1k7I7F",
  payhipUrl: "https://payhip.com/b/GKmRd",
  bmcUrl: "https://buymeacoffee.com/cuongthethoi/e/617430",
  releaseUrl: "https://github.com/cuongneo/ScreenShieldNeo/releases/download/v1.0.0/ScreenShield-Neo-v1.0.0-Store.zip",
  repoUrl: "https://github.com/cuongneo/ScreenShieldNeo"
};

const I18N = {
  en: {
    nav_demo: "Live Demo",
    nav_features: "Features",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_privacy: "Privacy",
    eyebrow: "100% Offline · Chrome & Microsoft Edge (MV3) · Zero Data Collection",
    hero_h1_a: "Share Your Screen.",
    hero_h1_b: "Never Leak Secrets.",
    hero_lead: "Blur bank balances, customer emails, phone numbers, API keys, card numbers, and private chats in 10ms before every Zoom, Google Meet, Microsoft Teams, or OBS call.",
    cta_chrome: "Add to Chrome (Free)",
    cta_edge: "Install on Edge Store (Free)",
    cta_free: "Download Free ZIP",
    cta_pro: "Get Pro Lifetime — $9",
    trust_1: "Zero network requests",
    trust_2: "Works on Chrome & Edge",
    trust_3: "No subscription ever",
    demo_kicker: "Interactive Sandbox",
    demo_title: "Try ScreenShield Neo Right Here",
    demo_desc: "Toggle Panic Blur, slide intensity, disable individual detectors, click any cell to blur it manually, or hold Alt + hover to peek.",
    demo_panic_on: "Panic Blur: ON",
    demo_panic_off: "Panic Blur: OFF",
    demo_hint: "Tip: Click any KPI card or table cell to toggle manual blur · Hold Alt + hover any blurred item to peek safely.",
    feat_kicker: "Built for Privacy & Speed",
    feat_title: "Every Safeguard Before You Click Share Screen",
    price_kicker: "Simple One-Time Pricing",
    price_title: "Free Forever or $9 Lifetime Pro",
    price_desc: "No monthly SaaS tax. Pay once, receive an offline ECDSA P-256 license key, keep it forever.",
    free_btn: "Download Free ZIP",
    pro_btn: "Buy Pro Lifetime — $9",
    faq_kicker: "FAQ",
    faq_title: "Common Questions",
    modal_title: "Get ScreenShield Neo Pro — $9 Lifetime",
    modal_desc: "One-time payment via Polar.sh, Payhip, or Buy Me a Coffee. Instant ZIP download includes the extension plus your signed offline SSN1-... Pro license key.",
    modal_polar: "Buy on Polar.sh — $9 (Card / Apple Pay)",
    modal_payhip: "Buy on Payhip — $9 (Instant ZIP)",
    modal_bmc: "Buy on Buy Me a Coffee — $9 (Extras)",
    modal_note: "Need help or custom team licensing? Email contact@cuongthethoi.com",
    eco_label: "NeoC Software Ecosystem:"
  },
  vi: {
    nav_demo: "Dùng thử",
    nav_features: "Tính năng",
    nav_pricing: "Bảng giá",
    nav_faq: "Hỏi đáp",
    nav_privacy: "Quyền riêng tư",
    eyebrow: "100% Offline · Chrome & Microsoft Edge (MV3) · Không thu thập dữ liệu",
    hero_h1_a: "Chia Sẻ Màn Hình.",
    hero_h1_b: "Không Bao Giờ Lộ Dữ Liệu.",
    hero_lead: "Tự động làm mờ số dư, email, số điện thoại, API key, số thẻ và tin nhắn riêng tư trong 10ms trước mọi buổi Zoom, Meet, Teams hay quay OBS.",
    cta_chrome: "Cài 1 Chạm Trên Chrome Store",
    cta_edge: "Cài 1 Chạm Trên Edge Store",
    cta_free: "Tải ZIP Bản Free",
    cta_pro: "Mua Pro Trọn Đời — $9",
    trust_1: "0 kết nối máy chủ ngoài",
    trust_2: "Dùng cho cả Chrome & Edge",
    trust_3: "Mua 1 lần, không thuê bao tháng",
    demo_kicker: "Mô phỏng trực tiếp",
    demo_title: "Bấm Thử ScreenShield Neo Ngay Tại Đây",
    demo_desc: "Bật/tắt nút Panic Blur, kéo độ mờ, bật từng bộ lọc thông minh, bấm trực tiếp vào từng ô để làm mờ thủ công hoặc giữ Alt + rê chuột để xem nhanh.",
    demo_panic_on: "Panic Blur: BẬT",
    demo_panic_off: "Panic Blur: TẮT",
    demo_hint: "Mẹo: Bấm vào từng thẻ KPI hoặc ô bảng để làm mờ/bỏ mờ thủ công · Giữ phím Alt + rê chuột để xem nhanh an toàn.",
    feat_kicker: "Nhanh & An Toàn Tuyệt Đối",
    feat_title: "Đủ Lớp Bảo Vệ Trước Khi Bấm Share Screen",
    price_kicker: "Giá Rõ Ràng · Mua 1 Lần",
    price_title: "Bản Free Vĩnh Viễn hoặc Pro Trọn Đời $9",
    price_desc: "Không phí duy trì hàng tháng. Mua 1 lần nhận ngay mã bản quyền ECDSA P-256 kích hoạt 100% offline trọn đời.",
    free_btn: "Tải ZIP Bản Free",
    pro_btn: "Mua Pro Trọn Đời — $9",
    faq_kicker: "Câu hỏi thường gặp",
    faq_title: "Giải Đáp Nhanh",
    modal_title: "Sở hữu ScreenShield Neo Pro — $9 Trọn Đời",
    modal_desc: "Thanh toán 1 lần qua Polar.sh, Payhip hoặc Buy Me a Coffee. Tải ngay file ZIP gồm tiện ích và mã bản quyền SSN1-... kích hoạt offline tức thì.",
    modal_polar: "Mua qua Polar.sh — $9 (Thẻ / Apple Pay)",
    modal_payhip: "Mua trên Payhip — $9 (Tải ZIP ngay)",
    modal_bmc: "Mua trên Buy Me a Coffee — $9",
    modal_note: "Cần hỗ trợ hoặc mua cho đội nhóm? Liên hệ contact@cuongthethoi.com",
    eco_label: "Hệ sinh thái Phần mềm NeoC:"
  }
};

let lang = "en";
let demoPanicOn = true;

function applyLang(next) {
  lang = next === "vi" ? "vi" : "en";
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "en" ? "VI" : "EN";
  updateDemoState();
}

function applyTheme(next) {
  const theme = next === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("ssn-theme", theme); } catch {}
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function updateDemoState() {
  const board = document.getElementById("demoBoard");
  if (!board) return;

  const activeRules = new Set();
  document.querySelectorAll("[data-demo-rule]").forEach((cb) => {
    if (cb.checked) activeRules.add(cb.getAttribute("data-demo-rule"));
  });

  const panicBtn = document.getElementById("demoPanicBtn");
  const dict = I18N[lang];
  if (panicBtn) {
    panicBtn.textContent = demoPanicOn ? dict.demo_panic_on : dict.demo_panic_off;
    panicBtn.classList.toggle("btn-primary", demoPanicOn);
    panicBtn.classList.toggle("btn-secondary", !demoPanicOn);
  }

  const titleEl = document.getElementById("demoTabTitle");
  const cloakCb = document.getElementById("demoCloakToggle");
  if (titleEl) {
    titleEl.textContent =
      demoPanicOn && cloakCb && cloakCb.checked
        ? "Workspace — Shared Tab"
        : "($84,210) Stripe Revenue — Admin";
  }

  board.querySelectorAll(".demo-secret").forEach((el) => {
    const rule = el.getAttribute("data-rule");
    const shouldBlur = demoPanicOn && activeRules.has(rule);
    el.classList.toggle("demo-blurred", shouldBlur);
  });
}

function initModal() {
  const modal = document.getElementById("proModal");
  if (!modal) return;
  const closeBtn = document.getElementById("modalClose");
  const polarLink = document.getElementById("polarBtn");
  const payhipLink = document.getElementById("payhipBtn");
  const bmcLink = document.getElementById("bmcBtn");
  if (polarLink) polarLink.href = STORE_CONFIG.polarUrl;
  if (payhipLink) payhipLink.href = STORE_CONFIG.payhipUrl;
  if (bmcLink) bmcLink.href = STORE_CONFIG.bmcUrl;

  document.querySelectorAll("[data-open-pro]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.remove("hidden");
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.add("hidden");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = (() => {
    try { return localStorage.getItem("ssn-theme") || "dark"; } catch { return "dark"; }
  })();
  applyTheme(savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => applyLang(lang === "en" ? "vi" : "en"));
  }

  const panicBtn = document.getElementById("demoPanicBtn");
  if (panicBtn) {
    panicBtn.addEventListener("click", () => {
      demoPanicOn = !demoPanicOn;
      updateDemoState();
    });
  }

  document.querySelectorAll("[data-demo-rule]").forEach((cb) => {
    cb.addEventListener("change", updateDemoState);
  });
  const cloakCb = document.getElementById("demoCloakToggle");
  if (cloakCb) cloakCb.addEventListener("change", updateDemoState);

  const slider = document.getElementById("demoSlider");
  const sliderVal = document.getElementById("demoSliderVal");
  if (slider) {
    slider.addEventListener("input", () => {
      document.documentElement.style.setProperty("--demo-blur", `${slider.value}px`);
      if (sliderVal) sliderVal.textContent = `${slider.value}px`;
    });
  }

  // Click any KPI card or cell to toggle manual blur
  const board = document.getElementById("demoBoard");
  if (board) {
    board.querySelectorAll(".kpi-card, .demo-table td").forEach((cell) => {
      cell.addEventListener("click", () => {
        cell.classList.toggle("demo-manual-blur");
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Alt") board.classList.add("alt-held");
    });
    window.addEventListener("keyup", (e) => {
      if (e.key === "Alt") board.classList.remove("alt-held");
    });
    window.addEventListener("blur", () => board.classList.remove("alt-held"));
  }

  initModal();
  updateDemoState();
});
