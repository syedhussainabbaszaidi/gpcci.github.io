"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

gsap.registerPlugin(ScrollTrigger);

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const addListener = <T extends EventTarget>(
      el: T | null | undefined,
      event: string,
      handler: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions
    ) => {
      if (!el) return;
      el.addEventListener(event, handler, options);
      cleanups.push(() => el.removeEventListener(event, handler, options));
    };

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      /* 1. Hero Banner Slider */
      const slider = document.getElementById("gpHeroSlider");
      if (slider) {
        const slides = Array.from(slider.querySelectorAll<HTMLElement>(".gp-slide"));
        const bars = Array.from(slider.querySelectorAll<HTMLElement>(".gp-slider-bar"));
        const prevBtn = document.getElementById("gpSlidePrev");
        const nextBtn = document.getElementById("gpSlideNext");
        const curEl = document.getElementById("gpSlideCurrent");

        if (slides.length > 1) {
          const DURATION = 6.2;
          let current = 0;
          let isAnimating = false;
          let progressTween: gsap.core.Tween | null = null;
          let kenBurnsTween: gsap.core.Tween | null = null;

          const pad = (n: number) => (n < 10 ? "0" + n : "" + n);

          const resetBars = (activeIdx: number) => {
            bars.forEach((bar, i) => {
              const fill = bar.querySelector<HTMLElement>(".gp-slider-bar-fill");
              if (!fill) return;
              gsap.killTweensOf(fill);
              fill.style.transform = i < activeIdx ? "scaleX(1)" : "scaleX(0)";
            });
          };

          const startProgress = (idx: number) => {
            if (progressTween) progressTween.kill();
            resetBars(idx);
            const fill = bars[idx]?.querySelector<HTMLElement>(".gp-slider-bar-fill");
            if (!fill) return;
            progressTween = gsap.fromTo(
              fill,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: DURATION,
                ease: "none",
                onComplete: () => goTo((current + 1) % slides.length),
              }
            );
          };

          const animateSlideIn = (slide: HTMLElement) => {
            if (reducedMotion) return;
            const bgImg = slide.querySelector(".gp-slide-bg img");
            const anims = slide.querySelectorAll(".gp-slide-anim");
            const frame = slide.querySelector(".gp-slide-frame");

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
                  clearProps: "transform,opacity",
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
                  clearProps: "transform,opacity",
                }
              );
            }
          };

          const goTo = (nextIdx: number) => {
            if (isAnimating || nextIdx === current) return;
            const outgoing = slides[current];
            const incoming = slides[nextIdx];
            current = nextIdx;
            if (curEl) curEl.textContent = pad(current + 1);

            if (reducedMotion) {
              outgoing.classList.remove("is-active");
              incoming.classList.add("is-active");
              startProgress(current);
              return;
            }

            isAnimating = true;
            incoming.classList.add("is-active");
            gsap.set(incoming, { opacity: 0, zIndex: 3 });
            gsap.set(outgoing, { zIndex: 2 });

            gsap.to(incoming, {
              opacity: 1,
              duration: 0.85,
              ease: "power2.inOut",
              onStart: () => animateSlideIn(incoming),
              onComplete: () => {
                outgoing.classList.remove("is-active");
                gsap.set(outgoing, { clearProps: "zIndex,opacity" });
                gsap.set(incoming, { clearProps: "zIndex" });
                isAnimating = false;
                startProgress(current);
              },
            });
          };

          addListener(prevBtn, "click", () => goTo((current - 1 + slides.length) % slides.length));
          addListener(nextBtn, "click", () => goTo((current + 1) % slides.length));
          bars.forEach((bar, i) => addListener(bar, "click", () => goTo(i)));
          addListener(slider, "mouseenter", () => progressTween?.pause());
          addListener(slider, "mouseleave", () => progressTween?.resume());

          let startX = 0;
          addListener(
            slider,
            "touchstart",
            (e) => {
              startX = (e as TouchEvent).changedTouches[0].screenX;
            },
            { passive: true }
          );
          addListener(
            slider,
            "touchend",
            (e) => {
              const dx = (e as TouchEvent).changedTouches[0].screenX - startX;
              if (Math.abs(dx) > 45) {
                goTo(dx < 0 ? (current + 1) % slides.length : (current - 1 + slides.length) % slides.length);
              }
            },
            { passive: true }
          );

          animateSlideIn(slides[0]);
          startProgress(0);
        }
      }

      /* 2. Showcase Tabs */
      const showcaseRoot = document.getElementById("gpChamberShowcase");
      if (showcaseRoot) {
        const btns = Array.from(showcaseRoot.querySelectorAll<HTMLElement>(".gp-tab-btn"));
        const panels = Array.from(showcaseRoot.querySelectorAll<HTMLElement>(".gp-tab-panel"));
        const indicator = document.getElementById("gpTabIndicator");

        const moveIndicator = (targetBtn: HTMLElement | null, instant: boolean) => {
          if (!indicator || !targetBtn) return;
          const props = {
            x: targetBtn.offsetLeft,
            y: targetBtn.offsetTop,
            width: targetBtn.offsetWidth,
            height: targetBtn.offsetHeight,
          };
          if (!instant && !reducedMotion) {
            gsap.to(indicator, { ...props, duration: 0.42, ease: "power3.out" });
          } else {
            indicator.style.transform = `translate3d(${props.x}px, ${props.y}px, 0)`;
            indicator.style.width = `${props.width}px`;
            indicator.style.height = `${props.height}px`;
          }
        };

        const initActive = showcaseRoot.querySelector<HTMLElement>(".gp-tab-btn.is-active");
        if (initActive) {
          moveIndicator(initActive, true);
          addListener(window, "resize", () => {
            const cur = showcaseRoot.querySelector<HTMLElement>(".gp-tab-btn.is-active");
            if (cur) moveIndicator(cur, true);
          });
        }

        btns.forEach((btn) => {
          addListener(btn, "click", () => {
            const targetId = btn.getAttribute("data-tab");
            moveIndicator(btn, false);
            if (window.innerWidth < 992 && btn.scrollIntoView) {
              btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }
            btns.forEach((b) => {
              const active = b === btn;
              b.classList.toggle("is-active", active);
              b.setAttribute("aria-selected", active ? "true" : "false");
            });
            panels.forEach((p) => {
              const active = p.id === targetId;
              p.classList.toggle("is-active", active);
              if (active && !reducedMotion) {
                const cards = p.querySelectorAll(".col-sm-6, .col-md-6");
                gsap.fromTo(
                  cards,
                  { y: 28, opacity: 0, clipPath: "inset(8% 0% 0% 0%)" },
                  {
                    y: 0,
                    opacity: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 0.55,
                    stagger: 0.07,
                    ease: "power3.out",
                    clearProps: "transform,opacity,clipPath",
                  }
                );
              }
            });
          });
        });
      }

      /* 3. YouTube Players & Cinema Video Theater */
      const playYouTubeInBox = (box: HTMLElement) => {
        const vid = box.getAttribute("data-vid");
        const ttl = box.getAttribute("data-title") || "GPCCI Video";
        if (!vid) return;
        box.classList.add("is-playing");
        box.innerHTML =
          `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0" ` +
          `title="${ttl.replace(/"/g, "&quot;")}" ` +
          `referrerpolicy="strict-origin-when-cross-origin" ` +
          `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
          `allowfullscreen></iframe>`;
      };

      const theater = document.getElementById("gpVideoTheater");
      if (theater) {
        const stage = document.getElementById("gpCinemaStage");
        const titleEl = document.getElementById("gpCinemaTitle");
        const idxEl = document.getElementById("gpCinemaIndex");
        const ytLink = document.getElementById("gpCinemaYtLink") as HTMLAnchorElement | null;
        const items = Array.from(theater.querySelectorAll<HTMLElement>(".gp-playlist-item"));
        const totalPad = items.length < 10 ? "0" + items.length : "" + items.length;
        const imgPrefix = `${BASE_PATH}/assets/images/yt_`;

        items.forEach((item) => {
          addListener(item, "click", () => {
            const vid = item.getAttribute("data-vid");
            const ttl = item.getAttribute("data-title") || "";
            const idx = item.getAttribute("data-idx") || "01";
            items.forEach((i) => i.classList.toggle("is-active", i === item));
            if (stage && vid) {
              stage.classList.remove("is-playing");
              stage.setAttribute("data-vid", vid);
              stage.setAttribute("data-title", ttl);
              stage.innerHTML =
                `<img class="gp-yt-thumb" src="${imgPrefix}${vid}.jpg" alt="${ttl.replace(/"/g, "&quot;")}" />` +
                `<span class="gp-yt-play-btn" aria-label="Play Video"><i class="bi bi-play-fill"></i></span>`;
              playYouTubeInBox(stage);
            }
            if (titleEl) titleEl.textContent = ttl;
            if (idxEl) idxEl.innerHTML = `${idx} <span class="gp-total">/ ${totalPad}</span>`;
            if (ytLink && vid) ytLink.href = `https://www.youtube.com/watch?v=${vid}`;
            if (!reducedMotion && titleEl) {
              gsap.fromTo(titleEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
            }
          });
        });
      }

      document.querySelectorAll<HTMLElement>(".gp-yt-box[data-vid]").forEach((box) => {
        addListener(box, "click", () => {
          if (!box.classList.contains("is-playing")) playYouTubeInBox(box);
        });
      });

      const vInput = document.getElementById("gpVideoFilter") as HTMLInputElement | null;
      const vGrid = document.getElementById("gpVideosGrid");
      if (vInput && vGrid) {
        const vItems = Array.from(vGrid.querySelectorAll<HTMLElement>(".gp-vid-item"));
        addListener(vInput, "input", () => {
          const q = vInput.value.trim().toLowerCase();
          const shown: HTMLElement[] = [];
          vItems.forEach((el) => {
            const match = !q || (el.getAttribute("data-vid-title") || "").indexOf(q) !== -1;
            el.style.display = match ? "" : "none";
            if (match) shown.push(el);
          });
          if (!reducedMotion && shown.length) {
            gsap.fromTo(
              shown,
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
            );
          }
        });
      }

      /* 4. Members Directory Search + A-Z Filter */
      const memberGrid = document.getElementById("gpDirectoryGrid");
      const memberSearchInput = document.getElementById("gpMemberFilter") as HTMLInputElement | null;
      if (memberGrid || memberSearchInput) {
        const scope = memberGrid || document;
        const items = Array.from(scope.querySelectorAll<HTMLElement>("[data-member-name]"));
        const alphaBtns = Array.from(document.querySelectorAll<HTMLElement>(".gp-alpha-btn"));
        const countEl = document.getElementById("gpMemberCount");
        let activeLetter = "ALL";

        const applyFilter = () => {
          const q = memberSearchInput ? memberSearchInput.value.trim().toLowerCase() : "";
          const visibleEls: HTMLElement[] = [];
          items.forEach((el) => {
            const name = (el.getAttribute("data-member-name") || "").toLowerCase();
            const letter = el.getAttribute("data-member-letter") || "";
            const matchLetter = activeLetter === "ALL" || letter === activeLetter;
            const matchQuery = !q || name.indexOf(q) !== -1;
            const show = matchLetter && matchQuery;
            el.style.display = show ? "" : "none";
            if (show) visibleEls.push(el);
          });
          if (countEl) {
            countEl.textContent = memberGrid ? String(visibleEls.length) : `${visibleEls.length} organizations`;
          }
          if (!reducedMotion && visibleEls.length > 0 && visibleEls.length <= 45) {
            gsap.fromTo(
              visibleEls,
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, stagger: 0.02, ease: "power2.out", clearProps: "transform,opacity" }
            );
          }
        };

        alphaBtns.forEach((btn) => {
          addListener(btn, "click", () => {
            activeLetter = btn.getAttribute("data-letter") || "ALL";
            alphaBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
            applyFilter();
          });
        });
        addListener(memberSearchInput, "input", applyFilter);
      }

      /* 5. Events Live Search + Reveals */
      const eventsGrid = document.getElementById("gpEventsCards");
      if (eventsGrid) {
        const cards = Array.from(eventsGrid.querySelectorAll<HTMLElement>(".gp-ev-card"));
        if (!reducedMotion) {
          cards.forEach((card, i) => {
            gsap.from(card, {
              y: 44,
              opacity: 0,
              clipPath: "inset(10% 0% 0% 0%)",
              duration: 0.78,
              delay: (i % 3) * 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            });
          });
        }
        const filterInput = document.getElementById("gpEventFilter") as HTMLInputElement | null;
        if (filterInput) {
          const items = Array.from(eventsGrid.querySelectorAll<HTMLElement>(".gp-ev-item"));
          addListener(filterInput, "input", () => {
            const q = filterInput.value.trim().toLowerCase();
            const shown: HTMLElement[] = [];
            items.forEach((el) => {
              const match = !q || (el.getAttribute("data-ev-title") || "").indexOf(q) !== -1;
              el.style.display = match ? "" : "none";
              if (match) shown.push(el);
            });
            if (!reducedMotion && shown.length) {
              gsap.fromTo(
                shown,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.38, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" }
              );
            }
          });
        }
      }

      /* 6. Gallery Carousels */
      document.querySelectorAll<HTMLElement>(".gp-gsap-carousel").forEach((root) => {
        const track = root.querySelector<HTMLElement>(".gp-carousel-track");
        const slides = Array.from(root.querySelectorAll<HTMLElement>(".gp-carousel-slide"));
        const prevBtn = root.querySelector(".gp-carousel-prev");
        const nextBtn = root.querySelector(".gp-carousel-next");
        const counterEl = root.querySelector(".gp-carousel-counter");
        const progFill = root.querySelector<HTMLElement>(".gp-carousel-progress-fill");
        if (!track || slides.length === 0) return;

        let idx = 0;
        const perView = () => (window.innerWidth < 576 ? 1 : window.innerWidth < 992 ? 2 : 3);
        const maxIdx = () => Math.max(0, slides.length - perView());

        const update = (instant: boolean) => {
          const mx = maxIdx();
          if (idx > mx) idx = mx;
          if (idx < 0) idx = 0;
          const slideW = slides[0].getBoundingClientRect().width;
          const targetX = -(idx * (slideW + 16));

          if (!instant && !reducedMotion) {
            gsap.to(track, { x: targetX, duration: 0.62, ease: "power3.out", overwrite: "auto" });
          } else {
            track.style.transform = `translate3d(${targetX}px, 0, 0)`;
          }

          const shownEnd = Math.min(slides.length, idx + perView());
          if (counterEl) {
            counterEl.textContent =
              `${idx + 1 < 10 ? "0" : ""}${idx + 1} – ${shownEnd < 10 ? "0" : ""}${shownEnd} / ${slides.length}`;
          }
          if (progFill) {
            const ratio = mx === 0 ? 1 : (idx + perView()) / slides.length;
            if (!instant && !reducedMotion) {
              gsap.to(progFill, { scaleX: Math.min(1, ratio), duration: 0.45, ease: "power2.out" });
            } else {
              progFill.style.transform = `scaleX(${Math.min(1, ratio)})`;
            }
          }
        };

        addListener(prevBtn, "click", () => {
          idx = idx <= 0 ? maxIdx() : Math.max(0, idx - perView());
          update(false);
        });
        addListener(nextBtn, "click", () => {
          idx = idx >= maxIdx() ? 0 : Math.min(maxIdx(), idx + perView());
          update(false);
        });

        let sx = 0;
        addListener(root, "touchstart", (e) => { sx = (e as TouchEvent).changedTouches[0].screenX; }, { passive: true });
        addListener(root, "touchend", (e) => {
          const dx = (e as TouchEvent).changedTouches[0].screenX - sx;
          if (Math.abs(dx) > 40) {
            idx = dx < 0 ? Math.min(maxIdx(), idx + 1) : Math.max(0, idx - 1);
            update(false);
          }
        }, { passive: true });

        addListener(window, "resize", () => update(true));
        update(true);
      });

      /* 7. Gallery Lightbox */
      const imgExtRe = /\.(jpe?g|png|gif|webp|svg)(\?.*)?$/i;
      const lbLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("main a[href]")).filter((a) =>
        imgExtRe.test(a.getAttribute("href") || "")
      );
      if (lbLinks.length > 0) {
        const backdrop = document.createElement("div");
        backdrop.className = "gpcci-lightbox-backdrop";
        backdrop.innerHTML =
          '<button type="button" class="gpcci-lightbox-close" aria-label="Close">&times;</button>' +
          '<button type="button" class="gpcci-lightbox-prev" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>' +
          '<div class="gpcci-lightbox-content"><img alt="" /><div class="gpcci-lightbox-caption"></div></div>' +
          '<button type="button" class="gpcci-lightbox-next" aria-label="Next"><i class="bi bi-chevron-right"></i></button>';
        document.body.appendChild(backdrop);
        cleanups.push(() => {
          backdrop.remove();
          document.body.style.overflow = "";
        });

        const lbImg = backdrop.querySelector<HTMLImageElement>("img")!;
        const lbCap = backdrop.querySelector<HTMLElement>(".gpcci-lightbox-caption")!;
        let idx = 0;

        const openAt = (i: number) => {
          idx = (i + lbLinks.length) % lbLinks.length;
          const a = lbLinks[idx];
          const img = a.querySelector("img");
          lbImg.src = a.getAttribute("href") || "";
          lbImg.alt = img?.alt || a.getAttribute("title") || "";
          lbCap.textContent = a.getAttribute("data-caption") || lbImg.alt || "";
          backdrop.classList.add("is-open");
          document.body.style.overflow = "hidden";
        };
        const closeLb = () => {
          backdrop.classList.remove("is-open");
          document.body.style.overflow = "";
        };

        lbLinks.forEach((a, i) => {
          addListener(a, "click", (e) => {
            e.preventDefault();
            openAt(i);
          });
        });
        addListener(backdrop.querySelector(".gpcci-lightbox-close"), "click", closeLb);
        addListener(backdrop.querySelector(".gpcci-lightbox-prev"), "click", () => openAt(idx - 1));
        addListener(backdrop.querySelector(".gpcci-lightbox-next"), "click", () => openAt(idx + 1));
        addListener(backdrop, "click", (e) => {
          if (e.target === backdrop) closeLb();
        });
        addListener(document, "keydown", (e) => {
          if (!backdrop.classList.contains("is-open")) return;
          const ke = e as KeyboardEvent;
          if (ke.key === "Escape") closeLb();
          else if (ke.key === "ArrowLeft") openAt(idx - 1);
          else if (ke.key === "ArrowRight") openAt(idx + 1);
        });
      }

      /* 8. Frontend Form Validation */
      document.querySelectorAll<HTMLFormElement>("main form").forEach((form) => {
        form.setAttribute("novalidate", "novalidate");
        addListener(form, "submit", (e) => {
          e.preventDefault();
          form.querySelector(".gpcci-form-feedback")?.remove();
          form.querySelectorAll(".gpcci-field-invalid").forEach((el) =>
            el.classList.remove("gpcci-field-invalid")
          );

          let errMsg = "";
          form
            .querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
              "input:not([type=hidden]):not([type=submit]), textarea, select"
            )
            .forEach((field) => {
              const req = field.hasAttribute("required");
              const val = (field.value || "").trim();
              if (req && !val) {
                field.classList.add("gpcci-field-invalid");
                if (!errMsg) errMsg = "Please complete all required fields.";
              } else if (
                val &&
                field instanceof HTMLInputElement &&
                field.type === "email" &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
              ) {
                field.classList.add("gpcci-field-invalid");
                if (!errMsg) errMsg = "Please enter a valid email address.";
              }
            });

          const fb = document.createElement("div");
          fb.className = "gpcci-form-feedback " + (errMsg ? "is-error" : "is-success");
          fb.textContent =
            errMsg ||
            "Thank you! Your inquiry has been validated. For immediate secretariat assistance, email info@gpcci.com.pk or call +92 21 35371588.";
          if (!errMsg) form.reset();
          form.appendChild(fb);
        });
      });

      /* 9. Cursor Spotlight */
      document.querySelectorAll<HTMLElement>(".gp-mini-service, .gp-diplomat-card").forEach((card) => {
        addListener(card, "mousemove", (e) => {
          const me = e as MouseEvent;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${me.clientX - rect.left}px`);
          card.style.setProperty("--my", `${me.clientY - rect.top}px`);
        });
      });

      /* 10. Scroll-Triggered GSAP Animations */
      if (!reducedMotion) {
        // Scroll reading progress bar
        const bar = document.createElement("div");
        bar.className = "gp-scroll-progress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);
        cleanups.push(() => bar.remove());

        gsap.to(bar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });

        const heroItems = document.querySelectorAll(".gp-page-hero .gp-hero-anim");
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 26,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        document.querySelectorAll(".gp-reveal").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.78,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        const sponsorCard = document.querySelector(".gp-sponsor-card");
        if (sponsorCard) {
          gsap.from(sponsorCard, {
            y: 32,
            scale: 0.97,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: sponsorCard, start: "top 90%", once: true },
          });
        }

        const pillarCards = document.querySelectorAll(".gp-pillars-grid .gp-pillar-card");
        if (pillarCards.length > 0) {
          gsap.from(pillarCards, {
            y: 44,
            opacity: 0,
            clipPath: "inset(12% 0% 0% 0%)",
            duration: 0.85,
            stagger: 0.13,
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
            scrollTrigger: { trigger: ".gp-pillars-grid", start: "top 84%", once: true },
          });
          gsap.from(".gp-pillars-grid .gp-pillar-links li", {
            x: -14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.04,
            delay: 0.25,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: ".gp-pillars-grid", start: "top 84%", once: true },
          });
        }

        const aboutGrid = document.querySelector(".gp-about-anim");
        if (aboutGrid) {
          gsap.from(aboutGrid.children, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: aboutGrid, start: "top 84%", once: true },
          });
        }

        document.querySelectorAll(".gp-diplomat-grid .gp-diplomat-card").forEach((card, i) => {
          const photo = card.querySelector(".gp-diplomat-photo");
          const rule = card.querySelector(".gp-diplomat-rule");
          const bodyItems = card.querySelectorAll(".gp-diplomat-role, .gp-diplomat-name, .gp-diplomat-bio");
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } });
          tl.from(card, { y: 44, opacity: 0, duration: 0.85, delay: i * 0.14, ease: "power3.out", clearProps: "transform,opacity" });
          if (photo) tl.from(photo, { clipPath: "inset(0% 100% 0% 0%)", duration: 0.9, ease: "power3.out", clearProps: "clipPath" }, "-=0.65");
          if (rule) tl.from(rule, { scaleX: 0, duration: 0.65, ease: "power2.out", clearProps: "transform" }, "-=0.55");
          if (bodyItems.length) tl.from(bodyItems, { y: 18, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out", clearProps: "transform,opacity" }, "-=0.55");
        });

        document.querySelectorAll(".gp-stagger-grid").forEach((grid) => {
          if (!grid.children.length) return;
          gsap.from(grid.children, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: { amount: 0.45, from: "start" },
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: grid, start: "top 86%", once: true },
          });
        });

        document.querySelectorAll<HTMLElement>(".gp-counter").forEach((el) => {
          const target = parseInt(el.getAttribute("data-target") || "", 10);
          if (isNaN(target)) return;
          const suffix = el.getAttribute("data-suffix") || "";
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toLocaleString() + suffix;
            },
          });
        });

        // Services & About parallax hero + ticker + rows
        const srvHeroBg = document.querySelector(".gp-srv-hero-bg");
        if (srvHeroBg) {
          gsap.to(srvHeroBg, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: { trigger: ".gp-srv-hero", start: "top top", end: "bottom top", scrub: true },
          });
        }
        const srvHeroAnims = document.querySelectorAll(".gp-srv-hero .gp-hero-anim");
        if (srvHeroAnims.length) {
          gsap.from(srvHeroAnims, {
            y: 32,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
        const ticker = document.querySelector(".gp-ticker-track");
        if (ticker) {
          gsap.to(ticker, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        }
        document.querySelectorAll(".gp-srv-row").forEach((row) => {
          const imgFrame = row.querySelector(".gp-srv-img-frame");
          const textCol = row.querySelector(".gp-srv-text-col");
          const bigNum = row.querySelector(".gp-srv-bignum");
          if (imgFrame) {
            gsap.from(imgFrame, {
              clipPath: "inset(0% 100% 0% 0%)",
              scale: 0.96,
              opacity: 0,
              duration: 1.0,
              ease: "power3.out",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: { trigger: row, start: "top 82%", once: true },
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
              scrollTrigger: { trigger: row, start: "top 82%", once: true },
            });
          }
          if (bigNum) {
            gsap.to(bigNum, {
              y: -18,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
            });
          }
        });

        document.querySelectorAll(".gp-prose > h2, .gp-prose > h3").forEach((h) => {
          if (h.closest(".gp-reveal")) return;
          gsap.from(h, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: h, start: "top 90%", once: true },
          });
        });

        const footerCols = document.querySelectorAll("#colophon .row > div");
        if (footerCols.length) {
          gsap.from(footerCols, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: "#colophon", start: "top 92%", once: true },
          });
        }
      }

      ScrollTrigger.refresh();
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
