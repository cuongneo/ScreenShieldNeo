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
    rule_currency: "Balances",
    rule_emails: "Emails",
    rule_phones: "Phones",
    rule_secrets: "API Keys",
    rule_cards: "Cards",
    rule_cloak: "Title Cloak",
    feat_kicker: "Built for Privacy & Speed",
    feat_title: "Every Safeguard Before You Click Share Screen",
    f1_t: "10ms Panic Blur Toggle",
    f1_d: "Press <code>Alt+Shift+B</code> anywhere to blur or reveal every sensitive rule instantly before clicking Share Screen on Zoom, Meet, Teams, or OBS.",
    f2_t: "Click-to-Blur Picker",
    f2_d: "Press <code>Alt+Shift+X</code>, hover any element with a clean highlight outline, click to blur/unblur. Press <code>Esc</code> to exit.",
    f3_t: "6 Smart Auto-Blur Detectors",
    f3_d: "TreeWalker-safe engine (zero <code>innerHTML</code>): Balances &amp; Currency, Emails, Phone Numbers, API Keys/JWTs, Card Numbers, and Webmail/Chat sidebars.",
    f4_t: "Gmail, Outlook & Chat Shield",
    f4_d: "Automatically obscures sender names, subjects, and chat previews in Gmail, Outlook Web, WhatsApp Web, and Telegram Web.",
    f5_t: "Domain Memory + SPA Observer",
    f5_d: "Saves rules per hostname locally and applies a lightweight 120ms-debounced <code>MutationObserver</code> so dynamic Stripe/PayPal updates blur on load.",
    f6_t: "Offline ECDSA P-256 License",
    f6_d: "Pro keys verify mathematically inside your browser using WebCrypto. Zero phone-home checks, zero telemetry, zero accounts required.",
    price_kicker: "Simple One-Time Pricing",
    price_title: "Free Forever or $9 Lifetime Pro",
    price_desc: "No monthly SaaS tax. Pay once, receive an offline ECDSA P-256 license key, keep it forever.",
    free_title: "Free Edition",
    free_sub: "Free forever · No signup",
    free_l1: "Click-to-Blur Element Picker (<code>Alt+Shift+X</code>)",
    free_l2: "Master Panic Blur Toggle (<code>Alt+Shift+B</code>)",
    free_l3: "Adjustable Blur Intensity (4px – 28px)",
    free_l4: "Safe Hold <code>Alt</code> + Hover to Peek",
    free_l5: "100% offline · Chrome & Edge MV3",
    free_btn: "Download Free ZIP",
    pro_badge: "Best Value · Lifetime",
    pro_title: "Pro Lifetime Edition",
    pro_sub: "One-time USD · All v1.x updates included",
    pro_l1: "Everything in Free Edition",
    pro_l2: "<strong>6 Smart Auto-Blur Detectors</strong> (Currency, Email, Phone, API Keys, Cards, Webmail/Chat)",
    pro_l3: "Auto-Apply Domain Memory across reloads & SPAs",
    pro_l4: "Tab Title Cloak (<code>Workspace — Shared Tab</code>)",
    pro_l5: "Instant ZIP delivery with signed <code>SSN1-...</code> offline license key",
    pro_btn: "Buy Pro Lifetime — $9",
    faq_kicker: "FAQ",
    faq_title: "Common Questions",
    faq1_q: "Does ScreenShield Neo collect or transmit any browsing data?",
    faq1_a: "Never. Every single blur rule, DOM scan, and license verification runs 100% locally inside Chrome or Microsoft Edge. Read our full <a href=\"privacy.html\">Zero Data Collection Privacy Policy</a>.",
    faq2_q: "Will it break Stripe, PayPal, React, or Vue dashboards?",
    faq2_a: "No. Smart Auto-Blur strictly uses <code>TreeWalker</code> and pure DOM APIs — zero <code>innerHTML</code> — and applies CSS classes to leaf elements whenever possible so framework listeners keep working normally.",
    faq3_q: "How does the offline Pro license key work?",
    faq3_a: "After purchasing for $9, you download a ZIP containing <code>YOUR-PRO-LICENSE-KEY.txt</code>. Paste the <code>SSN1-...</code> key inside the extension popup and click Activate. Your browser verifies the cryptographic ECDSA P-256 signature locally without contacting any server.",
    faq4_q: "How do I install on Microsoft Edge or Google Chrome?",
    faq4_a: "<strong>Google Chrome / Brave / Arc:</strong> Install in 1 click directly from the official <a href=\"https://chromewebstore.google.com/detail/screenshield-neo-%E2%80%94-privac/ofjdkjmdingoeffnjfnikmiampehffba\" target=\"_blank\" rel=\"noopener noreferrer\">Chrome Web Store</a>. <strong>Microsoft Edge:</strong> Install in 1 click directly from the official <a href=\"https://microsoftedge.microsoft.com/addons/detail/kblmmpkkejngllikhjbnkaijilljonbe\" target=\"_blank\" rel=\"noopener noreferrer\">Microsoft Edge Add-ons Store</a>. <strong>Offline ZIP install:</strong> Unzip <code>ScreenShield-Neo-v1.0.0-Store.zip</code>, open <code>chrome://extensions</code> (or <code>edge://extensions</code>), enable <strong>Developer mode</strong>, click <strong>Load unpacked</strong>, and select the folder containing <code>manifest.json</code>.",
    foot_copy: "© 2026–2027 ScreenShield Neo · Built by <a href=\"https://bio.cuongthethoi.com\" target=\"_blank\" rel=\"noopener noreferrer\">Cuong Neo</a>",
    foot_privacy: "Privacy Policy",
    foot_support: "Support Issues",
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
    rule_currency: "Số dư",
    rule_emails: "Email",
    rule_phones: "Số điện thoại",
    rule_secrets: "API Key",
    rule_cards: "Số thẻ",
    rule_cloak: "Ẩn tiêu đề tab",
    feat_kicker: "Nhanh & An Toàn Tuyệt Đối",
    feat_title: "Đủ Lớp Bảo Vệ Trước Khi Bấm Share Screen",
    f1_t: "Nút Khẩn Cấp Panic Blur 10ms",
    f1_d: "Bấm <code>Alt+Shift+B</code> ở bất kỳ đâu để làm mờ hoặc hiện lại toàn bộ vùng nhạy cảm tức thì trước khi chia sẻ màn hình Zoom, Meet, Teams hay quay OBS.",
    f2_t: "Chọn Điểm Làm Mờ Thủ Công",
    f2_d: "Bấm <code>Alt+Shift+X</code>, rê chuột tới bất kỳ vùng nào trên web rồi click để làm mờ/bỏ mờ. Bấm <code>Esc</code> để thoát.",
    f3_t: "6 Bộ Lọc Tự Động Thông Minh",
    f3_d: "Quét DOM bằng TreeWalker an toàn (không sửa <code>innerHTML</code>): Số dư &amp; Tiền tệ, Email, Số điện thoại, API Key/JWT, Số thẻ và thanh bên Webmail/Chat.",
    f4_t: "Lá Chắn Gmail, Outlook & Chat",
    f4_d: "Tự động làm mờ tên người gửi, tiêu đề thư và đoạn xem trước tin nhắn trên Gmail, Outlook Web, WhatsApp Web và Telegram Web.",
    f5_t: "Nhớ Theo Tên Miền + Theo Dõi SPA",
    f5_d: "Lưu quy tắc cục bộ theo từng website và chạy <code>MutationObserver</code> nhẹ 120ms để các trang động như Stripe/PayPal tự làm mờ ngay khi tải lại.",
    f6_t: "Bản Quyền Offline ECDSA P-256",
    f6_d: "Mã Pro được xác thực toán học ngay trong trình duyệt qua WebCrypto. Không gọi về máy chủ, không theo dõi, không cần tạo tài khoản.",
    price_kicker: "Giá Rõ Ràng · Mua 1 Lần",
    price_title: "Bản Free Vĩnh Viễn hoặc Pro Trọn Đời\u00A0$9",
    price_desc: "Không phí duy trì hàng tháng. Mua 1 lần nhận ngay mã bản quyền ECDSA P-256 kích hoạt 100% offline trọn đời.",
    free_title: "Bản Miễn Phí (Free)",
    free_sub: "Miễn phí vĩnh viễn · Không cần đăng ký",
    free_l1: "Chọn vùng làm mờ thủ công (<code>Alt+Shift+X</code>)",
    free_l2: "Nút khẩn cấp Panic Blur (<code>Alt+Shift+B</code>)",
    free_l3: "Tùy chỉnh độ mờ linh hoạt (4px – 28px)",
    free_l4: "Giữ <code>Alt</code> + rê chuột để xem nhanh an toàn",
    free_l5: "100% offline · Chrome & Edge MV3",
    free_btn: "Tải ZIP Bản Free",
    pro_badge: "Đáng Giá Nhất · Trọn Đời",
    pro_title: "Bản Pro Trọn Đời",
    pro_sub: "Thanh toán 1 lần · Cập nhật trọn đời v1.x",
    pro_l1: "Bao gồm toàn bộ tính năng bản Free",
    pro_l2: "<strong>6 Bộ Lọc Tự Động</strong> (Số dư, Email, SĐT, API Key, Số thẻ, Webmail/Chat)",
    pro_l3: "Tự động áp dụng lại theo tên miền & trang SPA",
    pro_l4: "Ẩn tiêu đề Tab (<code>Workspace — Shared Tab</code>)",
    pro_l5: "Tải ngay file ZIP kèm mã bản quyền offline <code>SSN1-...</code>",
    pro_btn: "Mua Pro Trọn Đời — $9",
    faq_kicker: "Câu hỏi thường gặp",
    faq_title: "Giải Đáp Nhanh",
    faq1_q: "ScreenShield Neo có thu thập hay gửi dữ liệu duyệt web đi đâu không?",
    faq1_a: "Tuyệt đối không. Toàn bộ quy tắc làm mờ, quét DOM và xác thực bản quyền đều chạy 100% cục bộ trong Chrome hoặc Microsoft Edge. Xem chi tiết tại <a href=\"privacy.html\">Chính sách bảo mật Zero Data Collection</a>.",
    faq2_q: "Dùng trên Stripe, PayPal, React hay Vue có bị lỗi giao diện không?",
    faq2_a: "Không. Bộ lọc thông minh chỉ dùng <code>TreeWalker</code> và DOM API thuần — tuyệt đối không đụng <code>innerHTML</code> — nên giữ nguyên toàn bộ nút bấm và sự kiện của web.",
    faq3_q: "Mã bản quyền Pro offline hoạt động như thế nào?",
    faq3_a: "Sau khi thanh toán $9, bạn tải về file ZIP có chứa <code>YOUR-PRO-LICENSE-KEY.txt</code>. Dán mã <code>SSN1-...</code> vào popup tiện ích rồi bấm Kích hoạt. Trình duyệt tự kiểm tra chữ ký số ECDSA P-256 tại máy mà không cần kết nối mạng.",
    faq4_q: "Cài đặt trên Microsoft Edge hoặc Google Chrome như thế nào?",
    faq4_a: "<strong>Google Chrome / Brave / Arc:</strong> Cài 1 chạm trực tiếp trên <a href=\"https://chromewebstore.google.com/detail/screenshield-neo-%E2%80%94-privac/ofjdkjmdingoeffnjfnikmiampehffba\" target=\"_blank\" rel=\"noopener noreferrer\">Chrome Web Store</a>. <strong>Microsoft Edge:</strong> Cài 1 chạm trực tiếp trên <a href=\"https://microsoftedge.microsoft.com/addons/detail/kblmmpkkejngllikhjbnkaijilljonbe\" target=\"_blank\" rel=\"noopener noreferrer\">Microsoft Edge Add-ons Store</a>. <strong>Cài từ file ZIP offline:</strong> Giải nén <code>ScreenShield-Neo-v1.0.0-Store.zip</code>, mở <code>chrome://extensions</code> (hoặc <code>edge://extensions</code>), bật <strong>Developer mode</strong>, bấm <strong>Load unpacked</strong> và chọn thư mục chứa <code>manifest.json</code>.",
    foot_copy: "© 2026–2027 ScreenShield Neo · Phát triển bởi <a href=\"https://bio.cuongthethoi.com\" target=\"_blank\" rel=\"noopener noreferrer\">Cuong Neo</a>",
    foot_privacy: "Chính sách bảo mật",
    foot_support: "Báo lỗi & Hỗ trợ",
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
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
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
