module.exports.renderHero = function(data) {
  return `
  <header class="hero" id="hero" role="banner">
    <!-- Background image -->
    <div class="hero__bg" aria-hidden="true">
      <img src="${data.bgImage || 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80&fm=webp'}"
           alt="${data.bgAlt || 'Background img'}"
           width="1920" height="1080"
           fetchpriority="high"
           decoding="async">
    </div>
    <div class="hero__overlay" aria-hidden="true"></div>

    <div class="hero__content">
      <!-- Breadcrumb -->
      <nav class="breadcrumb" aria-label="Vị trí trang" style="margin-bottom:2rem;opacity:.8">
        <a href="/">Tuyển sinh</a>
        <span class="separator" aria-hidden="true">›</span>
        ${
            data.breadcrumbs.map((bc, i) => {
                if (i === data.breadcrumbs.length - 1) {
                    return `<span class="current">${bc.label}</span>`;
                }
                return `<a href="${bc.url}">${bc.label}</a><span class="separator" aria-hidden="true">›</span>`;
            }).join('\n        ')
        }
      </nav>

      <!-- Eyebrow -->
      <div class="hero__eyebrow">
        <i class="fa fa-graduation-cap" aria-hidden="true"></i>
        ${data.eyebrow}
      </div>

      <!-- H1 -->
      <h1 class="hero__title">
        Ngành <span class="highlight">${data.titleHighlight}</span><br>
        ${data.titleSuffix}
      </h1>

      <!-- Sub-headline -->
      <p class="hero__desc">
        ${data.description}
      </p>

      <!-- Key badges -->
      <div class="hero__badges" role="list">
        ${data.badges.map(b => `
        <div class="hero__badge" role="listitem">
          <i class="fa ${b.icon}" aria-hidden="true"></i> ${b.text}
        </div>`).join('')}
      </div>

      <!-- CTAs -->
      <div class="hero__actions">
        <a href="#tu-van" class="btn btn--cta" id="hero-cta-primary" data-cta-section="hero">
          <i class="fa fa-pen-to-square" aria-hidden="true"></i>
          Đăng Ký Xét Tuyển 2026
        </a>
        <a href="tel:0917241544" class="btn btn--ghost" id="hero-cta-phone">
          <i class="fa fa-phone" aria-hidden="true"></i>
          0917 241 544
        </a>
      </div>
    </div>

    <!-- Scroll hint -->
    <div class="hero__scroll-hint" aria-hidden="true">
      <div class="scroll-mouse"></div>
      <span>Kéo xuống</span>
    </div>
  </header>`;
};
