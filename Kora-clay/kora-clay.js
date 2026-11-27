(() => {
  const h = document.querySelector("header"),
    t = document.querySelector(".toggle"),
    n = document.querySelector("nav");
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
  document.querySelectorAll(".tab").forEach(
    (t) =>
      (t.onclick = () => {
        document
          .querySelectorAll(".tab")
          .forEach((x) => x.classList.toggle("active", x === t));
        document
          .querySelectorAll(".panel")
          .forEach((x) => (x.hidden = x.dataset.panel !== t.dataset.tab));
      }),
  );
  n.querySelectorAll("a").forEach(
    (a) => (a.onclick = () => n.classList.remove("open")),
  );
})();
