// NOVA WEAR — Interactive Landing Page Logic

document.addEventListener("DOMContentLoaded", () => {
  // 1. State
  const state = {
    bundleQty: 1,
    bundlePrice: 699,
    shippingCost: 50,
    color: "أسود فحمي",
    size: "L",
  };

  // Elements
  const bundleOptions = document.querySelectorAll(".bundle-option");
  const colorPills = document.querySelectorAll("[data-color]");
  const sizePills = document.querySelectorAll("[data-size]");

  const summaryBundleEl = document.getElementById("summary-bundle");
  const summaryVariantEl = document.getElementById("summary-variant");
  const summaryShippingEl = document.getElementById("summary-shipping");
  const summaryTotalEl = document.getElementById("summary-total");
  const mobilePriceEl = document.getElementById("mobile-sticky-price");

  // 2. Update Order Summary
  function updateSummary() {
    const total = state.bundlePrice + state.shippingCost;
    summaryBundleEl.textContent =
      state.bundleQty === 1
        ? "طقم واحد (هودي + بنطلون)"
        : `${state.bundleQty} أطقم (عرض التوفير)`;
    summaryVariantEl.textContent = `${state.color} — مقاس ${state.size}`;
    summaryShippingEl.textContent =
      state.shippingCost === 0 ? "مجاني 🎉" : `${state.shippingCost} ج.م`;
    summaryTotalEl.textContent = `${total.toLocaleString("en-US")} ج.م`;
    if (mobilePriceEl) {
      mobilePriceEl.textContent = `${state.bundlePrice} ج.م`;
    }
  }

  // 3. Bundle Selection
  bundleOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      bundleOptions.forEach((b) => b.classList.remove("selected"));
      opt.classList.add("selected");
      const radio = opt.querySelector("input[type='radio']");
      if (radio) radio.checked = true;

      state.bundleQty = Number(opt.dataset.qty);
      state.bundlePrice = Number(opt.dataset.price);
      state.shippingCost = Number(opt.dataset.shipping);
      updateSummary();
    });
  });

  // 4. Color Selection
  colorPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      colorPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.color = pill.dataset.color;
      updateSummary();
    });
  });

  // 5. Size Selection
  sizePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      sizePills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.size = pill.dataset.size;
      updateSummary();
    });
  });

  // 6. Live Countdown Timer (4 hours 35 mins rolling offer)
  let remainingSeconds = 4 * 3600 + 35 * 60 + 20;
  const hrsEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  function tickTimer() {
    if (remainingSeconds <= 0) remainingSeconds = 4 * 3600;
    const h = Math.floor(remainingSeconds / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;
    if (hrsEl) hrsEl.textContent = String(h).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(m).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(s).padStart(2, "0");
    remainingSeconds--;
  }
  tickTimer();
  setInterval(tickTimer, 1000);

  // 7. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      item.classList.toggle("open");
    });
  });

  // 8. Size Guide Modal
  const sizeModal = document.getElementById("size-modal");
  document.getElementById("open-size-guide")?.addEventListener("click", () => {
    sizeModal.classList.add("open");
  });
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal-backdrop").classList.remove("open");
    });
  });

  // 9. Form Validation & Order Confirmation + WhatsApp Link
  const form = document.getElementById("cod-order-form");
  const confirmModal = document.getElementById("confirm-modal");
  const confirmDetails = document.getElementById("confirm-details");
  const whatsappBtn = document.getElementById("whatsapp-confirm-link");
  const phoneError = document.getElementById("phone-error");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const gov = document.getElementById("cust-gov").value;
    const address = document.getElementById("cust-address").value.trim();

    // Basic Egyptian/Arab phone validation (at least 10 digits)
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      phoneError.style.display = "block";
      return;
    }
    phoneError.style.display = "none";

    const total = state.bundlePrice + state.shippingCost;
    const orderId = "NV-" + Math.floor(10000 + Math.random() * 90000);

    confirmDetails.replaceChildren();
    const lines = [
      ["رقم الطلب:", orderId],
      ["العميل:", `${name} (${phone})`],
      ["العنوان:", `${gov} — ${address}`],
      ["المنتج:", `${state.bundleQty} طقم | ${state.color} | مقاس ${state.size}`],
      ["الإجمالي عند الاستلام:", `${total.toLocaleString("en-US")} ج.م`],
    ];
    lines.forEach(([label, val]) => {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = label + " ";
      p.appendChild(strong);
      p.appendChild(document.createTextNode(val));
      confirmDetails.appendChild(p);
    });

    // Build pre-filled WhatsApp message for the merchant
    const waMessage = encodeURIComponent(
      `طلب جديد من صفحة الهبوط (${orderId})\n` +
        `الاسم: ${name}\n` +
        `الموبايل: ${phone}\n` +
        `المحافظة: ${gov}\n` +
        `العنوان: ${address}\n` +
        `الطلب: ${state.bundleQty} طقم NOVA WEAR - ${state.color} - مقاس ${state.size}\n` +
        `الإجمالي: ${total} ج.م`
    );
    // Demo merchant WhatsApp number placeholder
    whatsappBtn.href = `https://wa.me/201000000000?text=${waMessage}`;

    confirmModal.classList.add("open");
  });

  updateSummary();
});
