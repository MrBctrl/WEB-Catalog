(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav"),
    d = document.querySelector(".drawer"),
    o = document.querySelector(".overlay"),
    title = document.querySelector("#drawer-title"),
    copy = document.querySelector("#drawer-copy"),
    tags = document.querySelector("#drawer-tags"),
    f = document.querySelector("#consult-form"),
    m = document.querySelector("#form-message"),
    data = {
      sade: [
        "Sade & Tobi",
        "A ceremony and reception that moved from quiet romance to an open, joyful dinner party.",
        ["Wedding", "Ikoyi", "280 guests"],
      ],
      belle: [
        "Belle at Thirty",
        "A candlelit dinner full of colour, conversation, and small surprises for a milestone birthday.",
        ["Dinner", "Victoria Island", "42 guests"],
      ],
      aura: [
        "Aura House",
        "An immersive launch event that gave a new beauty brand a room of its own.",
        ["Brand gathering", "Lekki", "160 guests"],
      ],
      sunday: [
        "Sunday in Bloom",
        "A garden party with easy music, long tables, and a sense that nobody wanted to leave.",
        ["Private party", "Lagos", "75 guests"],
      ],
    };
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
  const close = () => {
    d.classList.remove("open");
    o.classList.remove("open");
  };
  document.querySelectorAll(".event-card").forEach(
    (c) =>
      (c.onclick = () => {
        let x = data[c.dataset.event];
        title.textContent = x[0];
        copy.textContent = x[1];
        tags.innerHTML = x[2].map((v) => `<span>${v}</span>`).join("");
        d.classList.add("open");
        o.classList.add("open");
      }),
  );
  document.querySelector(".close").onclick = close;
  o.onclick = close;
  f.onsubmit = (e) => {
    e.preventDefault();
    let bad = [...f.querySelectorAll("[required]")].find(
      (x) => !x.value.trim() || !x.checkValidity(),
    );
    if (bad) {
      m.textContent =
        "Please complete the required details so we can check our availability.";
      bad.focus();
      return;
    }
    m.textContent =
      "Thank you. Your consultation request is ready to send when this form is connected to your email or CRM.";
    f.reset();
  };
})();
