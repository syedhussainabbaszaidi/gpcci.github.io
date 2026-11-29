"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const LOGO_SRC = `${BASE_PATH}/assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png`;

export default function SiteFooter() {
  const [showBackTop, setShowBackTop] = useState(false);
  const [chamberOpen, setChamberOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="gp-footer" id="colophon" role="contentinfo">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <div className="gp-footer-brand">
                <Link href="/">
                  <img src={LOGO_SRC} alt="GPCCI" />
                </Link>
                <p className="small lh-lg mb-3">
                  The German-Pakistan Chamber of Commerce &amp; Industry (GPCCI) is Pakistan’s
                  first European Bilateral chamber with the objective to promote trade, economic,
                  and commercial relations between Germany and Pakistan.
                </p>
                <div className="gp-social-row">
                  <a
                    className="gp-social-btn"
                    href="https://www.facebook.com/GPCCI"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a
                    className="gp-social-btn"
                    href="https://twitter.com/GPCCI_PK"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <i className="bi bi-twitter-x"></i>
                  </a>
                  <a
                    className="gp-social-btn"
                    href="https://www.instagram.com/gpccikhi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a
                    className="gp-social-btn"
                    href="https://www.linkedin.com/company/german-pakistan-chamber-of-commerce-industry/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a
                    className="gp-social-btn"
                    href="https://www.youtube.com/channel/UCcZ1N9SN1Xcmg9f7lMvu-GQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <i className="bi bi-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className={`col-md-6 col-lg-3 gp-ft-col${chamberOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="gp-ft-toggle"
                aria-expanded={chamberOpen}
                onClick={() => {
                  if (window.innerWidth < 768) setChamberOpen((v) => !v);
                }}
              >
                <span>The Chamber</span> <i className="bi bi-chevron-down gp-ft-arrow d-md-none"></i>
              </button>
              <ul className="gp-footer-links gp-ft-list">
                <li>
                  <Link href="/about">About GPCCI</Link>
                </li>
                <li>
                  <Link href="/ec">Executive Committee</Link>
                </li>
                <li>
                  <Link href="/gpcci-services">GPCCI Services</Link>
                </li>
                <li>
                  <Link href="/members">Membership</Link>
                </li>
                <li>
                  <Link href="/events-gpcci">Events</Link>
                </li>
                <li>
                  <Link href="/publications">Publications</Link>
                </li>
                <li>
                  <Link href="/gpcci-news">Notices &amp; Information</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className={`col-md-6 col-lg-4 gp-ft-col${contactOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="gp-ft-toggle"
                aria-expanded={contactOpen}
                onClick={() => {
                  if (window.innerWidth < 768) setContactOpen((v) => !v);
                }}
              >
                <span>Contact</span> <i className="bi bi-chevron-down gp-ft-arrow d-md-none"></i>
              </button>
              <ul className="gp-footer-links gp-footer-contact gp-ft-list">
                <li>
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>
                    2nd Floor, Plot 7-E, 9th Zamzama Commercial Lane, Phase 5, D.H.A., Karachi,
                    Pakistan.
                  </span>
                </li>
                <li>
                  <i className="bi bi-telephone-fill"></i>
                  <a href="tel:+92%2021%2035371588">+92 21 35371588</a>
                </li>
                <li>
                  <i className="bi bi-envelope-fill"></i>
                  <a href="mailto:info@gpcci.com.pk">info@gpcci.com.pk</a>
                </li>
                <li>
                  <i className="bi bi-clock-fill"></i>
                  <span>
                    Mon-Fri: 9:30 am – 5:30 pm
                    <br />
                    Closed on public holidays
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="gp-footer-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>Copyright &copy; 2026 GPCCI</div>
          </div>
        </div>
        <div className="gp-topbar-flag" aria-hidden="true"></div>
      </footer>

      <button
        type="button"
        className={`gp-back-top${showBackTop ? " is-visible" : ""}`}
        id="gpBackTop"
        aria-label="Back to Top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </>
  );
}
