"use strict";

const $ = (selector) => document.querySelector(selector);
let preparedEnquiry = "";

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
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(content);
    return;
  }
  const field = document.createElement("textarea");
  field.value = content;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("Copy is not available in this browser. Download the enquiry instead.");
}

function buildEnquiry(data) {
  return [
    "ELENA WARD | CONSULTATION ENQUIRY", "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Company or organisation: ${data.get("organisation") || "Not provided"}`,
    `Area of support: ${data.get("service")}`,
    "", "A LITTLE CONTEXT", data.get("context"), "",
    "Prepared from the Elena Ward consultant website demonstration."
  ].join("\n");
}

$("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  preparedEnquiry = buildEnquiry(new FormData(event.currentTarget));
  $("#form-result").hidden = false;
  $("#copy-status").textContent = "Your enquiry is ready on this device.";
  $("#form-result").scrollIntoView({behavior:"smooth",block:"nearest"});
});

$("#copy-enquiry").addEventListener("click", async () => {
  try {
    await copyText(preparedEnquiry);
    $("#copy-status").textContent = "Enquiry copied to clipboard.";
  } catch (error) {
    $("#copy-status").textContent = error.message;
  }
});

$("#download-enquiry").addEventListener("click", () => {
  if (preparedEnquiry) downloadText("elena-ward-consultation-enquiry.txt", preparedEnquiry);
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    const select = $("#service");
    if ([...select.options].some((option) => option.value === service)) select.value = service;
  });
});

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
