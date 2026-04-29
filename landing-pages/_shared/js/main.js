/* ========================================
   DLA — main.js v1.0
   Core interactions: nav, scroll, animations, FAQ, slider
   ======================================== */

'use strict';

// ① NAV — scroll effect + hamburger
const nav = document.querySelector('.nav');
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.nav__mobile');

function handleNavScroll() {
  if (window.scrollY > 60) {
    nav?.classList.remove('nav--transparent');
    nav?.classList.add('nav--scrolled');
  } else {
    nav?.classList.add('nav--transparent');
    nav?.classList.remove('nav--scrolled');
  }
}

if (nav) {
  const isHeroPage = document.querySelector('.hero');
  if (isHeroPage) {
    nav.classList.add('nav--transparent');
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleNavScroll, 10);
    }, { passive: true });
    handleNavScroll();
  } else {
    nav.classList.add('nav--scrolled');
  }
}

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
  });
});

// ② STICKY CTA BAR
const stickyBar = document.querySelector('.sticky-bar');
if (stickyBar) {
  let stickyTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(stickyTimeout);
    stickyTimeout = setTimeout(() => {
      if (window.scrollY > 400) {
        stickyBar.classList.add('visible');
      } else {
        stickyBar.classList.remove('visible');
      }
    }, 50);
  }, { passive: true });
}

// ③ INTERSECTION OBSERVER — fade-up animations
const fadeElements = document.querySelectorAll('.animate-fade-up');
if (fadeElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));
}

// ④ STATS COUNTER ANIMATION
function animateCounter(el, target, duration = 2000) {
  const start = parseInt(el.textContent) || 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current.toLocaleString('vi-VN');
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  const counterEls = statsSection.querySelectorAll('.counter');
  let counted = false;
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      counterEls.forEach(el => {
        const target = parseInt(el.dataset.target || el.textContent);
        animateCounter(el, target);
      });
    }
  }, { threshold: 0.3 }).observe(statsSection);
}

// ⑤ FAQ ACCORDION
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question?.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all others
    faqItems.forEach(i => i.classList.remove('open'));
    // Toggle current
    if (!isOpen) item.classList.add('open');

    // Track GA4
    if (!isOpen && window.dlaTracking) {
      const idx = [...faqItems].indexOf(item);
      window.dlaTracking.faqExpand(idx + 1, question.textContent.trim());
    }
  });
});

// ⑥ TESTIMONIAL SLIDER
class TestimonialSlider {
  constructor(el) {
    this.el = el;
    this.track = el.querySelector('.testimonial-track');
    this.slides = el.querySelectorAll('.testimonial-slide');
    this.dots = el.querySelectorAll('.slider-dot');
    this.prevBtn = el.querySelector('.slider-btn--prev');
    this.nextBtn = el.querySelector('.slider-btn--next');
    this.current = 0;
    this.total = this.slides.length;
    this.autoInterval = null;

    this.prevBtn?.addEventListener('click', () => this.prev());
    this.nextBtn?.addEventListener('click', () => this.next());
    this.dots.forEach((dot, i) => dot.addEventListener('click', () => this.goTo(i)));

    // Touch support
    let touchStartX = 0;
    this.track?.addEventListener('touchstart', e => (touchStartX = e.touches[0].clientX), { passive: true });
    this.track?.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? this.next() : this.prev();
    }, { passive: true });

    this.startAuto();
    this.el.addEventListener('mouseenter', () => this.stopAuto());
    this.el.addEventListener('mouseleave', () => this.startAuto());
  }

  goTo(index) {
    this.current = (index + this.total) % this.total;
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
    if (window.dlaTracking) window.dlaTracking.testimonialSlide(this.current);
  }

  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }

  startAuto() { this.autoInterval = setInterval(() => this.next(), 5000); }
  stopAuto()  { clearInterval(this.autoInterval); }
}

const sliderEl = document.querySelector('.testimonial-slider');
if (sliderEl && sliderEl.querySelectorAll('.testimonial-slide').length > 1) {
  requestIdleCallback(() => new TestimonialSlider(sliderEl), { timeout: 2000 });
}

// ⑦ SMOOTH SCROLL for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 70) + 16;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ⑧ DYNAMIC PREFETCH on hover
document.querySelectorAll('.related-card[href], a.prefetch-on-hover').forEach(link => {
  link.addEventListener('mouseenter', () => {
    if (link.href && !document.querySelector(`link[rel="prefetch"][href="${link.href}"]`)) {
      const el = document.createElement('link');
      el.rel = 'prefetch';
      el.href = link.href;
      document.head.appendChild(el);
    }
  }, { once: true });
});

// ⑨ SCROLL DEPTH TRACKING
let scrollDepthTracked = new Set();
window.addEventListener('scroll', () => {
  const pct = Math.round(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
  [25, 50, 75, 90].forEach(threshold => {
    if (pct >= threshold && !scrollDepthTracked.has(threshold)) {
      scrollDepthTracked.add(threshold);
      if (window.dlaTracking) window.dlaTracking.scrollDepth(threshold);
    }
  });
}, { passive: true });

// polyfill requestIdleCallback
window.requestIdleCallback = window.requestIdleCallback || (cb => setTimeout(() => cb({ timeRemaining: () => 50 }), 1));
