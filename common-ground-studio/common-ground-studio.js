(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav"),
    drawer = document.querySelector(".drawer"),
    overlay = document.querySelector(".overlay"),
    title = document.querySelector("#drawer-title"),
    copy = document.querySelector("#drawer-copy"),
    facts = document.querySelector("#drawer-facts"),
    compare = document.querySelector("#comparison"),
    after = document.querySelector("#after-image"),
    form = document.querySelector("#contact-form"),
    msg = document.querySelector("#form-message");
  const projects = {
    parkview: [
      "Home in Parkview",
      "A complete renovation of a light filled family home, balancing quiet material choices with the practical needs of a busy household.",
      ["Residential", "2025", "420 sqm"],
    ],
    wilde: [
      "Wilde House",
      "An intimate hospitality setting that layers warmth, texture, and a sense of occasion.",
      ["Hospitality", "2024", "Victoria Island"],
    ],
    west: [
      "Westside Offices",
      "A flexible workplace designed for focus, conversation, and the changing rhythm of a modern team.",
      ["Workspace", "2024", "1,100 sqm"],
    ],
    shore: [
      "Shoreline Apartment",
      "A compact apartment reworked around daylight, storage, and a generous open living room.",
      ["Residential", "2023", "186 sqm"],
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
  document.querySelectorAll(".filter").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll(".filter")
          .forEach((x) => x.classList.toggle("active", x === b));
        document
          .querySelectorAll(".project")
          .forEach(
            (p) =>
              (p.hidden =
                b.dataset.filter !== "all" &&
                p.dataset.category !== b.dataset.filter),
          );
      }),
  );
  const close = () => {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".project").forEach(
    (p) =>
      (p.onclick = () => {
        let d = projects[p.dataset.project];
        title.textContent = d[0];
        copy.textContent = d[1];
        facts.innerHTML = d[2].map((x) => `<span>${x}</span>`).join("");
        drawer.classList.add("open");
        overlay.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
      }),
  );
  document.querySelector(".close").onclick = close;
  overlay.onclick = close;
  compare.oninput = () => (after.style.width = compare.value + "%");
  form.onsubmit = (e) => {
    e.preventDefault();
    let bad = [...form.querySelectorAll("[required]")].find(
      (x) => !x.value.trim() || !x.checkValidity(),
    );
    if (bad) {
      msg.textContent =
        "Please complete the required details so we can review your project.";
      bad.focus();
      return;
    }
    msg.textContent =
      "Thank you. Your consultation request is ready to send when this form is connected to your email or CRM.";
    form.reset();
  };
})();
