/* ==========================================================================
   GPCCI Interactive Controller (Vanilla JS)
   Handles: Sticky Header, Mobile Drawer, Active Nav, Lightbox Gallery,
            Member Directory Filter, Form Validation, Back-to-Top
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initStickyHeader();
    initMobileDrawer();
    initActiveNav();
    initGalleryLightbox();
    initMemberSearch();
    initForms();
    initBackToTop();
    initFooterAccordions();
  });

  function initFooterAccordions() {
    document.querySelectorAll(".gp-ft-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.innerWidth >= 768) return;
        var col = btn.closest(".gp-ft-col");
        if (!col) return;
        var open = col.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function initStickyHeader() {
    var header = document.getElementById("masthead");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileDrawer() {
    var trigger = document.getElementById("gpMobileTrigger");
    var drawer = document.getElementById("gpMobileDrawer");
    var backdrop = document.getElementById("gpMobileBackdrop");
    var closeBtn = document.getElementById("gpMobileClose");
    if (!trigger || !drawer) return;

    function closeAllSubpanels() {
      drawer.querySelectorAll(".gp-mobile-subpanel").forEach(function (sp) {
        sp.classList.remove("is-open");
        sp.setAttribute("aria-hidden", "true");
      });
    }

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      trigger.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (!open) {
        closeAllSubpanels();
      } else if (typeof window.gsap !== "undefined") {
        var rows = drawer.querySelectorAll(".gp-mobile-panel > .gp-mobile-nav > .gp-mobile-group");
        window.gsap.fromTo(
          rows,
          { x: 22, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.36, stagger: 0.04, delay: 0.08, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }

    trigger.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });
    if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    drawer.querySelectorAll(".gp-subpanel-close").forEach(function (btn) {
      btn.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });

    // Open second sliding drawer panel on tap
    drawer.querySelectorAll("button[data-subpanel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-subpanel");
        var sp = document.getElementById(targetId);
        if (!sp) return;
        sp.classList.add("is-open");
        sp.setAttribute("aria-hidden", "false");
        if (typeof window.gsap !== "undefined") {
          var subRows = sp.querySelectorAll(".gp-mobile-group");
          window.gsap.fromTo(
            subRows,
            { x: 24, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.34, stagger: 0.035, delay: 0.1, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      });
    });

    // Back button inside second drawer
    drawer.querySelectorAll(".gp-subpanel-back").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sp = btn.closest(".gp-mobile-subpanel");
        if (sp) {
          sp.classList.remove("is-open");
          sp.setAttribute("aria-hidden", "true");
        }
      });
    });
  }

  function initActiveNav() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("#masthead a[href]").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (href.startsWith("http") || href.startsWith("#")) return;
      var file = href.split("/").pop().split("#")[0] || "index.html";
      if (file === current) {
        a.classList.add("is-active");
      }
    });
  }

  function initGalleryLightbox() {
    var imgExtRe = /\.(jpe?g|png|gif|webp|svg)(\?.*)?$/i;
    var links = Array.prototype.slice
      .call(document.querySelectorAll("main a[href]"))
      .filter(function (a) {
        return imgExtRe.test(a.getAttribute("href") || "");
      });
    if (links.length === 0) return;

    var backdrop = document.createElement("div");
    backdrop.className = "gpcci-lightbox-backdrop";
    backdrop.innerHTML =
      '<button type="button" class="gpcci-lightbox-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="gpcci-lightbox-prev" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>' +
      '<div class="gpcci-lightbox-content">' +
      '  <img src="" alt="" />' +
      '  <div class="gpcci-lightbox-caption"></div>' +
      '</div>' +
      '<button type="button" class="gpcci-lightbox-next" aria-label="Next"><i class="bi bi-chevron-right"></i></button>';
    document.body.appendChild(backdrop);

    var lbImg = backdrop.querySelector("img");
    var lbCap = backdrop.querySelector(".gpcci-lightbox-caption");
    var idx = 0;

    function openAt(i) {
      idx = (i + links.length) % links.length;
      var a = links[idx];
      var img = a.querySelector("img");
      lbImg.src = a.getAttribute("href");
      lbImg.alt = (img && img.alt) || a.getAttribute("title") || "";
      lbCap.textContent = a.getAttribute("data-caption") || lbImg.alt || "";
      backdrop.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLb() {
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        openAt(i);
      });
    });

    backdrop.querySelector(".gpcci-lightbox-close").addEventListener("click", closeLb);
    backdrop.querySelector(".gpcci-lightbox-prev").addEventListener("click", function () { openAt(idx - 1); });
    backdrop.querySelector(".gpcci-lightbox-next").addEventListener("click", function () { openAt(idx + 1); });
    backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") openAt(idx - 1);
      else if (e.key === "ArrowRight") openAt(idx + 1);
    });
  }

  function initMemberSearch() {
    var input = document.getElementById("gpMemberFilter");
    if (!input) return;
    var items = document.querySelectorAll("[data-member-name]");
    var countEl = document.getElementById("gpMemberCount");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (el) {
        var match = !q || el.getAttribute("data-member-name").indexOf(q) !== -1;
        el.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (countEl) countEl.textContent = shown + " organizations";
    });
  }

  function initForms() {
    document.querySelectorAll("form").forEach(function (form) {
      form.setAttribute("novalidate", "novalidate");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var oldFb = form.querySelector(".gpcci-form-feedback");
        if (oldFb) oldFb.remove();
        form.querySelectorAll(".gpcci-field-invalid").forEach(function (el) {
          el.classList.remove("gpcci-field-invalid");
        });

        var errMsg = "";
        form.querySelectorAll("input:not([type=hidden]):not([type=submit]), textarea, select").forEach(function (field) {
          var req = field.hasAttribute("required");
          var val = (field.value || "").trim();
          if (req && !val) {
            field.classList.add("gpcci-field-invalid");
            if (!errMsg) errMsg = "Please complete all required fields.";
          } else if (val && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            field.classList.add("gpcci-field-invalid");
            if (!errMsg) errMsg = "Please enter a valid email address.";
          }
        });

        var fb = document.createElement("div");
        fb.className = "gpcci-form-feedback " + (errMsg ? "is-error" : "is-success");
        fb.textContent = errMsg || "Thank you! Your inquiry has been validated. For immediate secretariat assistance, email info@gpcci.com.pk or call +92 21 35371588.";
        if (!errMsg) form.reset();
        form.appendChild(fb);
      });
    });
  }

  function initBackToTop() {
    var btn = document.getElementById("gpBackTop");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("is-visible", window.scrollY > 420);
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
