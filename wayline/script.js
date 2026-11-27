(() => {
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const year = document.querySelector("#year");

  year.textContent = new Date().getFullYear();

  const updateHeader = () =>
    header.classList.toggle("scrolled", window.scrollY > 10);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.querySelector(".sr-only").textContent = isOpen
      ? "Close menu"
      : "Open menu";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const trackingForm = document.querySelector("#tracking-form");
  const trackingInput = document.querySelector("#tracking-number");
  const trackingMessage = document.querySelector("#tracking-message");
  const trackingResult = document.querySelector("#tracking-result");
  const demoButton = document.querySelector(".demo-reference");

  demoButton.addEventListener("click", () => {
    trackingInput.value = "WL-80491";
    trackingInput.focus();
  });

  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const reference = trackingInput.value.trim().toUpperCase();

    if (!reference) {
      trackingMessage.textContent =
        "Enter your shipment reference to continue.";
      trackingInput.focus();
      trackingResult.hidden = true;
      return;
    }

    trackingMessage.textContent = "Showing demo tracking information.";
    trackingResult.hidden = false;
    trackingResult.innerHTML = `
      <div class="tracking-result-inner">
        <div><strong>${escapeHtml(reference)}</strong><p>Shipment is in transit from Abuja to Lagos.</p></div>
        <div><strong>ETA today, 16:30</strong><p>Last updated at 07:42</p></div>
      </div>`;
  });

  const quoteForm = document.querySelector("#quote-form");
  const quoteMessage = document.querySelector("#quote-message");

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const requiredFields = [...quoteForm.querySelectorAll("[required]")];
    const invalidField = requiredFields.find(
      (field) => !field.value.trim() || !field.checkValidity(),
    );

    if (invalidField) {
      quoteMessage.textContent =
        "Please complete the required fields so we can prepare your quote.";
      invalidField.focus();
      return;
    }

    const name = quoteForm.elements.name.value.trim();
    quoteMessage.textContent = `Thanks, ${name}. Your quote request is ready to send. Connect this form to your email service or CRM to receive live submissions.`;
    quoteForm.reset();
  });

  function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
  }
})();
