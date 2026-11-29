/* ==========================================================================
   GPCCI GSAP 3 + ScrollTrigger Animation Engine
   Includes: Full-GSAP HD Hero Banner Slider, Ken Burns Zoom, Scroll Reveals,
             Staggered Grids, Counters, and prefers-reduced-motion support
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initPreloader();
    initHeroSlider();
    initShowcaseTabs();
    initVideoTheater();
    initCursorSpotlight();
    initServicesPageGSAP();
    initMembersDirectoryGSAP();
    initEventsPageGSAP();
    initYouTubePlayers();
    initDropdownGSAP();
    initGalleryCarousels();
    initGlobalScrollFX();

    if (typeof window.gsap === "undefined") return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    var gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // 1. Inner Page Hero Entrance Sequence
    var heroItems = document.querySelectorAll(".gp-page-hero .gp-hero-anim");
    if (heroItems.length > 0) {
      gsap.from(heroItems, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    // 2. Scroll-Triggered Section Reveals
    document.querySelectorAll(".gp-reveal").forEach(function (el) {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.78,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });

    // 3. GSAP Sponsor Banner Scale Reveal
    var sponsorCard = document.querySelector(".gp-sponsor-card");
    if (sponsorCard) {
      gsap.from(sponsorCard, {
        y: 32,
        scale: 0.97,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sponsorCard,
          start: "top 90%",
          once: true
        }
      });
    }

    // 4. GSAP 4-Pillar Premium Showcase Curtain & Link Stagger
    var pillarCards = document.querySelectorAll(".gp-pillars-grid .gp-pillar-card");
    if (pillarCards.length > 0) {
      gsap.from(pillarCards, {
        y: 44,
        opacity: 0,
        clipPath: "inset(12% 0% 0% 0%)",
        duration: 0.85,
        stagger: 0.13,
        ease: "power3.out",
        clearProps: "transform,opacity,clipPath",
        scrollTrigger: {
          trigger: ".gp-pillars-grid",
          start: "top 84%",
          once: true
        }
      });

      gsap.from(".gp-pillars-grid .gp-pillar-links li", {
        x: -14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.04,
        delay: 0.25,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gp-pillars-grid",
          start: "top 84%",
          once: true
        }
      });
    }

    // 4b. GSAP Architectural About/Vision Split & Diplomatic Portrait Reveals
    var aboutGrid = document.querySelector(".gp-about-anim");
    if (aboutGrid) {
      gsap.from(aboutGrid.children, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: aboutGrid,
          start: "top 84%",
          once: true
        }
      });
    }

    var diplomatCards = document.querySelectorAll(".gp-diplomat-grid .gp-diplomat-card");
    if (diplomatCards.length > 0) {
      diplomatCards.forEach(function (card, i) {
        var photo = card.querySelector(".gp-diplomat-photo");
        var rule = card.querySelector(".gp-diplomat-rule");
        var bodyItems = card.querySelectorAll(".gp-diplomat-role, .gp-diplomat-name, .gp-diplomat-bio");

        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true
          }
        });
        tl.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          delay: i * 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
        if (photo) {
          tl.from(photo, {
            clipPath: "inset(0% 100% 0% 0%)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath"
          }, "-=0.65");
        }
        if (rule) {
          tl.from(rule, {
            scaleX: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform"
          }, "-=0.55");
        }
        if (bodyItems.length) {
          tl.from(bodyItems, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }, "-=0.55");
        }
      });
    }

    // 5. Staggered Card Grids
    document.querySelectorAll(".gp-stagger-grid").forEach(function (grid) {
      var children = grid.children;
      if (!children || children.length === 0) return;
      gsap.from(children, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: { amount: 0.45, from: "start" },
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 86%",
          once: true
        }
      });
    });

    // 5. Animated Stat Counters
    document.querySelectorAll(".gp-counter").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10);
      if (isNaN(target)) return;
      var suffix = el.getAttribute("data-suffix") || "";
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true
        },
        onUpdate: function () {
          el.textContent = Math.round(obj.val).toLocaleString() + suffix;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Full-GSAP HD Hero Banner Slider
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    var slider = document.getElementById("gpHeroSlider");
    if (!slider) return;

    var slides = Array.prototype.slice.call(slider.querySelectorAll(".gp-slide"));
    var bars = Array.prototype.slice.call(slider.querySelectorAll(".gp-slider-bar"));
    var prevBtn = document.getElementById("gpSlidePrev");
    var nextBtn = document.getElementById("gpSlideNext");
    var curEl = document.getElementById("gpSlideCurrent");
    if (slides.length <= 1) return;

    var DURATION = 6.2; // seconds per slide
    var current = 0;
    var isAnimating = false;
    var progressTween = null;
    var kenBurnsTween = null;
    var hasGsap = typeof window.gsap !== "undefined";
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function pad(n) {
      return n < 10 ? "0" + n : "" + n;
    }

    function resetBars(activeIdx) {
      bars.forEach(function (bar, i) {
        var fill = bar.querySelector(".gp-slider-bar-fill");
        if (!fill) return;
        if (hasGsap) window.gsap.killTweensOf(fill);
        fill.style.transform = i < activeIdx ? "scaleX(1)" : "scaleX(0)";
      });
    }

    function startProgress(idx) {
      if (progressTween) progressTween.kill();
      resetBars(idx);
      var fill = bars[idx] && bars[idx].querySelector(".gp-slider-bar-fill");
      if (!fill || !hasGsap) return;

      progressTween = window.gsap.fromTo(
        fill,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: DURATION,
          ease: "none",
          onComplete: function () {
            goTo((current + 1) % slides.length);
          }
        }
      );
    }

    function animateSlideIn(slide) {
      var bgImg = slide.querySelector(".gp-slide-bg img");
      var anims = slide.querySelectorAll(".gp-slide-anim");
      var frame = slide.querySelector(".gp-slide-frame");

      if (!hasGsap || reducedMotion) return;
      var gsap = window.gsap;

      if (kenBurnsTween) kenBurnsTween.kill();
      if (bgImg) {
        kenBurnsTween = gsap.fromTo(
          bgImg,
          { scale: 1.12 },
          { scale: 1.0, duration: DURATION + 0.8, ease: "power1.out" }
        );
      }
      if (anims.length) {
        gsap.fromTo(
          anims,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }
      if (frame) {
        gsap.fromTo(
          frame,
          { scale: 0.94, y: 24, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.95,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }
    }

    function goTo(nextIdx) {
      if (isAnimating || nextIdx === current) return;
      var outgoing = slides[current];
      var incoming = slides[nextIdx];
      current = nextIdx;
      if (curEl) curEl.textContent = pad(current + 1);

      if (!hasGsap || reducedMotion) {
        outgoing.classList.remove("is-active");
        incoming.classList.add("is-active");
        startProgress(current);
        return;
      }

      isAnimating = true;
      var gsap = window.gsap;
      incoming.classList.add("is-active");
      gsap.set(incoming, { opacity: 0, zIndex: 3 });
      gsap.set(outgoing, { zIndex: 2 });

      gsap.to(incoming, {
        opacity: 1,
        duration: 0.85,
        ease: "power2.inOut",
        onStart: function () {
          animateSlideIn(incoming);
        },
        onComplete: function () {
          outgoing.classList.remove("is-active");
          gsap.set(outgoing, { clearProps: "zIndex,opacity" });
          gsap.set(incoming, { clearProps: "zIndex" });
          isAnimating = false;
          startProgress(current);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo((current - 1 + slides.length) % slides.length);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo((current + 1) % slides.length);
      });
    }
    bars.forEach(function (bar, i) {
      bar.addEventListener("click", function () {
        goTo(i);
      });
    });

    // Pause autoplay on hover
    slider.addEventListener("mouseenter", function () {
      if (progressTween) progressTween.pause();
    });
    slider.addEventListener("mouseleave", function () {
      if (progressTween) progressTween.resume();
    });

    // Touch swipe support
    var startX = 0;
    slider.addEventListener(
      "touchstart",
      function (e) {
        startX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      function (e) {
        var dx = e.changedTouches[0].screenX - startX;
        if (Math.abs(dx) > 45) {
          if (dx < 0) goTo((current + 1) % slides.length);
          else goTo((current - 1 + slides.length) % slides.length);
        }
      },
      { passive: true }
    );

    // Initial slide animation + start progress
    animateSlideIn(slides[0]);
    startProgress(0);
  }

  /* ------------------------------------------------------------------------
     Inner-Pages Interactive Showcase Tabs (with GSAP Stagger Reveal)
     ------------------------------------------------------------------------ */
  function initShowcaseTabs() {
    var root = document.getElementById("gpChamberShowcase");
    if (!root) return;
    var btns = Array.prototype.slice.call(root.querySelectorAll(".gp-tab-btn"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".gp-tab-panel"));
    var indicator = document.getElementById("gpTabIndicator");
    var hasGsap = typeof window.gsap !== "undefined";

    function moveIndicator(targetBtn, instant) {
      if (!indicator || !targetBtn) return;
      var props = {
        x: targetBtn.offsetLeft,
        y: targetBtn.offsetTop,
        width: targetBtn.offsetWidth,
        height: targetBtn.offsetHeight
      };
      if (hasGsap && !instant) {
        window.gsap.to(indicator, { x: props.x, y: props.y, width: props.width, height: props.height, duration: 0.42, ease: "power3.out" });
      } else {
        indicator.style.transform = "translate3d(" + props.x + "px, " + props.y + "px, 0)";
        indicator.style.width = props.width + "px";
        indicator.style.height = props.height + "px";
      }
    }

    var initActive = root.querySelector(".gp-tab-btn.is-active");
    if (initActive) {
      moveIndicator(initActive, true);
      window.addEventListener("resize", function () {
        var cur = root.querySelector(".gp-tab-btn.is-active");
        if (cur) moveIndicator(cur, true);
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-tab");
        moveIndicator(btn, false);
        if (window.innerWidth < 992 && btn.scrollIntoView) {
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach(function (p) {
          var active = p.id === targetId;
          p.classList.toggle("is-active", active);
          if (active && hasGsap) {
            var cards = p.querySelectorAll(".col-sm-6, .col-md-6");
            window.gsap.fromTo(
              cards,
              { y: 28, opacity: 0, clipPath: "inset(8% 0% 0% 0%)" },
              { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity,clipPath" }
            );
          }
        });
      });
    });
  }

  function initCursorSpotlight() {
    document.querySelectorAll(".gp-mini-service, .gp-diplomat-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });
  }

  function initServicesPageGSAP() {
    if (typeof window.gsap === "undefined") return;
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    var gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero parallax + staggered entrance
    var srvHeroBg = document.querySelector(".gp-srv-hero-bg");
    if (srvHeroBg) {
      gsap.to(srvHeroBg, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: ".gp-srv-hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    var srvHeroAnims = document.querySelectorAll(".gp-srv-hero .gp-hero-anim");
    if (srvHeroAnims.length) {
      gsap.from(srvHeroAnims, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    // Infinite smooth GSAP ticker
    var ticker = document.querySelector(".gp-ticker-track");
    if (ticker) {
      gsap.to(ticker, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1
      });
    }

    // Each alternating service row: curtain image reveal + text slide + numeral parallax
    document.querySelectorAll(".gp-srv-row").forEach(function (row) {
      var imgFrame = row.querySelector(".gp-srv-img-frame");
      var textCol = row.querySelector(".gp-srv-text-col");
      var bigNum = row.querySelector(".gp-srv-bignum");

      if (imgFrame) {
        gsap.from(imgFrame, {
          clipPath: "inset(0% 100% 0% 0%)",
          scale: 0.96,
          opacity: 0,
          duration: 1.0,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true
          }
        });
      }
      if (textCol) {
        gsap.from(textCol.children, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true
          }
        });
      }
      if (bigNum) {
        gsap.to(bigNum, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });
  }

  function initMembersDirectoryGSAP() {
    var grid = document.getElementById("gpDirectoryGrid");
    if (!grid) return;
    var items = Array.prototype.slice.call(grid.querySelectorAll("[data-member-name]"));
    var alphaBtns = Array.prototype.slice.call(document.querySelectorAll(".gp-alpha-btn"));
    var searchInput = document.getElementById("gpMemberFilter");
    var countEl = document.getElementById("gpMemberCount");
    var activeLetter = "ALL";
    var hasGsap = typeof window.gsap !== "undefined";

    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleEls = [];
      items.forEach(function (el) {
        var name = el.getAttribute("data-member-name") || "";
        var letter = el.getAttribute("data-member-letter") || "";
        var matchLetter = activeLetter === "ALL" || letter === activeLetter;
        var matchQuery = !q || name.indexOf(q) !== -1;
        var show = matchLetter && matchQuery;
        el.style.display = show ? "" : "none";
        if (show) visibleEls.push(el);
      });
      if (countEl) countEl.textContent = visibleEls.length;
      if (hasGsap && visibleEls.length > 0 && visibleEls.length <= 45) {
        window.gsap.fromTo(
          visibleEls,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.02, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }

    alphaBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeLetter = btn.getAttribute("data-letter") || "ALL";
        alphaBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
  }

  function initEventsPageGSAP() {
    var grid = document.getElementById("gpEventsCards");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".gp-ev-card"));
    var hasGsap = typeof window.gsap !== "undefined";
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasGsap && !reducedMotion && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      cards.forEach(function (card, i) {
        window.gsap.from(card, {
          y: 44,
          opacity: 0,
          clipPath: "inset(10% 0% 0% 0%)",
          duration: 0.78,
          delay: (i % 3) * 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true
          }
        });
      });
    }

    var filterInput = document.getElementById("gpEventFilter");
    if (filterInput) {
      var items = Array.prototype.slice.call(grid.querySelectorAll(".gp-ev-item"));
      filterInput.addEventListener("input", function () {
        var q = filterInput.value.trim().toLowerCase();
        var shown = [];
        items.forEach(function (el) {
          var match = !q || (el.getAttribute("data-ev-title") || "").indexOf(q) !== -1;
          el.style.display = match ? "" : "none";
          if (match) shown.push(el);
        });
        if (hasGsap && shown.length) {
          window.gsap.fromTo(
            shown,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.38, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Cinema Video Theater Playlist Switcher (Homepage)
     ------------------------------------------------------------------------ */
  function initVideoTheater() {
    var theater = document.getElementById("gpVideoTheater");
    if (!theater) return;
    var stage = document.getElementById("gpCinemaStage");
    var titleEl = document.getElementById("gpCinemaTitle");
    var idxEl = document.getElementById("gpCinemaIndex");
    var ytLink = document.getElementById("gpCinemaYtLink");
    var items = Array.prototype.slice.call(theater.querySelectorAll(".gp-playlist-item"));
    var hasGsap = typeof window.gsap !== "undefined";

    var totalPad = items.length < 10 ? "0" + items.length : "" + items.length;
    var isSubPage = window.location.pathname.indexOf("/pages/") !== -1;
    var imgPrefix = isSubPage ? "../assets/images/yt_" : "assets/images/yt_";

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var vid = item.getAttribute("data-vid");
        var ttl = item.getAttribute("data-title") || "";
        var idx = item.getAttribute("data-idx") || "01";
        items.forEach(function (i) { i.classList.toggle("is-active", i === item); });
        if (stage && vid) {
          stage.classList.remove("is-playing");
          stage.setAttribute("data-vid", vid);
          stage.setAttribute("data-title", ttl);
          stage.innerHTML =
            '<img class="gp-yt-thumb" src="' + imgPrefix + vid + '.jpg" alt="' + ttl.replace(/"/g, "&quot;") + '" />' +
            '<span class="gp-yt-play-btn" aria-label="Play Video"><i class="bi bi-play-fill"></i></span>';
          if (window.location.protocol !== "file:") {
            playYouTubeInBox(stage);
          }
        }
        if (titleEl) titleEl.textContent = ttl;
        if (idxEl) idxEl.innerHTML = idx + ' <span class="gp-total">/ ' + totalPad + '</span>';
        if (ytLink && vid) ytLink.href = "https://www.youtube.com/watch?v=" + vid;
        if (hasGsap && titleEl) {
          window.gsap.fromTo(titleEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
        }
      });
    });
  }

  function playYouTubeInBox(box) {
    var vid = box.getAttribute("data-vid");
    var ttl = box.getAttribute("data-title") || "GPCCI Video";
    if (!vid) return;
    // YouTube blocks iframe embeds with Error 153 when opened directly via file:///
    if (window.location.protocol === "file:") {
      window.open("https://www.youtube.com/watch?v=" + vid, "_blank", "noopener,noreferrer");
      return;
    }
    box.classList.add("is-playing");
    box.innerHTML =
      '<iframe src="https://www.youtube.com/embed/' + vid + '?autoplay=1&rel=0" ' +
      'title="' + ttl.replace(/"/g, "&quot;") + '" ' +
      'referrerpolicy="strict-origin-when-cross-origin" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
      'allowfullscreen></iframe>';
  }

  function initYouTubePlayers() {
    document.querySelectorAll(".gp-yt-box[data-vid]").forEach(function (box) {
      box.addEventListener("click", function () {
        if (!box.classList.contains("is-playing")) {
          playYouTubeInBox(box);
        }
      });
    });

    // Videos page live search filter
    var vInput = document.getElementById("gpVideoFilter");
    var vGrid = document.getElementById("gpVideosGrid");
    if (vInput && vGrid) {
      var vItems = Array.prototype.slice.call(vGrid.querySelectorAll(".gp-vid-item"));
      vInput.addEventListener("input", function () {
        var q = vInput.value.trim().toLowerCase();
        var shown = [];
        vItems.forEach(function (el) {
          var match = !q || (el.getAttribute("data-vid-title") || "").indexOf(q) !== -1;
          el.style.display = match ? "" : "none";
          if (match) shown.push(el);
        });
        if (typeof window.gsap !== "undefined" && shown.length) {
          window.gsap.fromTo(shown, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" });
        }
      });
    }
  }

  function initDropdownGSAP() {
    if (typeof window.gsap === "undefined") return;
    document.querySelectorAll(".gp-nav-item").forEach(function (navItem) {
      var dd = navItem.querySelector(":scope > .gp-dropdown");
      if (!dd) return;
      navItem.addEventListener("mouseenter", function () {
        var links = dd.querySelectorAll(":scope > li > a");
        window.gsap.fromTo(
          links,
          { x: -10, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.28, stagger: 0.035, ease: "power2.out", overwrite: "auto", clearProps: "transform,opacity" }
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     GSAP Event Gallery Slider (auto-used whenever gallery has > 6 photos)
     ------------------------------------------------------------------------ */
  function initGalleryCarousels() {
    var carousels = document.querySelectorAll(".gp-gsap-carousel");
    if (!carousels.length) return;
    var hasGsap = typeof window.gsap !== "undefined";

    carousels.forEach(function (root) {
      var track = root.querySelector(".gp-carousel-track");
      var slides = Array.prototype.slice.call(root.querySelectorAll(".gp-carousel-slide"));
      var prevBtn = root.querySelector(".gp-carousel-prev");
      var nextBtn = root.querySelector(".gp-carousel-next");
      var counterEl = root.querySelector(".gp-carousel-counter");
      var progFill = root.querySelector(".gp-carousel-progress-fill");
      if (!track || slides.length === 0) return;

      var idx = 0;

      function perView() {
        var w = window.innerWidth;
        if (w < 576) return 1;
        if (w < 992) return 2;
        return 3;
      }

      function maxIdx() {
        return Math.max(0, slides.length - perView());
      }

      function update(instant) {
        var mx = maxIdx();
        if (idx > mx) idx = mx;
        if (idx < 0) idx = 0;

        var slideW = slides[0].getBoundingClientRect().width;
        var gap = 16;
        var targetX = -(idx * (slideW + gap));

        if (hasGsap && !instant) {
          window.gsap.to(track, { x: targetX, duration: 0.62, ease: "power3.out", overwrite: "auto" });
        } else {
          track.style.transform = "translate3d(" + targetX + "px, 0, 0)";
        }

        var shownEnd = Math.min(slides.length, idx + perView());
        if (counterEl) {
          counterEl.textContent = (idx + 1 < 10 ? "0" : "") + (idx + 1) + " – " + (shownEnd < 10 ? "0" : "") + shownEnd + " / " + slides.length;
        }
        if (progFill) {
          var ratio = mx === 0 ? 1 : (idx + perView()) / slides.length;
          if (hasGsap && !instant) {
            window.gsap.to(progFill, { scaleX: Math.min(1, ratio), duration: 0.45, ease: "power2.out" });
          } else {
            progFill.style.transform = "scaleX(" + Math.min(1, ratio) + ")";
          }
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          idx = idx <= 0 ? maxIdx() : Math.max(0, idx - perView());
          update(false);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          idx = idx >= maxIdx() ? 0 : Math.min(maxIdx(), idx + perView());
          update(false);
        });
      }

      // Touch swipe
      var sx = 0;
      root.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].screenX; }, { passive: true });
      root.addEventListener("touchend", function (e) {
        var dx = e.changedTouches[0].screenX - sx;
        if (Math.abs(dx) > 40) {
          if (dx < 0) idx = Math.min(maxIdx(), idx + 1);
          else idx = Math.max(0, idx - 1);
          update(false);
        }
      }, { passive: true });

      window.addEventListener("resize", function () { update(true); });
      update(true);
    });
  }

  /* ------------------------------------------------------------------------
     Awwwards-Style GSAP Split-Shutter Brand Preloader
     ------------------------------------------------------------------------ */
  function initPreloader() {
    var el = document.getElementById("gpPreloader");
    if (!el) return;
    var stage = document.getElementById("gpPreStage");
    var line = document.getElementById("gpPreLine");
    var fill = document.getElementById("gpPreFill");
    var pctEl = document.getElementById("gpPrePct");
    var topShutter = el.querySelector(".gp-pre-top");
    var bottomShutter = el.querySelector(".gp-pre-bottom");
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function finishInstant() {
      el.classList.add("is-hidden");
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
    }

    if (reducedMotion || typeof window.gsap === "undefined") {
      finishInstant();
      return;
    }

    var gsap = window.gsap;
    var counter = { val: 0 };
    var tl = gsap.timeline({
      onComplete: function () {
        el.classList.add("is-hidden");
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    });

    if (stage) {
      tl.fromTo(stage, { y: 16, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.42, ease: "power3.out" });
    }
    tl.to(counter, {
      val: 100,
      duration: 0.65,
      ease: "power2.inOut",
      onUpdate: function () {
        if (pctEl) {
          var v = Math.round(counter.val);
          pctEl.textContent = (v < 10 ? "0" : "") + v + "%";
        }
      }
    }, "-=0.18");
    if (fill) {
      tl.to(fill, { scaleX: 1, duration: 0.65, ease: "power2.inOut" }, "<");
    }
    if (line) {
      tl.to(line, { scaleX: 1, duration: 0.45, ease: "power3.out" }, "-=0.25");
    }
    if (stage) {
      tl.to(stage, { y: -14, opacity: 0, duration: 0.28, ease: "power2.in" }, "+=0.05");
    }
    if (line) {
      tl.to(line, { opacity: 0, duration: 0.2 }, "<");
    }
    if (topShutter && bottomShutter) {
      tl.to(topShutter, { yPercent: -100, duration: 0.64, ease: "power4.inOut" }, "-=0.08");
      tl.to(bottomShutter, { yPercent: 100, duration: 0.64, ease: "power4.inOut" }, "<");
    }

    window.setTimeout(function () {
      if (el.parentNode) finishInstant();
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Global Sitewide GSAP Scroll Progress Bar & Universal Section Reveals
     ------------------------------------------------------------------------ */
  function initGlobalScrollFX() {
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // 1. Top reading progress bar across all 117 pages
    var bar = document.createElement("div");
    bar.className = "gp-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15
      }
    });

    // 2. Smooth universal scroll reveal for prose headings & footer columns on inner pages
    document.querySelectorAll(".gp-prose > h2, .gp-prose > h3").forEach(function (h) {
      if (h.closest(".gp-reveal")) return;
      gsap.from(h, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: h,
          start: "top 90%",
          once: true
        }
      });
    });

    var footerCols = document.querySelectorAll("#colophon .row > div");
    if (footerCols.length) {
      gsap.from(footerCols, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#colophon",
          start: "top 92%",
          once: true
        }
      });
    }
  }
})();
