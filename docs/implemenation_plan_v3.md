# implementation_plan_3.md

# KẾ HOẠCH TRIỂN KHAI TỔ CHỨC LẠI LANDING PAGE
## Mục tiêu: gom phần chung vào shared, phần riêng giữ theo từng ngành để cập nhật nhanh, ít lỗi, dễ mở rộng

---

## 1. Bối cảnh hiện tại

Hiện nay hệ thống đang tổ chức theo hướng mỗi nhóm/ngành là một landing page riêng, ví dụ:

- `landing-pages/dai-hoc-chinh-quy`
- `landing-pages/dao-tao-thuong-xuyen`
- `landing-pages/dao-tao-tu-xa`
- `landing-pages/sau-dai-hoc`

Cách làm này giúp triển khai ban đầu nhanh. Tuy nhiên khi số landing page tăng lên và nội dung phải cập nhật thường xuyên thì bắt đầu phát sinh nhiều vấn đề:

- cùng một nội dung nhưng phải sửa nhiều nơi
- dễ lệch nội dung giữa các trang
- khó kiểm soát phiên bản
- sửa giao diện chung phải mở nhiều file
- thêm ngành mới mất thời gian vì phải sao chép và chỉnh thủ công nhiều chỗ
- dễ lỗi SEO, meta, CTA, form, điều hướng nếu sửa không đồng bộ

---

## 2. Mục tiêu tổ chức lại

Tổ chức lại hệ thống theo nguyên tắc:

### 2.1. Cái gì dùng chung thì để 1 nơi
Chỉ sửa một lần, tất cả landing page liên quan tự cập nhật theo.

### 2.2. Cái gì riêng của ngành thì tách riêng
Mỗi ngành chỉ cập nhật phần nội dung đặc thù của mình.

### 2.3. Landing page về sau chỉ còn là:
- khung trang
- gọi các section dùng chung
- truyền dữ liệu riêng của ngành vào

### 2.4. Ưu tiên giải pháp đơn giản, dễ duy trì
Không đi vào kiến trúc quá nặng hoặc quá phức tạp nếu chưa thật sự cần.

---

## 3. Nguyên tắc phân tách nội dung

## 3.1. Nhóm nội dung dùng chung
Các hạng mục này nên đưa vào shared:

- header
- footer
- sticky CTA
- nút “Đăng ký tư vấn ngay”
- form tư vấn
- section “Vì sao chọn DLA”
- section lợi thế học tại trường
- testimonial template
- FAQ template
- section CTA cuối trang
- side navigation
- style chung
- animation chung
- spacing/layout chuẩn
- helper SEO chung
- metadata mặc định
- schema mặc định
- component card, badge, accordion, gallery, timeline

## 3.2. Nhóm nội dung riêng theo ngành/chương trình
Các hạng mục này cần để riêng từng landing page:

- tên ngành/chương trình
- mô tả ngành
- học phần tiêu biểu
- đội ngũ giảng viên
- chuẩn đầu ra
- cơ hội việc làm
- đối tượng tuyển sinh
- học phí
- thời gian đào tạo
- hình ảnh riêng
- video riêng
- FAQ riêng
- SEO title/description riêng
- keyword riêng
- schema riêng nếu cần
- section đặc thù của ngành

---

## 4. Mô hình tổ chức đề xuất

## 4.1. Kiến trúc tổng thể
Chia thành 3 lớp:

### Lớp 1: Shared UI
Chứa tất cả layout, section, component dùng chung.

### Lớp 2: Shared data
Chứa dữ liệu dùng chung cho toàn bộ site hoặc nhiều landing page.

### Lớp 3: Page-specific data
Chứa dữ liệu riêng cho từng landing page/ngành.

---

## 5. Cấu trúc thư mục đề xuất

```bash
landing-pages/
  _shared/
    layouts/
      landing-layout.js
    sections/
      hero.js
      program-overview.js
      why-dla.js
      curriculum.js
      lecturers.js
      career-opportunities.js
      tuition.js
      faq.js
      consultation-form.js
      testimonials.js
      footer-cta.js
      side-navigation.js
    components/
      button.js
      card.js
      badge.js
      chips.js
      accordion.js
      timeline.js
      gallery.js
      section-title.js
    styles/
      variables.css
      shared.css
      utilities.css
    seo/
      build-meta.js
      build-schema.js
    utils/
      merge-data.js
      slugify.js
      format-url.js

  _template/
    index.html
    page-data.json
    seo.json
    assets/

  dai-hoc-chinh-quy/
    index.html
    page-data.json
    seo.json
    assets/

  dao-tao-thuong-xuyen/
    index.html
    page-data.json
    seo.json
    assets/

  dao-tao-tu-xa/
    index.html
    page-data.json
    seo.json
    assets/

  sau-dai-hoc/
    index.html
    page-data.json
    seo.json
    assets/

shared-data/
  site/
    contact.json
    navigation.json
    footer.json
    cta.json
    seo-default.json
    schema-default.json
    social-links.json

  common/
    why-dla.json
    testimonials.json
    faq-common.json
    admissions-common.json
    consultation-form.json

  forms/
    consultation-form-config.json

scripts/
  build-pages.js
  validate-page-data.js
  validate-seo.js