# CodeMaster Academy — Programming Classes Institute Website

A complete, modern, responsive, production-ready multi-page website built with **HTML5, CSS3, JavaScript (ES6) and Bootstrap 5**.

## 📁 Folder Structure

```
Programming-Classes/
│
├── index.html          Home page
├── about.html          About page
├── courses.html        Courses page (17 courses with filter)
├── admission.html      Admission form page
├── gallery.html        Gallery page with lightbox
├── contact.html        Contact page with map & form
│
├── css/
│   ├── style.css        Core design tokens & component styles
│   ├── responsive.css   Media queries for all breakpoints
│   └── animation.css    Keyframes & scroll-reveal animations
│
├── js/
│   ├── main.js          Navbar, dark mode, counters, typing effect, filters, FAQ, lightbox
│   └── validation.js    Admission & contact form validation
│
├── images/              (reserved for local image assets)
├── assets/
│   └── favicon.svg
│
├── robots.txt
└── sitemap.xml
```

## 🎨 Color Theme
| Role       | Hex        |
|------------|------------|
| Primary    | `#2563EB`  |
| Secondary  | `#0F172A`  |
| Accent     | `#38BDF8`  |
| Background | `#F8FAFC`  |

## ✨ Features Implemented
- Fully responsive (mobile, tablet, desktop)
- Sticky navbar with scroll effect
- Dark mode toggle
- Loading screen
- Hero section with animated typing effect + live "code editor" signature animation
- Counter animation for statistics
- Course filter (category-based)
- Gallery filter + lightbox viewer
- FAQ accordion
- Testimonials (6 reviews)
- Blog preview section
- Admission & Contact forms with full JavaScript validation (name, email, Indian mobile number, required fields)
- Google Maps embed on Contact page
- Newsletter signup in footer
- Back-to-top button
- Smooth scroll navigation
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD schema markup, sitemap.xml, robots.txt, favicon
- Accessibility: semantic HTML, aria-labels, visible focus states, reduced-motion support
- Lazy-loaded images (`loading="lazy"`)

## 🚀 How To Run
Simply open `index.html` in any modern browser — no build step or server required.
For best results (and to avoid any relative-path issues), you can also serve the folder with a simple local server:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 🖼️ Images
All images are served directly from Unsplash's CDN (`images.unsplash.com`) via optimized URL parameters — no local image storage required, keeping the project lightweight.

## 🛠️ Tech Stack
- HTML5 / CSS3 / JavaScript (ES6)
- Bootstrap 5.3 (CDN)
- Font Awesome 6 (CDN)
- Google Fonts: Poppins, Inter, Fira Code

## 📄 License
Free to use and customize for your own coding institute or educational business.
