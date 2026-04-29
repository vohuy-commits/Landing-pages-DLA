const path = require('path');
const { renderHero } = require('../sections/hero.js');

function renderLayout({ page }) {
  // Bỏ qua layout dài dòng, ta chỉ render bộ header cơ bản
  // Thực tế các meta/title sẽ chèn động từ page.seo
  return `<!DOCTYPE html>
<html lang="vi" prefix="og: https://ogp.me/ns#">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.seo.title}</title>
  <meta name="description" content="${page.seo.description}">
  <link rel="stylesheet" href="../../_shared/css/design-system.css">
  <link rel="stylesheet" href="../../_shared/css/components.css">
  <style>
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Be Vietnam Pro',sans-serif;color:#1e2a3b;}
  </style>
</head>
<body>
  <nav class="nav nav--transparent">
    <!-- Điều hướng dùng chung -->
    <div style="padding:1rem;background:#1a5fa8;color:#fff;">Header - ĐH Kinh Tế Công Nghiệp Long An</div>
  </nav>

  <main id="main-content">
    ${renderHero(page.hero)}

    <!-- Các section khác sẽ require và gọi ở đây -->
  </main>

  <footer class="footer">
    <div style="padding:2rem;background:#f4f7fb;text-align:center;">Footer dùng chung</div>
  </footer>
</body>
</html>`;
}

module.exports = { renderLayout };
