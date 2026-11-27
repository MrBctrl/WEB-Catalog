(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav"),
    f = document.querySelector("#quote-form"),
    m = document.querySelector("#message"),
    s = document.querySelector("#service-choice"),
    calc = [...document.querySelectorAll("#service,#size,#frequency")],
    out = document.querySelector("#estimate");
  document.querySelector("#year").textContent = new Date().getFullYear();
  addEventListener(
    "scroll",
    () => h.classList.toggle("scrolled", scrollY > 8),
    { passive: true },
  );
  t.onclick = () => {
    n.classList.toggle("open");
    t.setAttribute("aria-expanded", n.classList.contains("open"));
  };
  n.querySelectorAll("a").forEach(
    (a) => (a.onclick = () => n.classList.remove("open")),
  );
  const update = () => {
    let base = { home: 18000, deep: 42000, office: 65000 }[calc[0].value],
      size = +calc[1].value,
      multi = size === 1 ? 1 : size === 2 ? 1.6 : 2.25;
    if (calc[2].value === "weekly") multi *= 0.85;
    if (calc[2].value === "biweekly") multi *= 0.92;
    out.textContent = "₦" + Math.round(base * multi).toLocaleString();
  };
  calc.forEach((x) => (x.onchange = update));
  document.querySelectorAll("[data-service]").forEach(
    (a) =>
      (a.onclick = () => {
        s.value = a.dataset.service;
      }),
  );
  f.onsubmit = (e) => {
    e.preventDefault();
    const bad = [...f.querySelectorAll("[required]")].find(
      (x) => !x.value.trim() || !x.checkValidity(),
    );
    if (bad) {
      m.textContent =
        "Please complete the required details so we can prepare your quote.";
      bad.focus();
      return;
    }
    m.textContent =
      "Thank you. Your quote request is ready to send when this form is connected to your email or CRM.";
    f.reset();
  };
})();
