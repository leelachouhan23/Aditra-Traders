/**
 * ============================================================
 *  ADITYA TRADERS — LANGUAGE SWITCHER  (language.js)
 * ============================================================
 *  This file handles English ↔ Hindi switching without any
 *  page reload. It reads translations from en.js and hi.js.
 *
 *  HOW IT WORKS:
 *   • Every HTML element that needs translation has a
 *     data-i18n="key_name" attribute.
 *   • applyLanguage() loops through all such elements and
 *     replaces their text with the correct translation.
 *   • The chosen language is saved in localStorage so the
 *     visitor's preference is remembered across pages.
 * ============================================================
 */

/* Current active language — defaults to English */
let currentLang = localStorage.getItem("at_lang") || "en";

/**
 * Apply the given language to every [data-i18n] element
 * on the page, and update placeholders too.
 */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("at_lang", lang);

  const strings = lang === "hi" ? hi : en;

  /* Update text content */
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (strings[key] !== undefined) {
      el.textContent = strings[key];
    }
  });

  /* Update placeholder attributes */
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (strings[key] !== undefined) {
      el.placeholder = strings[key];
    }
  });

  /* Update aria-label attributes */
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    if (strings[key] !== undefined) {
      el.setAttribute("aria-label", strings[key]);
    }
  });

  /* Switch html lang attribute */
  document.documentElement.lang = lang === "hi" ? "hi" : "en";

  /* Update active state on language toggle buttons */
  document.querySelectorAll(".lang-toggle-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

/**
 * Toggle between English and Hindi
 */
function toggleLanguage() {
  applyLanguage(currentLang === "en" ? "hi" : "en");
}

/**
 * Run on every page load — apply saved language preference
 */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
});
