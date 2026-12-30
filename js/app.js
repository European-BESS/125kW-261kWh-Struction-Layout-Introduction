/**
 * KONJA POWER - Main Interactive Script
 * Handles: 45-language dropdown with scrollbar & RTL check, Parallax, Scroll Reveal, Mobile Menu, Formspree AJAX Inquiry
 */
document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initMobileMenu();
  initParallax();
  initScrollReveal();
  initHeroGallery();
  initInquiryForm();
});

/* -------------------------------------------
   1. 45-Language Dropdown Switcher
------------------------------------------- */
function initLanguageSwitcher() {
  const langs = window.KONJA_LANGUAGES || [];
  const btn = document.getElementById("langSwitcherBtn");
  const menu = document.getElementById("langDropdownMenu");
  const currentFlag = document.getElementById("currentLangFlag");
  const currentCode = document.getElementById("currentLangCode");

  if (!btn || !menu) return;

  // Determine current language from path or default 'en'
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const lastSeg = pathSegments[pathSegments.length - 1];
  const activeLang = langs.find(l => l.code === lastSeg) || langs[0];

  if (activeLang) {
    currentFlag.textContent = activeLang.flag;
    currentCode.textContent = activeLang.code.toUpperCase();
    document.documentElement.lang = activeLang.code;
    document.documentElement.dir = activeLang.dir;
  }

  // Render dropdown items with clean directory URLs (no index.html)
  menu.innerHTML = langs.map(lang => {
    const isActive = activeLang && lang.code === activeLang.code;
    return `
      <a href="${lang.url}"
         hreflang="${lang.code}"
         data-lang="${lang.code}"
         data-dir="${lang.dir}"
         class="flex items-center justify-between px-3.5 py-2 text-sm rounded-lg transition-colors ${
           isActive
             ? "bg-teal-50 text-teal-700 font-semibold"
             : "text-slate-700 hover:bg-slate-100"
         }">
        <span class="flex items-center gap-2.5">
          <span class="text-base leading-none">${lang.flag}</span>
          <span>${lang.native}</span>
        </span>
        <span class="text-[11px] font-mono uppercase text-slate-400">${lang.code}</span>
      </a>
    `;
  }).join("");

  // Toggle menu
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = menu.classList.contains("hidden");
    menu.classList.toggle("hidden", !isHidden);
    btn.setAttribute("aria-expanded", String(isHidden));
  });

  // Close on outside click or Escape
  document.addEventListener("click", () => {
    menu.classList.add("hidden");
    btn.setAttribute("aria-expanded", "false");
  });
  menu.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menu.classList.add("hidden");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

/* -------------------------------------------
   2. Mobile Navigation
------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileMenu");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    drawer.classList.toggle("hidden");
  });
  drawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => drawer.classList.add("hidden"));
  });
}

/* -------------------------------------------
   3. Subtle Parallax Scrolling
------------------------------------------- */
function initParallax() {
  const items = document.querySelectorAll("[data-parallax]");
  if (!items.length) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        items.forEach(el => {
          const speed = parseFloat(el.getAttribute("data-parallax")) || 0.08;
          el.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* -------------------------------------------
   4. Intersection Observer Reveal
------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

/* -------------------------------------------
   5. Formspree AJAX B2B Inquiry Form
------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById("b2bInquiryForm");
  if (!form) return;

  const submitBtn = document.getElementById("submitBtn");
  const statusBox = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot anti-spam check
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== "") {
      return; // silently drop spam
    }

    // Native HTML5 validation check
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="inline-flex items-center gap-2"><svg class="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> Sending...</span>`;

    statusBox.className = "hidden";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        form.reset();
        statusBox.className = "mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm";
        statusBox.innerHTML = `<strong>Thank you! Your inquiry has been submitted.</strong> Our engineering & sales team will respond to your email or WhatsApp within 24 business hours.`;
      } else {
        const data = await response.json().catch(() => ({}));
        const msg = data.errors ? data.errors.map(err => err.message).join(", ") : "Submission failed. Please try again or contact Tim@konjapower.com directly.";
        statusBox.className = "mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm";
        statusBox.textContent = msg;
      }
    } catch (err) {
      statusBox.className = "mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm";
      statusBox.innerHTML = `Network error. Please email us directly at <a href="mailto:Tim@konjapower.com" class="underline font-semibold">Tim@konjapower.com</a> or WhatsApp <a href="https://wa.me/8618033445030" class="underline font-semibold">+86 180 3344 5030</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

/* -------------------------------------------
   6. Hero Product Image Thumbnail Switcher
------------------------------------------- */
function initHeroGallery() {
  const mainImg = document.getElementById("heroMainImage");
  const thumbs = document.querySelectorAll(".hero-thumb");
  if (!mainImg || !thumbs.length) return;

  // Preload thumbnail images for instant switching
  thumbs.forEach((btn) => {
    const src = btn.getAttribute("data-src") || btn.querySelector("img")?.getAttribute("src");
    if (src) {
      const preload = new Image();
      preload.src = src;
    }
  });

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const imgEl = btn.querySelector("img");
      const newSrc = btn.getAttribute("data-src") || imgEl?.getAttribute("src");
      const newAlt = btn.getAttribute("data-alt") || imgEl?.getAttribute("alt") || mainImg.alt;

      if (!newSrc || mainImg.getAttribute("src") === newSrc) {
        updateActiveThumb(thumbs, btn);
        return;
      }

      // Smooth fade transition
      mainImg.style.opacity = "0.25";
      window.setTimeout(() => {
        mainImg.setAttribute("src", newSrc);
        mainImg.setAttribute("alt", newAlt);
        mainImg.style.opacity = "1";
      }, 120);

      updateActiveThumb(thumbs, btn);
    });
  });

  function updateActiveThumb(allThumbs, activeBtn) {
    allThumbs.forEach((t) => {
      const isActive = t === activeBtn;
      t.classList.toggle("is-active", isActive);
      t.setAttribute("aria-pressed", String(isActive));
    });
  }
}
