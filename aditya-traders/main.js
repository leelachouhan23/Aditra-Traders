/**
 * ============================================================
 *  ADITYA TRADERS — MAIN JAVASCRIPT  (main.js)
 * ============================================================
 *  Handles:
 *   • Mobile hamburger menu
 *   • Smooth scrolling
 *   • Scroll-triggered animations
 *   • Sticky header behaviour
 *   • Contact form submission
 *   • Product card rendering (home + products page)
 *   • Product filter buttons (products page)
 *   • WhatsApp enquiry links
 * ============================================================
 */

/* ── CONTACT DETAILS ────────────────────────────────────────
 *  HOW TO UPDATE CONTACT DETAILS:
 *    Change the values below. They are used for WhatsApp
 *    links and the pre-filled enquiry message.
 * ──────────────────────────────────────────────────────────── */
const BUSINESS_PHONE  = "9300525508";          // ← Change phone number here
const BUSINESS_EMAIL  = "shekharsingh612@gmail.com";  // ← Change email here
const WHATSAPP_NUMBER = "919300525508";        // ← Country code + phone (no +)

/* ════════════════════════════════════════════════════════════
 *  HAMBURGER MENU
 * ════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu   = document.getElementById("nav-menu");
  const overlay   = document.getElementById("nav-overlay");

  function openMenu() {
    hamburger.classList.add("open");
    navMenu.classList.add("open");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    hamburger.classList.remove("open");
    navMenu.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.contains("open") ? closeMenu() : openMenu();
    });
  }
  if (overlay)  overlay.addEventListener("click", closeMenu);

  /* Close menu when a nav link is clicked */
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  /* ── STICKY HEADER ───────────────────────────────────────── */
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  /* ── SCROLL REVEAL ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("revealed"));
  }

  /* ── CONTACT FORM ────────────────────────────────────────── */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const btn = contactForm.querySelector("button[type=submit]");
      const successMsg = document.getElementById("form-success");
      btn.disabled = true;
      btn.textContent = "Sending…";
      /* Simulate submission — replace this with your backend/form service */
      setTimeout(() => {
        contactForm.reset();
        btn.disabled = false;
        const lang = localStorage.getItem("at_lang") || "en";
        btn.textContent = lang === "hi" ? "संदेश भेजें" : "Send Message";
        if (successMsg) {
          successMsg.style.display = "block";
          setTimeout(() => successMsg.style.display = "none", 5000);
        }
      }, 1200);
    });
  }

  /* ── RENDER PRODUCTS ─────────────────────────────────────── */
  renderFeaturedProducts();
  renderAllProducts();
  initProductFilters();
});

/* ════════════════════════════════════════════════════════════
 *  PRODUCT RENDERING — HOME PAGE (featured: first 4)
 * ════════════════════════════════════════════════════════════ */
function renderFeaturedProducts() {
  const grid = document.getElementById("featured-products-grid");
  if (!grid || typeof products === "undefined") return;

  const lang    = localStorage.getItem("at_lang") || "en";
  const strings = lang === "hi" ? hi : en;

  grid.innerHTML = "";
  products.slice(0, 4).forEach(p => buildCard(p, grid, strings, lang));
}

/* ════════════════════════════════════════════════════════════
 *  PRODUCT RENDERING — PRODUCTS PAGE (all products)
 * ════════════════════════════════════════════════════════════ */
function renderAllProducts(filterCat = "all") {
  const grid = document.getElementById("all-products-grid");
  if (!grid || typeof products === "undefined") return;

  const lang    = localStorage.getItem("at_lang") || "en";
  const strings = lang === "hi" ? hi : en;
  const list    = filterCat === "all" ? products : products.filter(p => p.category === filterCat);

  grid.innerHTML = "";
  list.forEach(p => buildCard(p, grid, strings, lang));

  /* Trigger reveal animation on newly injected cards */
  setTimeout(() => {
    grid.querySelectorAll(".reveal").forEach(el => el.classList.add("revealed"));
  }, 50);
}

/* ── Build a single product card and append to container ──── */
function buildCard(p, container, strings, lang) {
  const name    = lang === "hi" ? p.nameHi  : p.nameEn;
  const desc    = lang === "hi" ? p.descHi  : p.descEn;
  const unit    = lang === "hi" ? p.unitHi  : p.unit;
  const catLabel = p.category === "cement"
    ? (lang === "hi" ? "सीमेंट" : "Cement")
    : (lang === "hi" ? "सरिया"  : "Steel Bar");

  const stockClass = p.stock ? "badge-stock-in"  : "badge-stock-out";
  const stockText  = p.stock ? strings.in_stock   : strings.out_of_stock;
  const waMsg  = encodeURIComponent(`Hello Aditya Traders, I'm interested in ${p.nameEn}. Please share pricing.`);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;

  const card = document.createElement("div");
  card.className = "product-card reveal";
  card.dataset.category = p.category;

  card.innerHTML = `
    <div class="product-img-wrap">
      <img
        src="${p.image}"
        alt="${name}"
        loading="lazy"
        onerror="this.src='placeholder.svg'; this.onerror=null;"
      />
      <span class="cat-badge">${catLabel}</span>
    </div>
    <div class="product-body">
      <div class="product-header-row">
        <h3 class="product-name">${name}</h3>
        <span class="stock-badge ${stockClass}">${stockText}</span>
      </div>
      <p class="product-desc">${desc}</p>
      <p class="product-unit"><strong>${strings.unit_label}</strong> ${unit}</p>
      <a
        href="${waLink}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-enquire ${!p.stock ? 'btn-disabled' : ''}"
        ${!p.stock ? 'aria-disabled="true" tabindex="-1"' : ''}
      >${strings.enquire_btn}</a>
    </div>
  `;
  container.appendChild(card);
}

/* ════════════════════════════════════════════════════════════
 *  PRODUCT FILTERS (products page)
 * ════════════════════════════════════════════════════════════ */
function initProductFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderAllProducts(btn.dataset.filter);
    });
  });
}

/* ════════════════════════════════════════════════════════════
 *  RE-RENDER PRODUCTS WHEN LANGUAGE CHANGES
 *  (language.js calls applyLanguage → this hook re-renders)
 * ════════════════════════════════════════════════════════════ */
const _origApply = typeof applyLanguage !== "undefined" ? applyLanguage : null;
document.addEventListener("DOMContentLoaded", () => {
  /* Patch language toggle to also re-render product cards */
  const langBtn = document.getElementById("lang-toggle-btn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      /* applyLanguage already ran via toggleLanguage(); re-render after */
      setTimeout(() => {
        renderFeaturedProducts();
        renderAllProducts();
      }, 0);
    });
  }
});
