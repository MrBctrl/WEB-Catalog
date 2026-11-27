(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav"),
    f = document.querySelector("#booking-form"),
    m = document.querySelector("#booking-message"),
    s = document.querySelector("#treatment");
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
  document.querySelectorAll(".select-service").forEach(
    (b) =>
      (b.onclick = () => {
        s.value = b.dataset.service;
        document
          .querySelector("#booking")
          .scrollIntoView({ behavior: "smooth" });
        setTimeout(() => f.querySelector("[name=name]").focus(), 500);
      }),
  );
  f.onsubmit = (e) => {
    e.preventDefault();
    const bad = [...f.querySelectorAll("[required]")].find(
      (x) => !x.value.trim() || !x.checkValidity(),
    );
    if (bad) {
      m.textContent =
        "Please complete the required details so we can check availability.";
      bad.focus();
      return;
    }
    m.textContent =
      "Thank you. Your booking request is ready to send when this form is connected to your email or booking system.";
    f.reset();
  };
})();
