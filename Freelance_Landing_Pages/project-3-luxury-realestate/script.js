// AL-RAWDA RESIDENCES — Installment Calculator & Sales Lead Logic

document.addEventListener("DOMContentLoaded", () => {
  const priceSlider = document.getElementById("calc-price");
  const downSlider = document.getElementById("calc-down");
  const yearsSlider = document.getElementById("calc-years");

  const priceDisplay = document.getElementById("val-price");
  const downDisplay = document.getElementById("val-down");
  const yearsDisplay = document.getElementById("val-years");

  const outDown = document.getElementById("out-down-amount");
  const outMonthly = document.getElementById("out-monthly");
  const outMonthsCount = document.getElementById("out-months-count");

  const leadUnitSelect = document.getElementById("lead-unit");

  function recalculatePlan() {
    const unitPriceMillions = Number(priceSlider.value); // in EGP/SAR units (e.g. 4,500,000)
    const downPercent = Number(downSlider.value);
    const years = Number(yearsSlider.value);

    const downAmount = Math.round((unitPriceMillions * downPercent) / 100);
    const remaining = unitPriceMillions - downAmount;
    const months = years * 12;
    const monthlyPayment = Math.round(remaining / months);

    priceDisplay.textContent = `${unitPriceMillions.toLocaleString("en-US")} ج.م`;
    downDisplay.textContent = `${downPercent}%`;
    yearsDisplay.textContent = `${years} سنوات`;

    outDown.textContent = `${downAmount.toLocaleString("en-US")} ج.م`;
    outMonthly.textContent = `${monthlyPayment.toLocaleString("en-US")} ج.م`;
    outMonthsCount.textContent = `${months} شهر`;
  }

  priceSlider?.addEventListener("input", recalculatePlan);
  downSlider?.addEventListener("input", recalculatePlan);
  yearsSlider?.addEventListener("input", recalculatePlan);

  // Sync unit card buttons with calculator & lead form
  document.querySelectorAll("[data-choose-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const unitLabel = btn.dataset.chooseUnit;
      const unitPrice = btn.dataset.unitPrice;
      if (leadUnitSelect) leadUnitSelect.value = unitLabel;
      if (priceSlider && unitPrice) {
        priceSlider.value = unitPrice;
        recalculatePlan();
      }
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Modal Close
  const leadModal = document.getElementById("lead-modal");
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal-backdrop").classList.remove("open");
    });
  });

  // Lead Submission + Safe DOM Rendering + WhatsApp Brochure Request
  const leadForm = document.getElementById("realestate-lead-form");
  const phoneError = document.getElementById("lead-phone-error");
  const summaryBox = document.getElementById("lead-summary-details");
  const waBtn = document.getElementById("lead-wa-link");

  leadForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("lead-name").value.trim();
    const phone = document.getElementById("lead-phone").value.trim();
    const unit = leadUnitSelect.value;
    const contactTime = document.getElementById("lead-time").value;

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      phoneError.style.display = "block";
      return;
    }
    phoneError.style.display = "none";

    const refCode = "RW-" + Math.floor(1000 + Math.random() * 9000);

    summaryBox.replaceChildren();
    const rows = [
      ["كود المتابعة:", refCode],
      ["الاسم:", `${name} (${phone})`],
      ["الوحدة المطلوبة:", unit],
      ["خطة التقسيط المحسوبة:", `${downSlider.value}% مقدم — ${yearsSlider.value} سنوات`],
      ["أفضل وقت للاتصال:", contactTime],
    ];
    rows.forEach(([label, val]) => {
      const p = document.createElement("p");
      p.style.marginBottom = "4px";
      const strong = document.createElement("strong");
      strong.textContent = label + " ";
      strong.style.color = "#f3d06b";
      p.appendChild(strong);
      p.appendChild(document.createTextNode(val));
      summaryBox.appendChild(p);
    });

    const msg = encodeURIComponent(
      `طلب البروشور والأسعار (${refCode}) - كمبوند الروضة ريزيدنس\n` +
        `الاسم: ${name}\n` +
        `الهاتف: ${phone}\n` +
        `الوحدة: ${unit}\n` +
        `الخطة المقترحة: مقدم ${downSlider.value}% على ${yearsSlider.value} سنوات\n` +
        `وقت التواصل المفضل: ${contactTime}`
    );
    waBtn.href = `https://wa.me/201000000000?text=${msg}`;

    leadModal.classList.add("open");
  });

  recalculatePlan();
});
