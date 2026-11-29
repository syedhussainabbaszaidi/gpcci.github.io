# GPCCI Website — Complete Corporate Redesign & GSAP 3 Revamp

A modern, international-standard redesign of the **German-Pakistan Chamber of Commerce & Industry (GPCCI)** (`https://gpcci.com.pk/`) across **all 117 HTML pages**, built with **HTML5, CSS3, Bootstrap 5, Bootstrap Icons, Vanilla JavaScript, GSAP 3, and ScrollTrigger**.

## Key Highlights

- **100% Full-Site Redesign (117/117 Pages):** Every single page — homepage, About, Executive Committee directory, 28 individual Executive Profiles, Membership & searchable Members Directory, Services, Credibility, Advertise, Events Hub, 10 Event Detail pages, News & Notices archives, Publications & downloadable PDF library, Photo Gallery, Videos, Podcast, Careers, Contact, and 44 article/event recap pages — has been redesigned with tailored, content-specific layouts.
- **International Corporate Design System (`assets/css/style.css`):** Built with CSS custom properties featuring Deep Navy (`#0B1D39`), Refined Gold (`#C8A04A`), Crisp White & Alabaster surfaces, Playfair Display + Plus Jakarta Sans typography, elevated card geometry, and German-Pakistan bilateral micro-accents.
- **GSAP 3 + ScrollTrigger Motion Engine (`assets/js/animations.js`):**
  - Staggered hero entrance timelines & media reveals.
  - Scroll-triggered section reveals & staggered card grids.
  - Animated impact stat counters.
  - Subtle hero background parallax.
  - Full `prefers-reduced-motion` accessibility compliance.
- **Reusable Navigation & Footer (`assets/js/components.js`):** Sticky glassmorphic corporate header with top utility bar, structured dropdown menus, animated mobile offcanvas drawer, and dark navy 4-column footer preserving **100%** of original internal, external, `mailto:`, `tel:`, social, and Google Drive/Election links.
- **Interactive Vanilla JS (`assets/js/main.js`):** Live-filterable Member Directory search (`pages/members.html`), fullscreen image gallery lightbox (`Esc`, `←`, `→`), Bootstrap-styled frontend form validation, sticky header scroll state, and back-to-top button.
- **All Original Content & Assets Preserved:** Uses the original GPCCI logo, event & executive photography, downloadable PDFs & 2026–27 Membership Application Form (`.docx`), and complete link integrity.

## Project Structure

```text
gpcci-clone/
├── index.html                   # Redesigned flagship homepage
├── pages/                       # All 116 redesigned inner pages
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css    # Local Bootstrap 5.3.3
│   │   ├── bootstrap-icons.min.css & fonts/
│   │   └── style.css            # Unified GPCCI Corporate Design System
│   ├── js/
│   │   ├── bootstrap.bundle.min.js
│   │   ├── gsap.min.js          # Local GSAP 3.12.5
│   │   ├── ScrollTrigger.min.js # Local ScrollTrigger 3.12.5
│   │   ├── components.js        # Reusable Header & Footer components
│   │   ├── animations.js        # GSAP 3 + ScrollTrigger engine
│   │   └── main.js              # Interactive UI controller
│   ├── images/                  # Original GPCCI images & photography
│   ├── banners/                 # Original banners
│   ├── icons/                   # Favicons & icons
│   ├── fonts/                   # Local webfonts
│   └── documents/               # Downloadable PDFs & Membership Form (.docx)
├── reports/
│   ├── url-inventory.csv
│   ├── link-audit.csv
│   └── asset-audit.csv
└── README.md
```

## How to Run Locally

```bash
cd d:\gpcci\gpcci-clone
python -m http.server 8080
```

Then open `http://localhost:8080/` in your browser.
