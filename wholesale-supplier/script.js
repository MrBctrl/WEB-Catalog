"use strict";

const products = [
  {id:"AT-2048",name:"Heavy duty shipping carton",category:"packaging",label:"Packaging",description:"A dependable corrugated carton for storage, fulfilment and regular dispatch requirements.",specs:["40 × 30 × 25 cm","Double wall","25 units per pack"],details:{Material:"Corrugated board",Construction:"Double wall","Pack quantity":"25 units",Size:"40 × 30 × 25 cm"},art:"carton"},
  {id:"AT-1093",name:"Premium hand towel",category:"workplace",label:"Workplace",description:"Absorbent paper towels suited to shared washrooms, workplace kitchens and customer facilities.",specs:["200 sheets","Soft ply","12 rolls per carton"],details:{Format:"Folded towel",Finish:"Soft ply","Sheet count":"200 sheets","Pack quantity":"12 rolls per carton"},art:"paper"},
  {id:"AT-7410",name:"Food grade storage container",category:"food",label:"Food service",description:"Reusable clear storage containers for organised ingredient handling and back of house use.",specs:["Food grade","Clear polypropylene","48 units per case"],details:{Material:"Polypropylene",Use:"Food storage",Finish:"Clear","Pack quantity":"48 units per case"},art:"container"},
  {id:"AT-3206",name:"Multi surface cleaning solution",category:"cleaning",label:"Cleaning",description:"A general purpose cleaning solution for routine care across suitable hard surfaces.",specs:["1 litre bottle","Concentrated format","12 bottles per case"],details:{Format:"Liquid","Bottle size":"1 litre","Pack quantity":"12 bottles",Use:"General surface care"},art:"bottle"},
  {id:"AT-5582",name:"Protective utility gloves",category:"cleaning",label:"Cleaning",description:"Reusable protective gloves for general cleaning and routine handling tasks.",specs:["Reusable","Textured grip","Multiple sizes"],details:{Type:"Utility glove",Finish:"Textured grip",Availability:"Multiple sizes",Pack:"Sold by pack"},art:"gloves"},
  {id:"AT-8812",name:"Stretch wrapping film",category:"packaging",label:"Packaging",description:"Flexible stretch film for securing pallet loads and keeping grouped goods together in transit.",specs:["Clear film","Manual application","Trade roll"],details:{Material:"Stretch film",Colour:"Clear",Application:"Manual wrapping",Pack:"Trade roll"},art:"wrap"}
];

const $ = (selector) => document.querySelector(selector);
const productGrid = $("#product-grid");
const searchInput = $("#catalogue-search");
const quoteItems = new Map();
let activeFilter = "all";
let activeProductId = null;
let preparedRequest = "";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}

function artMarkup(art) {
  return `<div class="product-art art-${escapeHTML(art)}" aria-hidden="true"><span class="art-object"></span></div>`;
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = products.filter((product) => {
    const categoryMatch = activeFilter === "all" || product.category === activeFilter;
    const searchable = `${product.id} ${product.name} ${product.label} ${product.description} ${product.specs.join(" ")}`.toLowerCase();
    return categoryMatch && searchable.includes(term);
  });

  productGrid.innerHTML = visible.map((product) => {
    const added = quoteItems.has(product.id);
    return `<article class="product-card">${artMarkup(product.art)}<div class="product-info">
      <div class="product-meta"><span>${escapeHTML(product.id)}</span><span class="product-category">${escapeHTML(product.label)}</span></div>
      <h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(product.description)}</p>
      <div class="product-specs">${product.specs.map((spec) => `<span>${escapeHTML(spec)}</span>`).join("")}</div>
      <div class="product-actions"><button class="product-details" type="button" data-details="${product.id}">View specifications ↗</button><button class="add-quote ${added ? "is-added" : ""}" type="button" data-add="${product.id}">${added ? "Added to list ✓" : "Add to quote +"}</button></div>
    </div></article>`;
  }).join("");

  $("#result-count").textContent = `Showing ${visible.length} of ${products.length} catalogue items`;
  $("#empty-state").hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll("[data-category]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === filter)));
  renderProducts();
}

function addToQuote(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const existing = quoteItems.get(id);
  quoteItems.set(id, {product, quantity: existing ? existing.quantity + 1 : 1});
  renderProducts();
  renderQuoteItems();
  $("#quote").scrollIntoView({behavior:"smooth",block:"start"});
}

function renderQuoteItems() {
  const holder = $("#request-items");
  if (!quoteItems.size) {
    holder.innerHTML = '<p class="no-items">No catalogue items added yet. You can still describe what you need below.</p>';
    return;
  }
  holder.innerHTML = [...quoteItems.values()].map(({product,quantity}) => `<div class="request-item">
    <div><strong>${escapeHTML(product.name)}</strong><small>${product.id}</small></div>
    <div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div>
    <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Remove ${escapeHTML(product.name)}">×</button>
  </div>`).join("");
}

function openProductDetails(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  activeProductId = id;
  $("#dialog-art").innerHTML = artMarkup(product.art);
  $("#dialog-category").textContent = product.label;
  $("#dialog-sku").textContent = product.id;
  $("#dialog-title").textContent = product.name;
  $("#dialog-description").textContent = product.description;
  $("#dialog-specs").innerHTML = Object.entries(product.details).map(([name,value]) => `<div><dt>${escapeHTML(name)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("");
  $("#product-dialog").showModal();
  document.body.classList.add("dialog-open");
}

function buildRequest(data) {
  return [
    "ATLAS SUPPLY CO. | BULK QUOTATION REQUEST", "",
    `Name: ${data.get("name")}`, `Company: ${data.get("company")}`,
    `Email: ${data.get("email")}`, `Phone: ${data.get("phone") || "Not provided"}`,
    `Delivery location: ${data.get("location") || "Not provided"}`, "", "ITEMS REQUESTED",
    ...(quoteItems.size ? [...quoteItems.values()].map(({product,quantity}) => `${product.id} | ${product.name} | Quantity: ${quantity}`) : ["No catalogue products selected"]),
    "", "ADDITIONAL REQUIREMENTS", data.get("message") || "None provided", "",
    "Prepared from the Atlas Supply Co. catalogue demonstration."
  ].join("\n");
}

function downloadText(filename, content) {
  const url = URL.createObjectURL(new Blob([content], {type:"text/plain;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function copyText(content) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(content);
  const field = document.createElement("textarea");
  field.value = content;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("Copy is not available in this browser. Download the request instead.");
}

document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => setFilter(button.dataset.filter)));
document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
  setFilter(button.dataset.category);
  $("#catalogue").scrollIntoView({behavior:"smooth"});
}));
searchInput.addEventListener("input", renderProducts);
$("#clear-search").addEventListener("click", () => { searchInput.value = ""; setFilter("all"); });

productGrid.addEventListener("click", (event) => {
  const details = event.target.closest("[data-details]");
  const add = event.target.closest("[data-add]");
  if (details) openProductDetails(details.dataset.details);
  if (add) addToQuote(add.dataset.add);
});

$("#dialog-add").addEventListener("click", () => {
  if (!activeProductId) return;
  addToQuote(activeProductId);
  $("#product-dialog").close();
});
$(".dialog-close").addEventListener("click", () => $("#product-dialog").close());
$("#product-dialog").addEventListener("close", () => document.body.classList.remove("dialog-open"));
$("#product-dialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });

$("#request-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const entry = quoteItems.get(id);
    if (!entry) return;
    entry.quantity += Number(quantityButton.dataset.change);
    if (entry.quantity <= 0) quoteItems.delete(id);
    renderQuoteItems();
    renderProducts();
  }
  if (removeButton) {
    quoteItems.delete(removeButton.dataset.remove);
    renderQuoteItems();
    renderProducts();
  }
});

$("#clear-quote").addEventListener("click", () => {
  quoteItems.clear();
  renderQuoteItems();
  renderProducts();
  $("#form-result").hidden = true;
});

$("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  preparedRequest = buildRequest(new FormData(event.currentTarget));
  $("#form-result").hidden = false;
  $("#copy-status").textContent = "Your request details are ready on this device.";
  $("#form-result").scrollIntoView({behavior:"smooth",block:"nearest"});
});
$("#copy-request").addEventListener("click", async () => {
  try { await copyText(preparedRequest); $("#copy-status").textContent = "Request copied to clipboard."; }
  catch (error) { $("#copy-status").textContent = error.message; }
});
$("#download-request").addEventListener("click", () => { if (preparedRequest) downloadText("atlas-bulk-quotation-request.txt", preparedRequest); });

const menuToggle = $(".menu-toggle");
const primaryNav = $("#primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("open", !open);
});
primaryNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  primaryNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
});

$("#current-year").textContent = new Date().getFullYear();
renderProducts();
renderQuoteItems();
