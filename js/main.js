/* main.js — навигация, плавный скролл к якорям, reveal. */
"use strict";

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); } });
}

/* Плавный скролл к якорям (с учётом prefers-reduced-motion) */
const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  });
});

/* Reveal */
const reveals = document.querySelectorAll("[data-reveal]");
if (reveals.length && "IntersectionObserver" in window && smooth) {
  const io = new IntersectionObserver((entries, obs) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
  }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
  reveals.forEach((el) => io.observe(el));
} else { reveals.forEach((el) => el.classList.add("is-visible")); }
