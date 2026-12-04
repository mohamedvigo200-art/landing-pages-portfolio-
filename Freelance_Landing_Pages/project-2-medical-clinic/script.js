// ELITE SMILE CLINIC — Interactive Appointment Booking Logic

document.addEventListener("DOMContentLoaded", () => {
  const serviceSelect = document.getElementById("book-service");
  const doctorSelect = document.getElementById("book-doctor");
  const dateInput = document.getElementById("book-date");
  const slotButtons = document.querySelectorAll(".slot-btn:not(:disabled)");

  const previewService = document.getElementById("prev-service");
  const previewDoctor = document.getElementById("prev-doctor");
  const previewDatetime = document.getElementById("prev-datetime");

  let selectedTime = "05:30 م";

  // Set default date to tomorrow in YYYY-MM-DD
  if (dateInput) {
    const today = new Date();
    const minStr = today.toISOString().split("T")[0];
    today.setDate(today.getDate() + 1);
    const tomorrowStr = today.toISOString().split("T")[0];
    dateInput.min = minStr;
    dateInput.value = tomorrowStr;
  }

  function refreshPreview() {
    if (previewService) previewService.textContent = serviceSelect.value;
    if (previewDoctor) previewDoctor.textContent = doctorSelect.value;
    if (previewDatetime) {
      previewDatetime.textContent = `${dateInput.value} — الساعة ${selectedTime}`;
    }
  }

  // Quick-select service when clicking "احجز هذه الخدمة" on a service card
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetService = btn.dataset.selectService;
      if (serviceSelect) {
        serviceSelect.value = targetService;
        refreshPreview();
      }
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Time Slot Picker
  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTime = btn.dataset.time;
      refreshPreview();
    });
  });

  serviceSelect?.addEventListener("change", refreshPreview);
  doctorSelect?.addEventListener("change", refreshPreview);
  dateInput?.addEventListener("change", refreshPreview);

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".faq-item").classList.toggle("open");
    });
  });

  // Modal Controls
  const confirmModal = document.getElementById("booking-modal");
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal-backdrop").classList.remove("open");
    });
  });

  // Form Submission + Safe DOM Rendering + WhatsApp Ticket Link
  const form = document.getElementById("clinic-booking-form");
  const phoneError = document.getElementById("clinic-phone-error");
  const ticketBox = document.getElementById("ticket-details");
  const waConfirmBtn = document.getElementById("clinic-wa-link");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const patientName = document.getElementById("patient-name").value.trim();
    const patientPhone = document.getElementById("patient-phone").value.trim();
    const notes = document.getElementById("patient-notes").value.trim();

    const digits = patientPhone.replace(/\D/g, "");
    if (digits.length < 9) {
      phoneError.style.display = "block";
      return;
    }
    phoneError.style.display = "none";

    const bookingCode = "ES-" + Math.floor(1000 + Math.random() * 9000);
    const serviceVal = serviceSelect.value;
    const doctorVal = doctorSelect.value;
    const dateVal = dateInput.value;

    ticketBox.replaceChildren();
    const rows = [
      ["رقم التذكرة:", bookingCode],
      ["اسم المريض:", `${patientName} (${patientPhone})`],
      ["الخدمة:", serviceVal],
      ["الطبيب:", doctorVal],
      ["الموعد:", `${dateVal} — الساعة ${selectedTime}`],
    ];
    if (notes) rows.push(["ملاحظات:", notes]);

    rows.forEach(([label, val]) => {
      const p = document.createElement("p");
      p.style.marginBottom = "4px";
      const strong = document.createElement("strong");
      strong.textContent = label + " ";
      p.appendChild(strong);
      p.appendChild(document.createTextNode(val));
      ticketBox.appendChild(p);
    });

    const msg = encodeURIComponent(
      `حجز موعد جديد (${bookingCode}) - مركز إيليت سمايل\n` +
        `الاسم: ${patientName}\n` +
        `الجوال: ${patientPhone}\n` +
        `الخدمة: ${serviceVal}\n` +
        `الطبيب: ${doctorVal}\n` +
        `الموعد: ${dateVal} الساعة ${selectedTime}` +
        (notes ? `\nملاحظات: ${notes}` : "")
    );
    waConfirmBtn.href = `https://wa.me/201000000000?text=${msg}`;

    confirmModal.classList.add("open");
  });

  refreshPreview();
});
