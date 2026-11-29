"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const LOGO_SRC = `${BASE_PATH}/assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png`;

const SOCIAL_LINKS = [
  { href: "https://www.facebook.com/GPCCI", label: "Facebook", icon: "bi-facebook" },
  { href: "https://twitter.com/GPCCI_PK", label: "Twitter", icon: "bi-twitter-x" },
  { href: "https://www.instagram.com/gpccikhi/", label: "Instagram", icon: "bi-instagram" },
  {
    href: "https://www.linkedin.com/company/german-pakistan-chamber-of-commerce-industry/",
    label: "LinkedIn",
    icon: "bi-linkedin",
  },
  {
    href: "https://www.youtube.com/channel/UCcZ1N9SN1Xcmg9f7lMvu-GQ",
    label: "YouTube",
    icon: "bi-youtube",
  },
];

const NEWSLETTERS = [
  {
    href: "https://drive.google.com/drive/folders/1v_-oxwSpeEGEt63t3FSJB3sj3AQWAVC2",
    label: "GPCCI Newsletter 2023-2024 – Issue #01",
  },
  {
    href: "https://drive.google.com/file/d/1NYuDYKin4OOocwkTEc571n76TjRy3Hps",
    label: "GPCCI Newsletter 2023-2024 – Issue #02",
  },
  {
    href: "https://drive.google.com/file/d/18ftgHeNfqciciXUQo4-sx4y-6_m7b7dy/view?usp=sharing",
    label: "GPCCI Newsletter 2023-2024 – Issue #03",
  },
];

const ELECTIONS = [
  {
    href: "https://drive.google.com/drive/folders/1TpdnbWwHob6mgCPbTVtdQahTB126UAcN?usp=sharing",
    label: "Election 2026",
  },
  {
    href: "https://drive.google.com/drive/folders/1_uaFCV-f3AnzLk2wGP7xuRVtP4unbwkg",
    label: "Election 2024",
  },
  {
    href: "https://drive.google.com/drive/u/0/folders/142A-Ba1u2O5uuYztIlzb60PMk0oD9FmR",
    label: "Election 2023",
  },
  {
    href: "https://drive.google.com/drive/folders/1LWu4ia43mFJq_t-OGpUSx9sMdnrjRzBY",
    label: "Election 2022",
  },
  {
    href: "https://drive.google.com/drive/folders/1r6j4EBzGl1HbBl89ZIEVm_3ZZNnLvSCT?usp=sharing",
    label: "Election 2021",
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const normalizedPath = (pathname || "/").replace(/\/$/, "") || "/";

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSubpanel, setActiveSubpanel] = useState<"chamber" | "elections" | null>(null);
  const [showPreloader, setShowPreloader] = useState(true);

  const preloaderRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isActive = (href: string) => normalizedPath === href;

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
    setActiveSubpanel(null);
  }, [pathname]);

  // Sticky header state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock & Escape key for mobile drawer
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    if (!drawerOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setActiveSubpanel(null);
      }
    };
    document.addEventListener("keydown", onKey);

    if (drawerRef.current) {
      const rows = drawerRef.current.querySelectorAll(
        ".gp-mobile-panel > .gp-mobile-nav > .gp-mobile-group"
      );
      gsap.fromTo(
        rows,
        { x: 22, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Desktop dropdown hover GSAP stagger
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const cleanups: Array<() => void> = [];
    header.querySelectorAll(".gp-nav-item").forEach((navItem) => {
      const dd = navItem.querySelector(":scope > .gp-dropdown");
      if (!dd) return;
      const onEnter = () => {
        const links = dd.querySelectorAll(":scope > li > a");
        gsap.fromTo(
          links,
          { x: -10, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.28,
            stagger: 0.035,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      };
      navItem.addEventListener("mouseenter", onEnter);
      cleanups.push(() => navItem.removeEventListener("mouseenter", onEnter));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  // Split-shutter brand preloader (once per initial load)
  useEffect(() => {
    const el = preloaderRef.current;
    if (!el) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setShowPreloader(false);
      return;
    }

    const stage = el.querySelector("#gpPreStage");
    const line = el.querySelector("#gpPreLine");
    const fill = el.querySelector("#gpPreFill");
    const pctEl = el.querySelector("#gpPrePct");
    const topShutter = el.querySelector(".gp-pre-top");
    const bottomShutter = el.querySelector(".gp-pre-bottom");

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setShowPreloader(false),
    });

    if (stage) {
      tl.fromTo(
        stage,
        { y: 16, opacity: 0, filter: "blur(6px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.35, ease: "power3.out" }
      );
    }
    tl.to(
      counter,
      {
        val: 100,
        duration: 0.55,
        ease: "power2.inOut",
        onUpdate: () => {
          if (pctEl) {
            const v = Math.round(counter.val);
            pctEl.textContent = (v < 10 ? "0" : "") + v + "%";
          }
        },
      },
      "-=0.15"
    );
    if (fill) tl.to(fill, { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, "<");
    if (line) tl.to(line, { scaleX: 1, duration: 0.35, ease: "power3.out" }, "-=0.2");
    if (stage) tl.to(stage, { y: -14, opacity: 0, duration: 0.22, ease: "power2.in" }, "+=0.04");
    if (line) tl.to(line, { opacity: 0, duration: 0.16 }, "<");
    if (topShutter && bottomShutter) {
      tl.to(topShutter, { yPercent: -100, duration: 0.52, ease: "power4.inOut" }, "-=0.06");
      tl.to(bottomShutter, { yPercent: 100, duration: 0.52, ease: "power4.inOut" }, "<");
    }

    const fallback = window.setTimeout(() => setShowPreloader(false), 2200);
    return () => {
      window.clearTimeout(fallback);
      tl.kill();
    };
  }, []);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setActiveSubpanel(null);
  };

  return (
    <>
      {showPreloader && (
        <div className="gp-preloader" id="gpPreloader" ref={preloaderRef} aria-hidden="true">
          <div className="gp-pre-shutter gp-pre-top"></div>
          <div className="gp-pre-shutter gp-pre-bottom"></div>
          <div className="gp-pre-line" id="gpPreLine"></div>
          <div className="gp-pre-stage" id="gpPreStage">
            <div className="gp-pre-logo-wrap">
              <img className="gp-preloader-logo" src={LOGO_SRC} alt="GPCCI" />
            </div>
            <div className="gp-pre-progress-wrap">
              <div className="gp-pre-track">
                <span className="gp-pre-fill" id="gpPreFill"></span>
              </div>
              <div className="gp-pre-meta">
                <span>GERMAN-PAKISTAN CHAMBER</span>
                <span className="gp-pre-pct" id="gpPrePct">
                  00%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="gp-topbar-flag" aria-hidden="true"></div>
      <div className="gp-topbar">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex flex-wrap align-items-center gap-3">
            <a href="tel:+92%2021%2035371588">
              <i className="bi bi-telephone me-1 text-warning"></i>+92 21 35371588
            </a>
            <a href="mailto:info@gpcci.com.pk">
              <i className="bi bi-envelope me-1 text-warning"></i>info@gpcci.com.pk
            </a>
            <span className="d-none d-lg-inline">
              <i className="bi bi-clock me-1 text-warning"></i>Mon-Fri: 9:30 am – 5:30 pm
            </span>
          </div>
          <div className="d-flex align-items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <i className={`bi ${s.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      <header
        className={`gp-header${scrolled ? " is-scrolled" : ""}`}
        id="masthead"
        ref={headerRef}
        role="banner"
      >
        <div className="container gp-navbar-inner">
          <Link className="gp-brand" href="/" aria-label="GPCCI">
            <img src={LOGO_SRC} alt="GPCCI" />
          </Link>

          <nav className="d-none d-xl-flex align-items-center" aria-label="Primary Navigation">
            <ul className="gp-nav">
              <li className="gp-nav-item">
                <a
                  className="gp-nav-link"
                  href="#chamber"
                  onClick={(e) => e.preventDefault()}
                >
                  The Chamber <i className="bi bi-chevron-down"></i>
                </a>
                <ul className="gp-dropdown">
                  <li className="gp-dropdown-sub-wrap">
                    <a
                      href="https://drive.google.com/file/d/1TOCtyxTr8txH1EUPc6DnuxBtAx5LUH4D/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="gp-dd-label">
                        <span className="gp-dd-ico">
                          <i className="bi bi-newspaper"></i>
                        </span>
                        <span>GPCCI Newsletter</span>
                      </span>{" "}
                      <i className="bi bi-chevron-right"></i>
                    </a>
                    <ul className="gp-dropdown-sub">
                      {NEWSLETTERS.map((n) => (
                        <li key={n.href}>
                          <a href={n.href} target="_blank" rel="noopener noreferrer">
                            <span className="gp-dd-label">
                              <span className="gp-dd-ico">
                                <i className="bi bi-file-earmark-text"></i>
                              </span>
                              <span>{n.label}</span>
                            </span>{" "}
                            <i className="bi bi-box-arrow-up-right"></i>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li>
                    <Link
                      href="/gpcci-services"
                      className={isActive("/gpcci-services") ? "is-active" : undefined}
                    >
                      <span className="gp-dd-label">
                        <span className="gp-dd-ico">
                          <i className="bi bi-briefcase"></i>
                        </span>
                        <span>GPCCI Services</span>
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/ec" className={isActive("/ec") ? "is-active" : undefined}>
                      <span className="gp-dd-label">
                        <span className="gp-dd-ico">
                          <i className="bi bi-people"></i>
                        </span>
                        <span>Executive Committee</span>
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/publications"
                      className={isActive("/publications") ? "is-active" : undefined}
                    >
                      <span className="gp-dd-label">
                        <span className="gp-dd-ico">
                          <i className="bi bi-journal-richtext"></i>
                        </span>
                        <span>Publications</span>
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/gpcci-news"
                      className={isActive("/gpcci-news") ? "is-active" : undefined}
                    >
                      <span className="gp-dd-label">
                        <span className="gp-dd-ico">
                          <i className="bi bi-megaphone"></i>
                        </span>
                        <span>Notices &amp; Information</span>
                      </span>
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="gp-nav-item">
                <Link
                  className={`gp-nav-link${isActive("/members") ? " is-active" : ""}`}
                  href="/members"
                >
                  Membership
                </Link>
              </li>

              <li className="gp-nav-item">
                <a
                  className="gp-nav-link"
                  href="#elections"
                  onClick={(e) => e.preventDefault()}
                >
                  Elections <i className="bi bi-chevron-down"></i>
                </a>
                <ul className="gp-dropdown">
                  {ELECTIONS.map((el) => (
                    <li key={el.label}>
                      <a href={el.href} target="_blank" rel="noopener noreferrer">
                        <span className="gp-dd-label">
                          <span className="gp-dd-ico">
                            <i className="bi bi-check2-square"></i>
                          </span>
                          <span>{el.label}</span>
                        </span>{" "}
                        <i className="bi bi-box-arrow-up-right"></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="gp-nav-item">
                <Link
                  className={`gp-nav-link${isActive("/podcast") ? " is-active" : ""}`}
                  href="/podcast"
                >
                  Podcast
                </Link>
              </li>
              <li className="gp-nav-item">
                <Link
                  className={`gp-nav-link${isActive("/events-gpcci") ? " is-active" : ""}`}
                  href="/events-gpcci"
                >
                  Events
                </Link>
              </li>
              <li className="gp-nav-item">
                <Link
                  className={`gp-nav-link${isActive("/videos") ? " is-active" : ""}`}
                  href="/videos"
                >
                  Videos
                </Link>
              </li>
              <li className="gp-nav-item">
                <Link
                  className={`gp-nav-link${isActive("/press-media") ? " is-active" : ""}`}
                  href="/press-media"
                >
                  Press &amp; Media
                </Link>
              </li>
            </ul>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <Link href="/contact" className="gp-btn gp-btn-navy d-none d-xl-inline-flex">
              Contact
            </Link>
            <button
              type="button"
              className={`gp-hamburger d-xl-none${drawerOpen ? " is-open" : ""}`}
              id="gpMobileTrigger"
              aria-label="Menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`gp-mobile-drawer${drawerOpen ? " is-open" : ""}`}
        id="gpMobileDrawer"
        ref={drawerRef}
        aria-hidden={!drawerOpen}
      >
        <div className="gp-mobile-backdrop" id="gpMobileBackdrop" onClick={closeDrawer}></div>
        <div className="gp-mobile-panel" role="dialog" aria-label="Mobile Navigation">
          <div className="gp-topbar-flag" aria-hidden="true"></div>
          <div className="gp-mobile-head">
            <Link href="/" onClick={closeDrawer}>
              <img src={LOGO_SRC} alt="GPCCI" />
            </Link>
            <button
              type="button"
              className="gp-mobile-close"
              id="gpMobileClose"
              aria-label="Close"
              onClick={closeDrawer}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <ul className="gp-mobile-nav">
            <li className="gp-mobile-group">
              <button
                type="button"
                className="gp-mobile-toggle"
                onClick={() => setActiveSubpanel("chamber")}
              >
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-building"></i>
                  </span>
                  <span>The Chamber</span>
                </span>{" "}
                <i className="bi bi-chevron-right gp-mob-next"></i>
              </button>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/members" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-people"></i>
                  </span>
                  <span>Membership</span>
                </span>
              </Link>
            </li>
            <li className="gp-mobile-group">
              <button
                type="button"
                className="gp-mobile-toggle"
                onClick={() => setActiveSubpanel("elections")}
              >
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-check2-square"></i>
                  </span>
                  <span>Elections</span>
                </span>{" "}
                <i className="bi bi-chevron-right gp-mob-next"></i>
              </button>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/podcast" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-mic"></i>
                  </span>
                  <span>Podcast</span>
                </span>
              </Link>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/events-gpcci" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-calendar-event"></i>
                  </span>
                  <span>Events</span>
                </span>
              </Link>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/videos" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-play-btn"></i>
                  </span>
                  <span>Videos</span>
                </span>
              </Link>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/press-media" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-newspaper"></i>
                  </span>
                  <span>Press &amp; Media</span>
                </span>
              </Link>
            </li>
            <li className="gp-mobile-group">
              <Link className="gp-mobile-toggle" href="/contact" onClick={closeDrawer}>
                <span className="gp-dd-label">
                  <span className="gp-dd-ico">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <span>Contact</span>
                </span>
              </Link>
            </li>
          </ul>

          <div className="gp-mobile-foot">
            <a className="gp-mf-link" href="tel:+92%2021%2035371588">
              <i className="bi bi-telephone-fill"></i> +92 21 35371588
            </a>
            <a className="gp-mf-link" href="mailto:info@gpcci.com.pk">
              <i className="bi bi-envelope-fill"></i> info@gpcci.com.pk
            </a>
            <div className="gp-social-row mt-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  className="gp-social-btn"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  <i className={`bi ${s.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Second Sliding Drawer: The Chamber */}
          <div
            className={`gp-mobile-subpanel${activeSubpanel === "chamber" ? " is-open" : ""}`}
            id="gpSubChamber"
            aria-hidden={activeSubpanel !== "chamber"}
          >
            <div className="gp-topbar-flag" aria-hidden="true"></div>
            <div className="gp-subpanel-head">
              <button
                type="button"
                className="gp-subpanel-back"
                onClick={() => setActiveSubpanel(null)}
              >
                <i className="bi bi-arrow-left"></i> Back
              </button>
              <span className="gp-subpanel-title">The Chamber</span>
              <button
                type="button"
                className="gp-mobile-close gp-subpanel-close"
                aria-label="Close"
                onClick={closeDrawer}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <ul className="gp-mobile-nav">
              <li className="gp-mobile-group">
                <a
                  className="gp-mobile-toggle"
                  href="https://drive.google.com/file/d/1TOCtyxTr8txH1EUPc6DnuxBtAx5LUH4D/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="gp-dd-label">
                    <span className="gp-dd-ico">
                      <i className="bi bi-newspaper"></i>
                    </span>
                    <span>GPCCI Newsletter</span>
                  </span>{" "}
                  <i className="bi bi-box-arrow-up-right small text-warning"></i>
                </a>
              </li>
              {NEWSLETTERS.map((n) => (
                <li className="gp-mobile-group" key={n.href}>
                  <a
                    className="gp-mobile-toggle"
                    href={n.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="gp-dd-label">
                      <span className="gp-dd-ico">
                        <i className="bi bi-file-earmark-text"></i>
                      </span>
                      <span>{n.label}</span>
                    </span>{" "}
                    <i className="bi bi-box-arrow-up-right small text-warning"></i>
                  </a>
                </li>
              ))}
              <li className="gp-mobile-group">
                <Link className="gp-mobile-toggle" href="/gpcci-services" onClick={closeDrawer}>
                  <span className="gp-dd-label">
                    <span className="gp-dd-ico">
                      <i className="bi bi-briefcase"></i>
                    </span>
                    <span>GPCCI Services</span>
                  </span>
                </Link>
              </li>
              <li className="gp-mobile-group">
                <Link className="gp-mobile-toggle" href="/ec" onClick={closeDrawer}>
                  <span className="gp-dd-label">
                    <span className="gp-dd-ico">
                      <i className="bi bi-people"></i>
                    </span>
                    <span>Executive Committee</span>
                  </span>
                </Link>
              </li>
              <li className="gp-mobile-group">
                <Link className="gp-mobile-toggle" href="/publications" onClick={closeDrawer}>
                  <span className="gp-dd-label">
                    <span className="gp-dd-ico">
                      <i className="bi bi-journal-richtext"></i>
                    </span>
                    <span>Publications</span>
                  </span>
                </Link>
              </li>
              <li className="gp-mobile-group">
                <Link className="gp-mobile-toggle" href="/gpcci-news" onClick={closeDrawer}>
                  <span className="gp-dd-label">
                    <span className="gp-dd-ico">
                      <i className="bi bi-megaphone"></i>
                    </span>
                    <span>Notices &amp; Information</span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Second Sliding Drawer: Elections */}
          <div
            className={`gp-mobile-subpanel${activeSubpanel === "elections" ? " is-open" : ""}`}
            id="gpSubElections"
            aria-hidden={activeSubpanel !== "elections"}
          >
            <div className="gp-topbar-flag" aria-hidden="true"></div>
            <div className="gp-subpanel-head">
              <button
                type="button"
                className="gp-subpanel-back"
                onClick={() => setActiveSubpanel(null)}
              >
                <i className="bi bi-arrow-left"></i> Back
              </button>
              <span className="gp-subpanel-title">Elections</span>
              <button
                type="button"
                className="gp-mobile-close gp-subpanel-close"
                aria-label="Close"
                onClick={closeDrawer}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <ul className="gp-mobile-nav">
              {ELECTIONS.map((el) => (
                <li className="gp-mobile-group" key={el.label}>
                  <a
                    className="gp-mobile-toggle"
                    href={el.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="gp-dd-label">
                      <span className="gp-dd-ico">
                        <i className="bi bi-check2-square"></i>
                      </span>
                      <span>{el.label}</span>
                    </span>{" "}
                    <i className="bi bi-box-arrow-up-right small text-warning"></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
