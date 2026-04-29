/* ========================================
   DLA — tracking.js v1.0
   GA4 event tracking layer
   ======================================== */

'use strict';

window.dlaTracking = (function() {

  function push(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    // Debug log in non-production
    if (window.location.hostname === 'localhost' || window.location.search.includes('debug_tracking')) {
      console.log('[DLA Track]', eventName, params);
    }
  }

  // page_view is sent automatically by GA4, but we enrich with custom dims
  function enrichPageView() {
    const meta = {
      nganh:     document.querySelector('meta[name="dla:nganh"]')?.content,
      he:        document.querySelector('meta[name="dla:he-dao-tao"]')?.content,
      group:     document.querySelector('meta[name="dla:group"]')?.content,
    };
    if (meta.nganh) {
      push('page_view_enriched', {
        page_location: window.location.href,
        page_title: document.title,
        nganh: meta.nganh,
        he_dao_tao: meta.he,
        nhom: meta.group,
      });
    }
  }

  // CTA click
  function ctaClick(section, label) {
    push('cta_click', { section, label });
  }

  // Phone click
  function phoneClick(number) {
    push('phone_click', { phone_number: number });
  }

  // Form submission
  function formSubmit(data = {}) {
    push('form_submit', {
      form_name: 'tu_van_tuyen_sinh',
      nganh: data.nganh || '',
      he_dao_tao: data.he || '',
      loai_nguoi_dung: data.loai_nguoi_dung || '',
      lead_source: document.referrer ? 'referral' : 'direct',
      has_error: data.error || false,
    });
  }

  // FAQ expand
  function faqExpand(index, question) {
    push('faq_expand', { faq_index: index, faq_question: question.substring(0, 100) });
  }

  // Testimonial slide
  function testimonialSlide(index) {
    push('testimonial_slide', { slide_index: index });
  }

  // Scroll depth
  function scrollDepth(percent) {
    push('scroll', { percent_scrolled: percent });
  }

  // Social click
  function socialClick(platform, url) {
    push('social_click', { platform, outbound_url: url });
  }

  // File download
  function fileDownload(fileName, fileType) {
    push('file_download', { file_name: fileName, file_type: fileType });
  }

  // E-learning demo (Group 4)
  function elearningDemoClick() {
    push('elearning_demo_click', { source: window.location.pathname });
  }

  // Auto-attach click tracking
  function autoAttach() {
    // CTA hero
    document.querySelectorAll('.hero__actions .btn, .btn--cta[data-cta-section]').forEach(btn => {
      btn.addEventListener('click', () => {
        ctaClick(btn.dataset.ctaSection || 'unknown', btn.textContent.trim());
      });
    });

    // Sticky bar CTA
    document.querySelectorAll('.sticky-bar .btn').forEach(btn => {
      btn.addEventListener('click', () => ctaClick('sticky_bar', btn.textContent.trim()));
    });

    // Phone links
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
      link.addEventListener('click', () => phoneClick(link.href.replace('tel:', '')));
    });

    // Social links
    document.querySelectorAll('a[data-social]').forEach(link => {
      link.addEventListener('click', () => socialClick(link.dataset.social, link.href));
    });

    // File downloads
    document.querySelectorAll('a[download], a[data-download]').forEach(link => {
      link.addEventListener('click', () => {
        const name = link.download || link.dataset.download || link.href.split('/').pop();
        fileDownload(name, name.split('.').pop());
      });
    });

    // E-learning demo
    document.querySelectorAll('[data-elearning-demo]').forEach(btn => {
      btn.addEventListener('click', elearningDemoClick);
    });
  }

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    enrichPageView();
    autoAttach();
  });

  return { ctaClick, phoneClick, formSubmit, faqExpand, testimonialSlide, scrollDepth, socialClick, fileDownload, elearningDemoClick };
})();
