/* ==========================================================================
   GPCCI Header & Footer Components — Exact Live gpcci.com.pk Navigation Tree
   Font: Outfit | Premium Dark-Navy & Gold Dropdowns + Nested Flyout Submenu
   ========================================================================== */
(function () {
  "use strict";

  function buildHeader(r) {
    return (
      '<div class="gp-preloader" id="gpPreloader" aria-hidden="true">' +
      '  <div class="gp-pre-shutter gp-pre-top"></div>' +
      '  <div class="gp-pre-shutter gp-pre-bottom"></div>' +
      '  <div class="gp-pre-line" id="gpPreLine"></div>' +
      '  <div class="gp-pre-stage" id="gpPreStage">' +
      '    <div class="gp-pre-logo-wrap">' +
      '      <img class="gp-preloader-logo" src="' + r + 'assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png" alt="GPCCI" />' +
      '    </div>' +
      '    <div class="gp-pre-progress-wrap">' +
      '      <div class="gp-pre-track"><span class="gp-pre-fill" id="gpPreFill"></span></div>' +
      '      <div class="gp-pre-meta">' +
      '        <span>GERMAN-PAKISTAN CHAMBER</span>' +
      '        <span class="gp-pre-pct" id="gpPrePct">00%</span>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="gp-topbar-flag" aria-hidden="true"></div>' +
      '<div class="gp-topbar">' +
      '  <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2">' +
      '    <div class="d-flex flex-wrap align-items-center gap-3">' +
      '      <a href="tel:+92%2021%2035371588"><i class="bi bi-telephone me-1 text-warning"></i>+92 21 35371588</a>' +
      '      <a href="mailto:info@gpcci.com.pk"><i class="bi bi-envelope me-1 text-warning"></i>info@gpcci.com.pk</a>' +
      '      <span class="d-none d-lg-inline"><i class="bi bi-clock me-1 text-warning"></i>Mon-Fri: 9:30 am – 5:30 pm</span>' +
      '    </div>' +
      '    <div class="d-flex align-items-center gap-3">' +
      '      <a href="https://www.facebook.com/GPCCI" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook"></i></a>' +
      '      <a href="https://twitter.com/GPCCI_PK" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>' +
      '      <a href="https://www.instagram.com/gpccikhi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
      '      <a href="https://www.linkedin.com/company/german-pakistan-chamber-of-commerce-industry/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>' +
      '      <a href="https://www.youtube.com/channel/UCcZ1N9SN1Xcmg9f7lMvu-GQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="bi bi-youtube"></i></a>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<header class="gp-header" id="masthead" role="banner">' +
      '  <div class="container gp-navbar-inner">' +
      '    <a class="gp-brand" href="' + r + 'index.html" aria-label="GPCCI">' +
      '      <img src="' + r + 'assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png" alt="GPCCI" />' +
      '    </a>' +
      '    <nav class="d-none d-xl-flex align-items-center" aria-label="Primary Navigation">' +
      '      <ul class="gp-nav">' +
      '        <li class="gp-nav-item">' +
      '          <a class="gp-nav-link" href="#">The Chamber <i class="bi bi-chevron-down"></i></a>' +
      '          <ul class="gp-dropdown">' +
      '            <li class="gp-dropdown-sub-wrap">' +
      '              <a href="https://drive.google.com/file/d/1TOCtyxTr8txH1EUPc6DnuxBtAx5LUH4D/view?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-newspaper"></i></span><span>GPCCI Newsletter</span></span> <i class="bi bi-chevron-right"></i></a>' +
      '              <ul class="gp-dropdown-sub">' +
      '                <li><a href="https://drive.google.com/drive/folders/1v_-oxwSpeEGEt63t3FSJB3sj3AQWAVC2" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #01</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '                <li><a href="https://drive.google.com/file/d/1NYuDYKin4OOocwkTEc571n76TjRy3Hps" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #02</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '                <li><a href="https://drive.google.com/file/d/18ftgHeNfqciciXUQo4-sx4y-6_m7b7dy/view?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #03</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '              </ul>' +
      '            </li>' +
      '            <li><a href="' + r + 'pages/gpcci-services.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-briefcase"></i></span><span>GPCCI Services</span></span></a></li>' +
      '            <li><a href="' + r + 'pages/ec.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-people"></i></span><span>Executive Committee</span></span></a></li>' +
      '            <li><a href="' + r + 'pages/publications.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-journal-richtext"></i></span><span>Publications</span></span></a></li>' +
      '            <li><a href="' + r + 'pages/gpcci-news.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-megaphone"></i></span><span>Notices &amp; Information</span></span></a></li>' +
      '          </ul>' +
      '        </li>' +
      '        <li class="gp-nav-item"><a class="gp-nav-link" href="' + r + 'pages/members.html">Membership</a></li>' +
      '        <li class="gp-nav-item">' +
      '          <a class="gp-nav-link" href="#">Elections <i class="bi bi-chevron-down"></i></a>' +
      '          <ul class="gp-dropdown">' +
      '            <li><a href="https://drive.google.com/drive/folders/1TpdnbWwHob6mgCPbTVtdQahTB126UAcN?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2026</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '            <li><a href="https://drive.google.com/drive/folders/1_uaFCV-f3AnzLk2wGP7xuRVtP4unbwkg" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2024</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '            <li><a href="https://drive.google.com/drive/u/0/folders/142A-Ba1u2O5uuYztIlzb60PMk0oD9FmR" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2023</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '            <li><a href="https://drive.google.com/drive/folders/1LWu4ia43mFJq_t-OGpUSx9sMdnrjRzBY" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2022</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '            <li><a href="https://drive.google.com/drive/folders/1r6j4EBzGl1HbBl89ZIEVm_3ZZNnLvSCT?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2021</span></span> <i class="bi bi-box-arrow-up-right"></i></a></li>' +
      '          </ul>' +
      '        </li>' +
      '        <li class="gp-nav-item"><a class="gp-nav-link" href="' + r + 'pages/podcast.html">Podcast</a></li>' +
      '        <li class="gp-nav-item"><a class="gp-nav-link" href="' + r + 'pages/events-gpcci.html">Events</a></li>' +
      '        <li class="gp-nav-item"><a class="gp-nav-link" href="' + r + 'pages/videos.html">Videos</a></li>' +
      '        <li class="gp-nav-item"><a class="gp-nav-link" href="' + r + 'pages/press-media.html">Press &amp; Media</a></li>' +
      '      </ul>' +
      '    </nav>' +
      '    <div class="d-flex align-items-center gap-2">' +
      '      <a href="' + r + 'pages/contact.html" class="gp-btn gp-btn-navy d-none d-xl-inline-flex">Contact</a>' +
      '      <button type="button" class="gp-hamburger d-xl-none" id="gpMobileTrigger" aria-label="Menu" aria-expanded="false">' +
      '        <span></span><span></span><span></span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</header>' +
      '<div class="gp-mobile-drawer" id="gpMobileDrawer" aria-hidden="true">' +
      '  <div class="gp-mobile-backdrop" id="gpMobileBackdrop"></div>' +
      '  <div class="gp-mobile-panel" role="dialog" aria-label="Mobile Navigation">' +
      '    <div class="gp-topbar-flag" aria-hidden="true"></div>' +
      '    <div class="gp-mobile-head">' +
      '      <a href="' + r + 'index.html"><img src="' + r + 'assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png" alt="GPCCI" /></a>' +
      '      <button type="button" class="gp-mobile-close" id="gpMobileClose" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
      '    </div>' +
      '    <ul class="gp-mobile-nav">' +
      '      <li class="gp-mobile-group"><button type="button" class="gp-mobile-toggle" data-subpanel="gpSubChamber"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-building"></i></span><span>The Chamber</span></span> <i class="bi bi-chevron-right gp-mob-next"></i></button></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/members.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-people"></i></span><span>Membership</span></span></a></li>' +
      '      <li class="gp-mobile-group"><button type="button" class="gp-mobile-toggle" data-subpanel="gpSubElections"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Elections</span></span> <i class="bi bi-chevron-right gp-mob-next"></i></button></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/podcast.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-mic"></i></span><span>Podcast</span></span></a></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/events-gpcci.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-calendar-event"></i></span><span>Events</span></span></a></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/videos.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-play-btn"></i></span><span>Videos</span></span></a></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/press-media.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-newspaper"></i></span><span>Press &amp; Media</span></span></a></li>' +
      '      <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/contact.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-envelope"></i></span><span>Contact</span></span></a></li>' +
      '    </ul>' +
      '    <div class="gp-mobile-foot">' +
      '      <a class="gp-mf-link" href="tel:+92%2021%2035371588"><i class="bi bi-telephone-fill"></i> +92 21 35371588</a>' +
      '      <a class="gp-mf-link" href="mailto:info@gpcci.com.pk"><i class="bi bi-envelope-fill"></i> info@gpcci.com.pk</a>' +
      '      <div class="gp-social-row mt-3">' +
      '        <a class="gp-social-btn" href="https://www.facebook.com/GPCCI" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook"></i></a>' +
      '        <a class="gp-social-btn" href="https://twitter.com/GPCCI_PK" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>' +
      '        <a class="gp-social-btn" href="https://www.instagram.com/gpccikhi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
      '        <a class="gp-social-btn" href="https://www.linkedin.com/company/german-pakistan-chamber-of-commerce-industry/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>' +
      '        <a class="gp-social-btn" href="https://www.youtube.com/channel/UCcZ1N9SN1Xcmg9f7lMvu-GQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="bi bi-youtube"></i></a>' +
      '      </div>' +
      '    </div>' +
      '    <!-- Second Sliding Drawer: The Chamber -->' +
      '    <div class="gp-mobile-subpanel" id="gpSubChamber" aria-hidden="true">' +
      '      <div class="gp-topbar-flag" aria-hidden="true"></div>' +
      '      <div class="gp-subpanel-head">' +
      '        <button type="button" class="gp-subpanel-back"><i class="bi bi-arrow-left"></i> Back</button>' +
      '        <span class="gp-subpanel-title">The Chamber</span>' +
      '        <button type="button" class="gp-mobile-close gp-subpanel-close" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
      '      </div>' +
      '      <ul class="gp-mobile-nav">' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/file/d/1TOCtyxTr8txH1EUPc6DnuxBtAx5LUH4D/view?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-newspaper"></i></span><span>GPCCI Newsletter</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/folders/1v_-oxwSpeEGEt63t3FSJB3sj3AQWAVC2" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #01</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/file/d/1NYuDYKin4OOocwkTEc571n76TjRy3Hps" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #02</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/file/d/18ftgHeNfqciciXUQo4-sx4y-6_m7b7dy/view?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-file-earmark-text"></i></span><span>GPCCI Newsletter 2023-2024 – Issue #03</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/gpcci-services.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-briefcase"></i></span><span>GPCCI Services</span></span></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/ec.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-people"></i></span><span>Executive Committee</span></span></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/publications.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-journal-richtext"></i></span><span>Publications</span></span></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="' + r + 'pages/gpcci-news.html"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-megaphone"></i></span><span>Notices &amp; Information</span></span></a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <!-- Second Sliding Drawer: Elections -->' +
      '    <div class="gp-mobile-subpanel" id="gpSubElections" aria-hidden="true">' +
      '      <div class="gp-topbar-flag" aria-hidden="true"></div>' +
      '      <div class="gp-subpanel-head">' +
      '        <button type="button" class="gp-subpanel-back"><i class="bi bi-arrow-left"></i> Back</button>' +
      '        <span class="gp-subpanel-title">Elections</span>' +
      '        <button type="button" class="gp-mobile-close gp-subpanel-close" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
      '      </div>' +
      '      <ul class="gp-mobile-nav">' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/folders/1TpdnbWwHob6mgCPbTVtdQahTB126UAcN?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2026</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/folders/1_uaFCV-f3AnzLk2wGP7xuRVtP4unbwkg" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2024</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/u/0/folders/142A-Ba1u2O5uuYztIlzb60PMk0oD9FmR" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2023</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/folders/1LWu4ia43mFJq_t-OGpUSx9sMdnrjRzBY" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2022</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '        <li class="gp-mobile-group"><a class="gp-mobile-toggle" href="https://drive.google.com/drive/folders/1r6j4EBzGl1HbBl89ZIEVm_3ZZNnLvSCT?usp=sharing" target="_blank" rel="noopener noreferrer"><span class="gp-dd-label"><span class="gp-dd-ico"><i class="bi bi-check2-square"></i></span><span>Election 2021</span></span> <i class="bi bi-box-arrow-up-right small text-warning"></i></a></li>' +
      '      </ul>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function buildFooter(r) {
    return (
      '<footer class="gp-footer" id="colophon" role="contentinfo">' +
      '  <div class="container">' +
      '    <div class="row g-5">' +
      '      <div class="col-lg-5">' +
      '        <div class="gp-footer-brand">' +
      '          <a href="' + r + 'index.html"><img src="' + r + 'assets/images/GPCCI_Logo_CYMK_transparent-scaled-330x48.png" alt="GPCCI" /></a>' +
      '          <p class="small lh-lg mb-3">The German-Pakistan Chamber of Commerce &amp; Industry (GPCCI) is Pakistan’s first European Bilateral chamber with the objective to promote trade, economic, and commercial relations between Germany and Pakistan.</p>' +
      '          <div class="gp-social-row">' +
      '            <a class="gp-social-btn" href="https://www.facebook.com/GPCCI" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook"></i></a>' +
      '            <a class="gp-social-btn" href="https://twitter.com/GPCCI_PK" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>' +
      '            <a class="gp-social-btn" href="https://www.instagram.com/gpccikhi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
      '            <a class="gp-social-btn" href="https://www.linkedin.com/company/german-pakistan-chamber-of-commerce-industry/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>' +
      '            <a class="gp-social-btn" href="https://www.youtube.com/channel/UCcZ1N9SN1Xcmg9f7lMvu-GQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="bi bi-youtube"></i></a>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="col-md-6 col-lg-3 gp-ft-col">' +
      '        <button type="button" class="gp-ft-toggle" aria-expanded="false"><span>The Chamber</span> <i class="bi bi-chevron-down gp-ft-arrow d-md-none"></i></button>' +
      '        <ul class="gp-footer-links gp-ft-list">' +
      '          <li><a href="' + r + 'pages/about.html">About GPCCI</a></li>' +
      '          <li><a href="' + r + 'pages/ec.html">Executive Committee</a></li>' +
      '          <li><a href="' + r + 'pages/gpcci-services.html">GPCCI Services</a></li>' +
      '          <li><a href="' + r + 'pages/members.html">Membership</a></li>' +
      '          <li><a href="' + r + 'pages/events-gpcci.html">Events</a></li>' +
      '          <li><a href="' + r + 'pages/publications.html">Publications</a></li>' +
      '          <li><a href="' + r + 'pages/gpcci-news.html">Notices &amp; Information</a></li>' +
      '          <li><a href="' + r + 'pages/contact.html">Contact</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div class="col-md-6 col-lg-4 gp-ft-col">' +
      '        <button type="button" class="gp-ft-toggle" aria-expanded="false"><span>Contact</span> <i class="bi bi-chevron-down gp-ft-arrow d-md-none"></i></button>' +
      '        <ul class="gp-footer-links gp-footer-contact gp-ft-list">' +
      '          <li><i class="bi bi-geo-alt-fill"></i><span>2nd Floor, Plot 7-E, 9th Zamzama Commercial Lane, Phase 5, D.H.A., Karachi, Pakistan.</span></li>' +
      '          <li><i class="bi bi-telephone-fill"></i><a href="tel:+92%2021%2035371588">+92 21 35371588</a></li>' +
      '          <li><i class="bi bi-envelope-fill"></i><a href="mailto:info@gpcci.com.pk">info@gpcci.com.pk</a></li>' +
      '          <li><i class="bi bi-clock-fill"></i><span>Mon-Fri: 9:30 am – 5:30 pm<br />Closed on public holidays</span></li>' +
      '        </ul>' +
      '      </div>' +
      '    </div>' +
      '    <div class="gp-footer-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">' +
      '      <div>Copyright &copy; 2026 GPCCI</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="gp-topbar-flag" aria-hidden="true"></div>' +
      '</footer>' +
      '<button type="button" class="gp-back-top" id="gpBackTop" aria-label="Back to Top"><i class="bi bi-arrow-up"></i></button>'
    );
  }

  window.GPCCI_COMPONENTS = {
    renderHeader: function (rootPrefix) {
      var el = document.getElementById("site-header");
      if (el) el.outerHTML = buildHeader(rootPrefix || "");
    },
    renderFooter: function (rootPrefix) {
      var el = document.getElementById("site-footer");
      if (el) el.outerHTML = buildFooter(rootPrefix || "");
    }
  };
})();
