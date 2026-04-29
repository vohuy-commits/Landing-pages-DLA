# SEO & PERFORMANCE OPTIMISATION PLAN — LANDING PAGE DLA 2026

> **Tài liệu liên quan:**
> - Implementation Plan: `g:\My Drive\Antigravity\cai thien website truong\docs\implementation_plan.md`
> - Testing Plan: `g:\My Drive\Antigravity\cai thien website truong\docs\testing_plan.md`
> - Phân tích nguồn: `g:\My Drive\Antigravity\cai thien website truong\docs\phan tich thong tin nganh.md`
# YÊU CẦU SEO & TỐI ƯU HÓA HIỆU NĂNG
## Landing Page DLA 2026

> **Mục tiêu:** Đảm bảo 36+ trang landing page đạt chuẩn SEO kỹ thuật, load nhanh trên mọi thiết bị, và tối ưu conversion rate từ tìm kiếm tự nhiên.

---

## SEO-PHẦN 1: YÊU CẦU SEO KỸ THUẬT (TECHNICAL SEO)

### 1.1 Cấu Trúc HTML Chuẩn

#### Head Section — Bắt buộc cho mọi trang

```html
<!DOCTYPE html>
<html lang="vi" prefix="og: https://ogp.me/ns#">
<head>
  <!-- ① Charset & Viewport — PHẢI là dòng đầu tiên -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- ② Title — Unique, ≤ 60 ký tự -->
  <title>Ngành Luật Kinh tế – ĐH Kinh tế Công nghiệp Long An | Tuyển sinh 2026</title>

  <!-- ③ Meta Description — Unique, 150-160 ký tự -->
  <meta name="description" content="Học Luật Kinh tế tại DLA Long An: 3.5 năm, tỷ lệ việc làm 85%+, học bổng lên đến 100%. Xét học bạ & thi THPTQG. Đăng ký ngay tuyển sinh 2026!">

  <!-- ④ Canonical — Tránh duplicate content -->
  <link rel="canonical" href="https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/luat-kinh-te/">

  <!-- ⑤ Robots -->
  <meta name="robots" content="index, follow, max-image-preview:large">

  <!-- ⑥ Open Graph — Chia sẻ mạng xã hội -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="Ngành Luật Kinh tế – ĐH Long An | Tuyển sinh 2026">
  <meta property="og:description" content="Học Luật Kinh tế tại DLA: 3.5 năm, 85%+ có việc làm, học bổng đến 100%">
  <meta property="og:image" content="https://.../og-luat-kinh-te.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/luat-kinh-te/">
  <meta property="og:site_name" content="Trường ĐH Kinh tế Công nghiệp Long An">
  <meta property="og:locale" content="vi_VN">

  <!-- ⑦ Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Ngành Luật Kinh tế – ĐH Long An">
  <meta name="twitter:description" content="Học Luật Kinh tế tại DLA: 3.5 năm, 85%+ có việc làm">
  <meta name="twitter:image" content="https://.../og-luat-kinh-te.jpg">

  <!-- ⑧ Preconnect — Kết nối sớm CDN/fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://www.googletagmanager.com">

  <!-- ⑨ Preload — Tải sớm tài nguyên quan trọng -->
  <link rel="preload" as="image" href="/assets/hero-luat-kinh-te.webp" fetchpriority="high">
  <link rel="preload" as="font" href="/fonts/BeVietnamPro-Regular.woff2" type="font/woff2" crossorigin>

  <!-- ⑩ CSS — Inline critical CSS, defer non-critical -->
  <style>/* Critical CSS inline here */</style>
  <link rel="stylesheet" href="/css/main.css" media="print" onload="this.media='all'">

  <!-- ⑪ Favicon -->
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  <!-- ⑫ Schema JSON-LD -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    "name": "Ngành Luật Kinh tế",
    "url": "https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/luat-kinh-te/",
    "description": "Chương trình đào tạo Cử nhân Luật Kinh tế tại DLA",
    "provider": {
      "@type": "EducationalOrganization",
      "name": "Trường Đại học Kinh tế Công nghiệp Long An",
      "url": "https://daihoclongan.edu.vn",
      "logo": "https://daihoclongan.edu.vn/logo.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "938 Quốc lộ 1",
        "addressLocality": "Khánh Hậu",
        "addressRegion": "Long An",
        "addressCountry": "VN"
      },
      "telephone": "+84-917-241-544"
    },
    "programType": "Undergraduate",
    "educationalProgramMode": "full-time",
    "timeToComplete": "P3Y6M",
    "educationalCredentialAwarded": "Cử nhân Luật",
    "occupationalCategory": "Luật sư, Chuyên viên pháp lý",
    "offers": {
      "@type": "Offer",
      "category": "Tuition",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "priceCurrency": "VND"
      }
    }
  }
  </script>

  <!-- ⑬ GTM — Đặt trong <head> -->
  <script>(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
</head>
```

---

### 1.2 Cấu Trúc Schema Riêng Cho Từng Nhóm Hệ

#### Nhóm 1 — ĐH Chính Quy
```json
{
  "@type": "EducationalOccupationalProgram",
  "programType": "Undergraduate",
  "educationalProgramMode": "full-time",
  "timeToComplete": "P3Y6M",
  "applicationStartDate": "2026-01-01",
  "applicationDeadline": "2026-08-15"
}
```

#### Nhóm 2 — Sau Đại Học (Thạc Sĩ)
```json
{
  "@type": "EducationalOccupationalProgram",
  "programType": "Graduate",
  "educationalProgramMode": "part-time",
  "timeToComplete": "P2Y",
  "educationalCredentialAwarded": "Thạc sĩ",
  "applicationStartDate": "2026-01-01"
}
```

#### Nhóm 3 — Thường Xuyên (VLVH/Liên thông/VB2)
```json
{
  "@type": "EducationalOccupationalProgram",
  "programType": "Continuing Education",
  "educationalProgramMode": "blended",
  "timeToComplete": "P1Y6M"
}
```

#### Nhóm 4 — Từ Xa
```json
{
  "@type": "EducationalOccupationalProgram",
  "programType": "Distance Learning",
  "educationalProgramMode": "online",
  "timeToComplete": "P3Y6M"
}
```

#### Schema Bổ Sung — LocalBusiness (Cho tất cả trang)
```json
{
  "@type": "LocalBusiness",
  "name": "Trường ĐH Kinh tế Công nghiệp Long An",
  "telephone": "+84-917-241-544",
  "openingHours": "Mo-Fr 07:30-17:00",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "10.5xxx",
    "longitude": "106.3xxx"
  }
}
```

#### Schema BreadcrumbList
```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://tuyensinh.daihoclongan.edu.vn/"},
    {"@type": "ListItem", "position": 2, "name": "Đại học Chính quy", "item": "https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/"},
    {"@type": "ListItem", "position": 3, "name": "Luật Kinh tế", "item": "https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/luat-kinh-te/"}
  ]
}
```

#### Schema FAQPage (Trong trang có FAQ)
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Ngành Luật Kinh tế học những gì?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sinh viên ngành Luật Kinh tế được đào tạo về..."
      }
    }
  ]
}
```

---

### 1.3 Chuẩn Title Tag Theo Từng Nhóm

| Nhóm | Format | Ví dụ (Kế toán) | Độ dài |
|------|--------|----------------|--------|
| ĐH Chính Quy | `Ngành [X] – ĐH Long An \| Tuyển sinh 2026` | "Ngành Kế toán – ĐH Long An \| Tuyển sinh 2026" | 47 ký tự ✅ |
| Sau ĐH | `Thạc sĩ [X] – Học cuối tuần \| DLA 2026` | "Thạc sĩ QTKD – Học cuối tuần \| DLA 2026" | 42 ký tự ✅ |
| Thường Xuyên | `[X] Liên thông/VLVH – ĐH Long An \| 2026` | "Kế toán Liên thông – ĐH Long An \| 2026" | 42 ký tự ✅ |
| Từ Xa | `Học [X] Online – Bằng CQ \| DLA 2026` | "Học Kế toán Online – Bằng CQ \| DLA 2026" | 43 ký tự ✅ |

**Quy tắc bắt buộc:**
- ≤ 60 ký tự (tối ưu ≤ 55 để tránh bị cắt trên mobile)
- Bắt đầu bằng từ khóa ngành
- Có tên trường DLA / "ĐH Long An"
- Có năm tuyển sinh để thể hiện nội dung cập nhật

---

### 1.4 Chuẩn Meta Description

| Nhóm | Template | Ký tự |
|------|---------|-------|
| ĐH CQ | `Học [Ngành] tại DLA Long An: [thời gian], [tỷ lệ việc làm]%, [học bổng] ưu đãi. Xét học bạ THPT & thi THPTQG. Đăng ký ngay 2026!` | ~155 |
| Sau ĐH | `Thạc sĩ [Ngành] DLA: [thời gian] năm, lịch học [ngày], không cần nghỉ làm. Học phí from [X] triệu. Đăng ký 2026!` | ~145 |
| TXuyên | `Liên thông/VLVH ngành [X] tại DLA: học thêm [thời gian], được miễn nhiều môn. Lịch tối & cuối tuần. Nhập học 2026!` | ~150 |
| TXa | `Học [Ngành] online tại DLA: bằng chính quy Bộ GD&ĐT công nhận, học 24/7, thi [X] lần/năm. Đăng ký từ xa 2026!` | ~148 |

---

### 1.5 Heading Hierarchy Chuẩn

```html
<!-- Mỗi trang PHẢI có đúng 1 H1 -->
<h1>Ngành Luật Kinh tế – Trường Đại học Kinh tế Công nghiệp Long An</h1>

<!-- H2: Tiêu đề các sections chính -->
<h2>Tại Sao Chọn Ngành Luật Kinh tế tại DLA?</h2>
<h2>Chương Trình Đào Tạo</h2>
<h2>Cơ Hội Nghề Nghiệp Sau Tốt Nghiệp</h2>
<h2>Học Phí & Học Bổng 2026</h2>

<!-- H3: Sub-sections -->
<h3>Mục Tiêu Đào Tạo</h3>
<h3>Các Môn Học Tiêu Biểu</h3>

<!-- KHÔNG được bỏ cấp: H1 -> H3 (thiếu H2) là SAI -->
<!-- KHÔNG dùng heading chỉ để styling — dùng CSS class thay thế -->
```

---

### 1.6 URL Structure Chuẩn

```
✅ ĐÚNG:
/dai-hoc-chinh-quy/luat-kinh-te/
/sau-dai-hoc/quan-tri-kinh-doanh/
/dao-tao-thuong-xuyen/lien-thong/ke-toan/
/dao-tao-tu-xa/cong-nghe-thong-tin/

❌ SAI:
/nganh?id=5&he=cq           — query string xấu cho SEO
/Luat_Kinh_Te/              — viết hoa + underscore
/khoa/bo-mon/luat-kinh-te/  — cấu trúc cũ, không rõ nghĩa
/p=123                      — URL không có ý nghĩa
```

**Quy tắc URL:**
- Chữ thường hoàn toàn
- Dùng dấu gạch ngang `-` giữa các từ (không dùng `_`)
- Không dấu tiếng Việt
- Kết thúc bằng `/` (trailing slash) nhất quán
- Tối đa 3 cấp thư mục

---

### 1.7 Internal Linking Strategy

```
Hub Page (Tổng quan nhóm)
    ↕ (link 2 chiều)
Trang Ngành

Trang Ngành CQ ←→ Trang cùng ngành (SĐH / TXuyên / TXa)
    ↓ (link xuôi)
Trang Học bổng / Học phí / Đăng ký (tuyensinh.daihoclongan.edu.vn)
```

**Quy tắc Internal Linking:**

| Từ trang | Link đến | Anchor text chuẩn |
|---------|---------|-----------------|
| Mọi trang ngành | Hub nhóm | "Xem tổng quan hệ Đại học Chính quy" |
| CQ Kế toán | SĐH Kế toán | "Học tiếp Thạc sĩ Kế toán tại DLA" |
| CQ Luật KT | TXuyên Luật | "Học Luật theo hình thức Vừa làm vừa học" |
| Mọi trang | Trang học bổng | "Xem chính sách học bổng 2026" |
| Mọi trang | Trang đăng ký | "Đăng ký xét tuyển" (có `rel="nofollow"` nếu external) |

**Số lượng internal links:** 5-10 links/trang là tối ưu, không quá 20.

---

### 1.8 Image SEO

```html
<!-- Hero image — fetchpriority="high" cho ảnh LCP -->
<img
  src="/assets/hero-luat-kinh-te.webp"
  alt="Sinh viên ngành Luật Kinh tế DLA tham gia phiên tòa giả định"
  width="1920"
  height="1080"
  fetchpriority="high"
  decoding="async"
>

<!-- Các ảnh khác — lazy load -->
<img
  src="/assets/giang-vien-luat-dh-longan.webp"
  alt="ThS. Nguyễn Văn A – Giảng viên Bộ môn Luật Kinh tế DLA"
  width="400"
  height="400"
  loading="lazy"
  decoding="async"
>

<!-- Ảnh decorative — alt rỗng -->
<img src="/assets/divider.svg" alt="" role="presentation">
```

**Quy tắc đặt tên file ảnh:**

| ❌ Tên xấu | ✅ Tên chuẩn |
|-----------|------------|
| `img001.jpg` | `sv-nganh-luat-kinh-te-dla.webp` |
| `DSC_1234.JPG` | `campus-phong-hoc-dla-longan.webp` |
| `photo.png` | `giang-vien-ke-toan-dh-longan.webp` |
| `banner.jpg` | `hero-nganh-cong-nghe-thong-tin-dla.webp` |

---

### 1.9 Sitemap XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <!-- Hub pages — priority cao nhất -->
  <url>
    <loc>https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/</loc>
    <lastmod>2026-04-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- Trang ngành CQ — priority cao -->
  <url>
    <loc>https://tuyensinh.daihoclongan.edu.vn/dai-hoc-chinh-quy/luat-kinh-te/</loc>
    <lastmod>2026-04-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Trang ngành SĐH, TXuyên, TXa — priority trung bình -->
  <url>
    <loc>https://tuyensinh.daihoclongan.edu.vn/sau-dai-hoc/quan-tri-kinh-doanh/</loc>
    <lastmod>2026-04-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

**Sitemap index (khi có nhiều ngành):**
```xml
<sitemapindex>
  <sitemap><loc>.../sitemap-chinh-quy.xml</loc></sitemap>
  <sitemap><loc>.../sitemap-sau-dai-hoc.xml</loc></sitemap>
  <sitemap><loc>.../sitemap-thuong-xuyen.xml</loc></sitemap>
  <sitemap><loc>.../sitemap-tu-xa.xml</loc></sitemap>
</sitemapindex>
```

---

### 1.10 Robots.txt

```
User-agent: *
Allow: /

# Cho phép tất cả bot crawl
Allow: /dai-hoc-chinh-quy/
Allow: /sau-dai-hoc/
Allow: /dao-tao-thuong-xuyen/
Allow: /dao-tao-tu-xa/

# Chặn các thư mục không cần index
Disallow: /assets/
Disallow: /css/
Disallow: /js/
Disallow: /_templates/
Disallow: /tests/

# Sitemap
Sitemap: https://tuyensinh.daihoclongan.edu.vn/sitemap.xml
```

---

### 1.11 Từ Khóa Mục Tiêu — Phân Theo Nhóm & Ngành

#### Ma Trận Từ Khóa Ưu tiên (Search Volume cao nhất)

| Ngành | Nhóm CQ | Nhóm SĐH | Nhóm TXuyên | Nhóm TXa |
|-------|---------|----------|------------|---------|
| Kế toán | "học kế toán long an", "ngành kế toán 2026" | "thạc sĩ kế toán long an" | "liên thông kế toán long an", "VLVH kế toán" | "học kế toán online long an" |
| Luật KT | "học luật kinh tế long an", "ngành luật 2026" | "thạc sĩ luật long an" | "liên thông luật kinh tế" | "học luật online" |
| QTKD | "học QTKD long an", "quản trị kinh doanh 2026" | "thạc sĩ QTKD tại chức long an" | "VLVH quản trị kinh doanh" | "học QTKD online" |
| CNTT | "học CNTT long an", "ngành khoa học máy tính" | — | "liên thông CNTT long an" | "học lập trình online long an" |
| TCNH | "học tài chính ngân hàng long an" | — | "VLVH TCNH long an" | — |

**Từ khóa dài (Long-tail) quan trọng:**
- "xét học bạ ngành kế toán trường long an 2026"
- "học phí đại học long an 2026"
- "trường đại học long an học bổng không"
- "điểm chuẩn đại học kinh tế long an 2026"
- "học thạc sĩ cuối tuần long an không cần nghỉ làm"

---

## SEO-PHẦN 2: TỐI ƯU HIỆU NĂNG (PERFORMANCE OPTIMIZATION)

### 2.1 Chiến Lược Tải Tài Nguyên

```
Thứ tự ưu tiên tải:

① Critical (Block render — phải tải ngay):
   → Critical CSS (inline trong <head>)
   → Hero image (fetchpriority="high")
   → Web fonts cho heading (preload)

② High Priority (Tải ngay sau):
   → Main CSS file
   → GTM snippet (async)
   → Above-fold images

③ Deferred (Tải khi idle):
   → Non-critical CSS (media="print" trick)
   → Below-fold images (loading="lazy")
   → JavaScript (defer attribute)
   → Analytics (async)

④ On-demand (Tải khi cần):
   → Lightbox JS (chỉ khi click ảnh)
   → Video embed (chỉ khi user click play)
   → Chat widget (sau 3 giây)
```

### 2.2 Critical CSS Technique

Tách CSS thành 2 nhóm:

```html
<!-- ✅ Critical CSS: inline trong <head> (~3-5KB) -->
<style>
  /* Reset & Base */
  *, *::before, *::after { box-sizing: border-box; margin: 0; }
  html { font-size: 16px; scroll-behavior: smooth; }
  body { font-family: 'Be Vietnam Pro', sans-serif; color: #1e1e2e; }

  /* Navigation */
  .nav { position: fixed; top: 0; width: 100%; z-index: 100; ... }

  /* Hero Section — Above the fold */
  .hero { min-height: 100vh; display: flex; ... }
  .hero__title { font-size: clamp(1.75rem, 4vw, 3rem); ... }
  .hero__cta { background: #d63031; color: #fff; ... }

  /* Skeleton loader cho ảnh hero */
  .hero__image { background: #e0e0e0; ... }
</style>

<!-- ✅ Non-critical CSS: load async -->
<link rel="stylesheet" href="/css/main.css"
      media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="/css/main.css"></noscript>
```

**Tool tạo Critical CSS:** [Critical](https://github.com/addyosmani/critical) | [PurgeCSS](https://purgecss.com/)

---

### 2.3 Tối Ưu Hóa Ảnh

#### Định dạng ảnh theo usecase

| Loại ảnh | Định dạng | Fallback | Lý do |
|---------|----------|---------|-------|
| Hero Banner | WebP | JPEG | Nhỏ hơn JPEG 25-35% |
| Gallery ảnh | WebP | JPEG | Cân bằng chất lượng/size |
| Logo, icon | SVG | PNG | Vector, scale mọi màn hình |
| Ảnh GV/SV | WebP | JPEG | Chân dung compress tốt |
| OG Image | JPEG | — | Facebook không hỗ trợ WebP tốt |
| Background patterns | SVG | CSS gradient | Không cần ảnh |

#### Responsive Images với srcset

```html
<!-- Hero Banner — nhiều kích cỡ theo màn hình -->
<picture>
  <source
    media="(max-width: 480px)"
    srcset="/assets/hero-luat-480w.webp 480w"
    type="image/webp">
  <source
    media="(max-width: 768px)"
    srcset="/assets/hero-luat-768w.webp 768w"
    type="image/webp">
  <source
    media="(min-width: 769px)"
    srcset="/assets/hero-luat-1440w.webp 1440w, /assets/hero-luat-1920w.webp 1920w"
    sizes="100vw"
    type="image/webp">
  <!-- Fallback -->
  <img
    src="/assets/hero-luat-1440w.jpg"
    alt="Sinh viên Luật Kinh tế DLA"
    width="1440" height="810"
    fetchpriority="high">
</picture>

<!-- Ảnh trong grid — lazy + responsive -->
<img
  src="/assets/giang-vien-400w.webp"
  srcset="/assets/giang-vien-200w.webp 200w,
          /assets/giang-vien-400w.webp 400w"
  sizes="(max-width: 768px) 50vw, 200px"
  alt="ThS. Nguyễn Văn A – Giảng viên Kế toán"
  width="400" height="400"
  loading="lazy"
  decoding="async">
```

#### Mục Tiêu Kích Thước Ảnh

| Loại | Kích thước tối đa | Dimension tối ưu |
|------|-----------------|----------------|
| Hero Full-width | 200KB | 1920×1080 (WebP) |
| Hero Mobile | 80KB | 480×640 (WebP) |
| OG Image | 150KB | 1200×630 (JPEG) |
| Ảnh GV/SV | 30KB | 400×400 (WebP) |
| Gallery thumb | 50KB | 800×600 (WebP) |
| Logo partner | 10KB | SVG preferred |

**Tool nén ảnh:** [Squoosh](https://squoosh.app/) | [ImageOptim](https://imageoptim.com/) | [Sharp CLI](https://sharp.pixelplumbing.com/)

---

### 2.4 Tối Ưu JavaScript

```html
<!-- ✅ Script defer — không block HTML parsing -->
<script src="/js/main.js" defer></script>

<!-- ✅ Script async — load song song, không đảm bảo thứ tự -->
<script src="https://www.googletagmanager.com/gtag/js?id=G-XXXX" async></script>

<!-- ✅ Module type — tree-shaking + lazy import -->
<script type="module">
  // Chỉ import khi cần
  const { initFAQ } = await import('./modules/faq.js');
  const { initSlider } = await import('./modules/slider.js');
  initFAQ();
  initSlider();
</script>

<!-- ✅ Lazy load heavy components -->
<script>
  // Chỉ load lightbox khi user click ảnh
  document.querySelector('.gallery').addEventListener('click', async () => {
    const { Lightbox } = await import('./modules/lightbox.js');
    new Lightbox().open();
  }, { once: true });

  // Load chat widget sau 3 giây
  setTimeout(() => {
    const script = document.createElement('script');
    script.src = '/js/chat-widget.js';
    document.head.appendChild(script);
  }, 3000);
</script>
```

**Mục tiêu JavaScript Bundle:**

| File | Mục tiêu | Ghi chú |
|------|---------|---------|
| main.js (core) | < 15KB gzip | Navigation, scroll, sticky bar |
| form.js | < 8KB gzip | Form validation + submit |
| tracking.js | < 5KB gzip | GA4 events |
| faq.js | < 3KB gzip | Accordion |
| slider.js | < 5KB gzip | Testimonial slider |
| lightbox.js | < 10KB gzip | Lazy loaded |

---

### 2.5 Tối Ưu Web Fonts

```css
/* ① Khai báo @font-face chuẩn */
@font-face {
  font-family: 'Be Vietnam Pro';
  src: url('/fonts/BeVietnamPro-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;       /* ← QUAN TRỌNG: Hiện text ngay với system font */
}

@font-face {
  font-family: 'Be Vietnam Pro';
  src: url('/fonts/BeVietnamPro-SemiBold.woff2') format('woff2');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}

/* ② Fallback font stack tương tự -->*/
body {
  font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif;
}

/* ③ Size-adjust để giảm CLS khi font swap */
@font-face {
  font-family: 'Be Vietnam Pro Fallback';
  src: local('Segoe UI');
  size-adjust: 100.3%;
  ascent-override: 95%;
  descent-override: 22%;
}
```

**Chỉ load font weight thực sự dùng:**
- Regular (400) — body text
- SemiBold (600) — headings, buttons
- Bold (700) — hero title (nếu cần)

**Tránh:** Italic weight (ít dùng), Light (300) trừ khi thiết kế yêu cầu.

---

### 2.6 HTTP Headers Tối Ưu

**Cấu hình trên server DLA (Apache/Nginx):**

#### Cache-Control
```nginx
# Static assets — cache dài hạn (versioned bởi filename hash)
location ~* \.(woff2|jpg|webp|png|svg|ico)$ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}

location ~* \.(css|js)$ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}

# HTML — không cache hoặc cache ngắn
location ~* \.html$ {
  add_header Cache-Control "public, max-age=3600, must-revalidate";
}
```

#### Compression
```nginx
# Gzip/Brotli compression
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
gzip_min_length 1024;

# Brotli (tốt hơn gzip 15-20%)
brotli on;
brotli_types text/css application/javascript;
```

#### Security Headers (Cũng tốt cho SEO trust)
```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "SAMEORIGIN";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

---

### 2.7 Core Web Vitals — Checklist Kỹ Thuật

#### LCP (Largest Contentful Paint) — Mục tiêu < 2.5s

| Nguyên nhân LCP chậm | Giải pháp |
|---------------------|----------|
| Hero image to | Dùng WebP + srcset + `fetchpriority="high"` |
| Font chưa load | `font-display: swap` + preload font |
| Server slow (TTFB cao) | Cache HTML, CDN, server-side preload |
| CSS render-blocking | Critical CSS inline, defer non-critical |
| Hero image lazy load | **KHÔNG dùng** `loading="lazy"` cho hero image |

#### CLS (Cumulative Layout Shift) — Mục tiêu < 0.1

```css
/* ① Luôn khai báo width/height cho ảnh */
img { width: 100%; height: auto; aspect-ratio: 16/9; }

/* ② Reserve space cho font trước khi load */
.hero__title { min-height: 3rem; }

/* ③ Tránh inject nội dung trên nội dung hiện có */
.sticky-bar { position: fixed; bottom: 0; } /* fixed không gây CLS */

/* ④ Banner/Ad có kích thước cố định */
.banner-placeholder { width: 100%; height: 90px; background: #f0f0f0; }
```

**Kiểm tra:** Chrome DevTools → Performance → Layout Shifts

#### INP (Interaction to Next Paint) — Mục tiêu < 200ms

```javascript
// ① Debounce scroll listener
let scrollTimeout;
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(updateStickyBar, 50);
}, { passive: true }); // passive: true để không block scroll

// ② Defer heavy JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Khởi tạo slider sau DOMContentLoaded
  requestIdleCallback(() => {
    initTestimonialSlider();
  });
});

// ③ Tránh long tasks > 50ms
// Chia nhỏ vòng lặp nặng
async function processLargeArray(items) {
  for (let i = 0; i < items.length; i++) {
    processItem(items[i]);
    if (i % 50 === 0) await new Promise(r => setTimeout(r, 0)); // yield
  }
}
```

---

### 2.8 Lazy Loading Nâng Cao

```javascript
// Intersection Observer cho lazy images
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.srcset = img.dataset.srcset || '';
      img.classList.remove('lazy');
      imageObserver.unobserve(img);
    }
  });
}, {
  rootMargin: '200px 0px', // Preload trước 200px
  threshold: 0.01
});

document.querySelectorAll('img.lazy').forEach(img => {
  imageObserver.observe(img);
});

// Lazy load sections không quan trọng
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Load content của section này
    }
  });
}, { rootMargin: '100px' });
```

---

### 2.9 Prefetch & Prerender Strategy

```html
<!-- Prefetch: Tải trước trang người dùng có thể click tiếp -->
<!-- Khi user hover vào ngành liên quan -->
<link rel="prefetch" href="/dai-hoc-chinh-quy/ke-toan/" as="document">

<!-- Prefetch ảnh hero của trang kế tiếp khi user ở cuối trang -->
<link rel="prefetch" href="/assets/hero-ke-toan.webp" as="image">

<!-- DNS Prefetch cho domain ngoài -->
<link rel="dns-prefetch" href="//fonts.googleapis.com">
<link rel="dns-prefetch" href="//www.google-analytics.com">
<link rel="dns-prefetch" href="//tuyensinh.daihoclongan.edu.vn">
```

**Dynamic prefetch khi hover:**
```javascript
// Prefetch khi user hover vào link ngành
document.querySelectorAll('.related-program__link').forEach(link => {
  link.addEventListener('mouseenter', () => {
    const prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = link.href;
    document.head.appendChild(prefetch);
  }, { once: true });
});
```

---

### 2.10 Service Worker (Offline Support)

```javascript
// sw.js — Service Worker cơ bản
const CACHE_NAME = 'dla-landing-v1';
const STATIC_ASSETS = [
  '/',
  '/css/main.css',
  '/js/main.js',
  '/fonts/BeVietnamPro-Regular.woff2',
  '/assets/logo-dla.svg',
  '/offline.html'
];

// Cache static assets khi install
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
});

// Stale-While-Revalidate strategy
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
        return response;
      });
      return cached || network;
    })
  );
});
```

**Khi nào cần Service Worker:**
- Nhóm 4 (Từ Xa) — học viên ở vùng có internet kém
- Hub pages — trang được truy cập nhiều nhất

---

## SEO-PHẦN 3: CÔNG CỤ ĐO LƯỜNG & MONITORING

### 3.1 Bộ Công Cụ Bắt Buộc

| Công cụ | Mục đích | Tần suất check |
|---------|---------|---------------|
| Google Search Console | Index status, crawl errors, keywords | Tuần/lần |
| Google Analytics 4 | Traffic, conversion, user behavior | Ngày/lần (2 tuần đầu) |
| Google PageSpeed Insights | Core Web Vitals | Sau mỗi deploy |
| Google Rich Results Test | Schema markup validation | Sau mỗi deploy |
| Screaming Frog (free: 500 URLs) | Technical SEO audit | Tháng/lần |
| Ahrefs / Semrush (nếu có) | Keyword ranking, backlinks | Tháng/lần |
| Facebook Sharing Debugger | OG tags, share preview | Sau mỗi deploy |

### 3.2 Dashboard SEO Hàng Tuần

Báo cáo SEO ngắn (mỗi thứ 2):

```
📊 BÁO CÁO SEO TUẦN [X] — DLA LANDING PAGES

1. CORE WEB VITALS (từ Search Console)
   LCP: [X]s → [Tốt/Cần cải thiện/Kém]
   CLS: [X]   → [Tốt/Cần cải thiện/Kém]
   INP: [X]ms → [Tốt/Cần cải thiện/Kém]

2. TOP 5 TRANG (PageViews tuần này)
   1. [Ngành] [Nhóm]: [X] views
   ...

3. TOP TỪ KHÓA DẪN TRAFFIC
   "[từ khóa]": Vị trí [X], Clicks [Y]

4. CONVERSION
   Form submits: [X] (↑/↓ X% so tuần trước)
   Click hotline: [X]
   CTA Hero clicks: [X]

5. LỖI CẦN XỬ LÝ
   Crawl errors: [X] URLs
   404s mới: [danh sách]
```

### 3.3 Google Search Console Setup

```
Sau khi deploy production:
1. Thêm property: tuyensinh.daihoclongan.edu.vn
2. Verify qua DNS TXT hoặc HTML file
3. Submit sitemap: /sitemap.xml
4. Kiểm tra Coverage report sau 3-5 ngày
5. Request Indexing cho các trang quan trọng nhất (hub pages)
6. Setup email alerts cho crawl errors
```

---

## SEO-PHẦN 4: CHECKLIST DEPLOY THEO TIÊU CHUẨN SEO + PERFORMANCE

### Trước Deploy (Pre-Deploy SEO/Perf Checklist)

**SEO — Mỗi trang:**
- [ ] Title unique, ≤ 60 ký tự, chứa từ khóa + tên trường
- [ ] Meta description unique, 150-160 ký tự
- [ ] Canonical URL đúng, self-referencing
- [ ] 1 H1 duy nhất, heading hierarchy đúng thứ tự
- [ ] Tất cả `<img>` có `alt` attribute có nội dung (trừ ảnh decorative có `alt=""`)
- [ ] URL slug chuẩn: chữ thường, gạch ngang, không dấu
- [ ] Schema JSON-LD validate qua Rich Results Test
- [ ] OG tags: og:title, og:description, og:image (1200×630), og:url
- [ ] `<html lang="vi">` tồn tại
- [ ] Sitemap.xml được cập nhật

**Performance — Mỗi trang:**
- [ ] Hero image dùng WebP, có `fetchpriority="high"`, KHÔNG có `loading="lazy"`
- [ ] Tất cả ảnh khác có `loading="lazy"` và `decoding="async"`
- [ ] Font có `font-display: swap`
- [ ] Critical CSS được inline trong `<head>`
- [ ] JavaScript dùng `defer` hoặc `async`
- [ ] PageSpeed Mobile ≥ 70 (LCP < 2.5s, CLS < 0.1)
- [ ] Tổng dung lượng trang < 3MB (uncompressed)
- [ ] Không có ảnh đơn lẻ > 500KB
- [ ] Gzip/Brotli được bật trên server
- [ ] `rel="preconnect"` cho Google Fonts, GTM

### Sau Deploy (Post-Deploy SEO/Perf Checklist — 1 tuần)

- [ ] Google Search Console không có crawl errors mới
- [ ] Các trang được Google index (dùng `site:` operator)
- [ ] PageSpeed Insights production ≥ staging results
- [ ] Facebook Debugger: OG image hiển thị đúng
- [ ] Rich Results Test: Schema valid
- [ ] Internal links không bị broken (kiểm tra qua Screaming Frog)
- [ ] 301 redirects từ trang cũ → trang mới hoạt động

---

*Phần SEO & Performance Optimization là một phần của Implementation Plan v2.0*
*Cập nhật: 22/04/2026*

