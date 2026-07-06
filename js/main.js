/* ==========================================================================
   CodeMaster Academy — main.js
   Core site interactions: navbar, theme, animations, widgets
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------------------------- */
  const loadingScreen = document.querySelector('.loading-screen');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (loadingScreen) loadingScreen.classList.add('hidden');
    }, 400);
  });
  // Fallback in case 'load' already fired
  setTimeout(function () {
    if (loadingScreen) loadingScreen.classList.add('hidden');
  }, 2500);

  /* ---------------------------------------------------------------------
     2. STICKY NAVBAR ON SCROLL
  --------------------------------------------------------------------- */
  const navbar = document.querySelector('.navbar-custom');
  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll);

  /* Auto-close mobile menu after clicking a link */
  document.querySelectorAll('.navbar-collapse .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const collapseEl = document.querySelector('.navbar-collapse');
      if (collapseEl && collapseEl.classList.contains('show') && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getInstance(collapseEl) || new window.bootstrap.Collapse(collapseEl);
        bsCollapse.hide();
      }
    });
  });

  /* ---------------------------------------------------------------------
     3. DARK MODE TOGGLE (persisted via in-memory + data-theme attribute)
  --------------------------------------------------------------------- */
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const htmlEl = document.documentElement;

  function applyStoredTheme() {
    let theme = 'light';
    try {
      theme = window.__cmaTheme || (window.matchMedia && window.matchMedia('prefers-color-scheme: dark').matches ? 'light' : 'light');
    } catch (e) { theme = 'light'; }
    htmlEl.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    themeToggleBtns.forEach(function (btn) {
      const icon = btn.querySelector('i');
      if (!icon) return;
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
  }

  themeToggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      window.__cmaTheme = next;
      updateThemeIcon(next);
    });
  });
  applyStoredTheme();

  /* ---------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS (lightweight IntersectionObserver, AOS-style)
  --------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('[data-aos]');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('aos-visible'); });
  }

  /* ---------------------------------------------------------------------
     5. BACK TO TOP BUTTON
  --------------------------------------------------------------------- */
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------------------
     6. COUNTER ANIMATION (Statistics Section)
  --------------------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString('en-IN');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-IN');
      }
    }
    requestAnimationFrame(step);
  }

  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { counterObserver.observe(c); });
  }

  /* ---------------------------------------------------------------------
     7. TYPING EFFECT — HERO SUBHEAD
  --------------------------------------------------------------------- */
  const typedTextEl = document.getElementById('typedHeroText');
  if (typedTextEl) {
    const phrases = [
      'Python Developer.',
      'Full Stack Engineer.',
      'Java Programmer.',
      'AI & ML Specialist.',
      'Web Developer.'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
      const current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        typedTextEl.textContent = current.substring(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1400);
          return;
        }
      } else {
        charIndex--;
        typedTextEl.textContent = current.substring(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 45 : 90);
    }
    typeLoop();
  }

  /* ---------------------------------------------------------------------
     8. CODE WINDOW TYPING ANIMATION (Hero signature element)
  --------------------------------------------------------------------- */
  const typedCodeEl = document.getElementById('typedCode');
  if (typedCodeEl) {
    const codeSnippet = [
      { t: '<span class="com">// Welcome to CodeMaster Academy</span>', pause: 300 },
      { t: '<span class="kw">function</span> <span class="fn">buildCareer</span>(student) {', pause: 150 },
      { t: '&nbsp;&nbsp;<span class="kw">const</span> skills = [<span class="str">"Python"</span>, <span class="str">"React"</span>];', pause: 150 },
      { t: '&nbsp;&nbsp;<span class="kw">const</span> mentorship = <span class="kw">true</span>;', pause: 150 },
      { t: '&nbsp;&nbsp;<span class="kw">return</span> student.<span class="fn">hire</span>();', pause: 150 },
      { t: '}', pause: 200 },
      { t: '', pause: 100 },
      { t: '<span class="fn">buildCareer</span>(<span class="str">"You"</span>); <span class="com">// ✔ placed</span>', pause: 400 }
    ];
    let lineIdx = 0;
    let builtHTML = '';

    function typeNextLine() {
      if (lineIdx >= codeSnippet.length) {
        setTimeout(function () {
          builtHTML = '';
          lineIdx = 0;
          typedCodeEl.innerHTML = '';
          typeNextLine();
        }, 2200);
        return;
      }
      const lineNum = '<span class="line-num">' + String(lineIdx + 1).padStart(2, '0') + '</span>';
      builtHTML += lineNum + codeSnippet[lineIdx].t + '\n';
      typedCodeEl.innerHTML = builtHTML;
      const pause = codeSnippet[lineIdx].pause;
      lineIdx++;
      setTimeout(typeNextLine, pause);
    }
    typeNextLine();
  }

  /* ---------------------------------------------------------------------
     9. COURSE FILTER (Courses Page)
  --------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('[data-category]');
  if (filterButtons.length && courseCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        courseCards.forEach(function (card) {
          const category = card.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          card.style.display = show ? '' : 'none';
          if (show) {
            card.style.animation = 'none';
            void card.offsetWidth; // reflow to restart animation
            card.style.animation = 'fadeUp 0.5s ease both';
          }
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     10. FAQ ACCORDION
  --------------------------------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('active');
        el.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------------------------------------------------------------------
     11. GALLERY LIGHTBOX
  --------------------------------------------------------------------- */
  const lightbox = document.querySelector('.lightbox-modal');
  const lightboxImg = document.querySelector('.lightbox-modal img');
  const galleryImages = document.querySelectorAll('.gallery-item img');

  galleryImages.forEach(function (img) {
    img.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute('data-full') || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const lightboxClose = document.querySelector('.lightbox-close');
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* Gallery filter (categories) */
  const galleryFilterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('[data-gallery-category]');
  if (galleryFilterButtons.length) {
    galleryFilterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        galleryFilterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        galleryCards.forEach(function (card) {
          const cat = card.getAttribute('data-gallery-category');
          card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     12. NEWSLETTER FORM (Footer) — front-end only demo submission
  --------------------------------------------------------------------- */
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const btn = newsletterForm.querySelector('button');
      if (input && input.value && input.checkValidity()) {
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        input.value = '';
        setTimeout(function () { btn.innerHTML = original; }, 2000);
      } else {
        input.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     13. SET ACTIVE NAV LINK BASED ON CURRENT PAGE
  --------------------------------------------------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-custom .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  /* ---------------------------------------------------------------------
     14. SMOOTH SCROLL FOR ON-PAGE ANCHOR LINKS
  --------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------------------------------------------------------------------
     15. TESTIMONIAL CAROUSEL AUTO-PLAY (if Bootstrap carousel present)
  --------------------------------------------------------------------- */
  const testimonialCarousel = document.querySelector('#testimonialCarousel');
  if (testimonialCarousel && window.bootstrap) {
    new window.bootstrap.Carousel(testimonialCarousel, { interval: 4500, ride: 'carousel', pause: 'hover' });
  }

});
