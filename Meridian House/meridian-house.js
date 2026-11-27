(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav"),
    f = document.querySelector("#viewing-form"),
    m = document.querySelector("#form-message");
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
  f.onsubmit = (e) => {
    e.preventDefault();
    const bad = [...f.querySelectorAll("[required]")].find(
      (x) => !x.value.trim() || !x.checkValidity(),
    );
    if (bad) {
      m.textContent = "Please complete the required contact details.";
      bad.focus();
      return;
    }
    m.textContent =
      "Thank you. Your viewing request is ready to send when this form is connected to your email or CRM.";
    f.reset();
  };
})();
