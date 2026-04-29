module.exports.renderNewSections = function(data) {
    if (!data) return '';
    return `
  <!-- ══════════════════════════════════
       NEW SECTION 1: HỌC PHẦN TIÊU BIỂU
  ══════════════════════════════════ -->
  <section class="section section--light" id="hoc-phan">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Chương Trình Đào Tạo</span>
        <h2>Các Học Phần Tiêu Biểu</h2>
        <p>Những môn học cốt lõi giúp bạn nắm vững kiến thức và kỹ năng thực tế.</p>
      </div>
      <div class="hoc-phan-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top:2rem;">
        ${data.hocPhanData ? data.hocPhanData.map(hp => `
        <div style="background:#fff; padding:1.5rem; border-radius:12px; box-shadow:0 4px 6px rgba(0,0,0,0.05); border-left:4px solid var(--color-primary)">
            <h3 style="font-size:1.125rem; font-weight:700; margin-bottom:0.5rem">${hp.name}</h3>
            <p style="color:#666">${hp.desc}</p>
        </div>
        `).join('') : ''}
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════════
       NEW SECTION 2: ĐỘI NGŨ GIẢNG VIÊN
  ══════════════════════════════════ -->
  <section class="section" id="giang-vien">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Đội ngũ chuyên gia</span>
        <h2>Giảng Viên Tiêu Biểu</h2>
        <p>Học hỏi từ những giảng viên giàu kinh nghiệm thực chiến.</p>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top:2rem;">
        ${data.giangVienData ? data.giangVienData.map(gv => `
        <div style="text-align:center">
            <img src="${gv.avatar}" alt="${gv.name}" style="width:120px; height:120px; border-radius:50%; object-fit:cover; margin-bottom:1rem; border:3px solid var(--color-primary)">
            <h3 style="font-size:1.125rem; font-weight:700">${gv.name}</h3>
            <p style="color:var(--color-primary); font-weight:600; font-size:0.875rem">${gv.role}</p>
            <p style="color:#666; font-size:0.875rem; margin-top:0.5rem">${gv.desc}</p>
        </div>
        `).join('') : ''}
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════════
       NEW SECTION 3: BẢNG TIN & THÔNG BÁO
  ══════════════════════════════════ -->
  <section class="section section--light" id="bang-tin">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Tin tức cập nhật</span>
        <h2>Bảng Tin & Thông Báo Tuyển Sinh</h2>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top:2rem;">
        ${data.bangTinData ? data.bangTinData.map(tin => `
        <a href="${tin.link}" style="display:block; text-decoration:none; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.05); transition:transform 0.2s">
            <div style="padding:1.5rem">
                <span class="badge badge--primary" style="margin-bottom:1rem; display:inline-block">${tin.date}</span>
                <h3 style="font-size:1.125rem; font-weight:700; color:var(--color-dark); margin-bottom:0.5rem">${tin.title}</h3>
                <p style="color:#666; font-size:0.875rem">${tin.desc}</p>
            </div>
        </a>
        `).join('') : ''}
      </div>
    </div>
  </section>
`;
};
