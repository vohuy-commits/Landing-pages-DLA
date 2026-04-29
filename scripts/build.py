import os
import json
import re
import random

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_DIR = os.path.join(ROOT_DIR, 'landing-pages')
TEMPLATE_PATH = os.path.join(PAGES_DIR, '_template', 'index.html')

def render_hero(data):
    if not data: return ""
    badges_html = ""
    for b in data.get('badges', []):
        badges_html += f"""
        <div class="hero__badge" role="listitem">
          <i class="fa {b['icon']}" aria-hidden="true"></i> {b['text']}
        </div>"""
        
    breadcrumbs_html = ""
    bc_list = data.get('breadcrumbs', [])
    for i, bc in enumerate(bc_list):
        if i == len(bc_list) - 1:
            breadcrumbs_html += f'<span class="current">{bc["label"]}</span>'
        else:
            breadcrumbs_html += f'<a href="{bc["url"]}">{bc["label"]}</a><span class="separator" aria-hidden="true">›</span>\n        '

    return f"""
  <header class="hero" id="hero" role="banner">
    <div class="hero__bg" aria-hidden="true">
      <img src="{data.get('bgImage', '')}" alt="{data.get('bgAlt', '')}" width="1920" height="1080" fetchpriority="high" decoding="async">
    </div>
    <div class="hero__overlay" aria-hidden="true"></div>
    <div class="hero__content">
      <nav class="breadcrumb" aria-label="Vị trí trang" style="margin-bottom:2rem;opacity:.8">
        <a href="/">Tuyển sinh</a>
        <span class="separator" aria-hidden="true">›</span>
        {breadcrumbs_html}
      </nav>
      <div class="hero__eyebrow">
        <i class="fa fa-graduation-cap" aria-hidden="true"></i>
        {data.get('eyebrow', '')}
      </div>
      <h1 class="hero__title">
        Ngành <span class="highlight">{data.get('titleHighlight', '')}</span><br>
        {data.get('titleSuffix', '')}
      </h1>
      <p class="hero__desc">
        {data.get('description', '')}
      </p>
      <div class="hero__badges" role="list">
        {badges_html}
      </div>
      <div class="hero__actions">
        <a href="#tu-van" class="btn btn--cta" id="hero-cta-primary" data-cta-section="hero">
          <i class="fa fa-pen-to-square" aria-hidden="true"></i> Đăng Ký Xét Tuyển 2026
        </a>
        <a href="tel:0917241544" class="btn btn--ghost" id="hero-cta-phone">
          <i class="fa fa-phone" aria-hidden="true"></i> 0917 241 544
        </a>
      </div>
    </div>
    <div class="hero__scroll-hint" aria-hidden="true">
      <div class="scroll-mouse"></div>
      <span>Kéo xuống</span>
    </div>
  </header>"""

def render_quick_info(data):
    if not data: return ""
    
    # Extract info from eyebrow or description if possible
    eyebrow = data.get('eyebrow', '')
    ma_nganh = "Theo quy định"
    match_ma = re.search(r'Mã ngành (\d+)', eyebrow)
    if match_ma:
        ma_nganh = match_ma.group(1)
        
    thoi_gian = "4 năm"
    for b in data.get('badges', []):
        if "năm" in b['text'].lower():
            thoi_gian = b['text'].split(' (')[0]
            
    return f"""
  <div class="quick-info-bar">
    <div class="quick-info-item">
      <div class="quick-info-icon"><i class="fa fa-fingerprint"></i></div>
      <div class="quick-info-content">
        <span class="quick-info-label">Mã ngành</span>
        <span class="quick-info-value">{ma_nganh}</span>
      </div>
    </div>
    <div class="quick-info-item">
      <div class="quick-info-icon"><i class="fa fa-money-bill-wave"></i></div>
      <div class="quick-info-content">
        <span class="quick-info-label">Học phí (Ước tính)</span>
        <span class="quick-info-value">7 - 9 triệu / HK</span>
      </div>
    </div>
    <div class="quick-info-item">
      <div class="quick-info-icon"><i class="fa fa-layer-group"></i></div>
      <div class="quick-info-content">
        <span class="quick-info-label">Tổ hợp xét tuyển</span>
        <span class="quick-info-value">A00, A01, D01, C00...</span>
      </div>
    </div>
    <div class="quick-info-item">
      <div class="quick-info-icon"><i class="fa fa-clock"></i></div>
      <div class="quick-info-content">
        <span class="quick-info-label">Thời gian đào tạo</span>
        <span class="quick-info-value">{thoi_gian}</span>
      </div>
    </div>
  </div>
"""

def render_new_sections(data):
    if not data: return ""
    
    # Hoc Phan
    hocphan_html = ""
    for hp in data.get('hocPhanData', []):
        hocphan_html += f"""
        <div style="background:#fff; padding:1.5rem; border-radius:12px; box-shadow:0 4px 6px rgba(0,0,0,0.05); border-left:4px solid var(--color-primary)">
            <h3 style="font-size:1.125rem; font-weight:700; margin-bottom:0.5rem">{hp['name']}</h3>
            <p style="color:#666">{hp['desc']}</p>
        </div>"""
        
    # Giang Vien
    giangvien_html = ""
    for gv in data.get('giangVienData', []):
        giangvien_html += f"""
        <div style="text-align:center">
            <img src="{gv['avatar']}" alt="{gv['name']}" style="width:120px; height:120px; border-radius:50%; object-fit:cover; margin-bottom:1rem; border:3px solid var(--color-primary)">
            <h3 style="font-size:1.125rem; font-weight:700">{gv['name']}</h3>
            <p style="color:var(--color-primary); font-weight:600; font-size:0.875rem">{gv['role']}</p>
            <p style="color:#666; font-size:0.875rem; margin-top:0.5rem">{gv['desc']}</p>
        </div>"""
        
    # Bang Tin
    bangtin_html = ""
    for tin in data.get('bangTinData', []):
        bangtin_html += f"""
        <a href="{tin['link']}" style="display:block; text-decoration:none; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.05); transition:transform 0.2s">
            <div style="padding:1.5rem">
                <span class="badge badge--primary" style="margin-bottom:1rem; display:inline-block">{tin['date']}</span>
                <h3 style="font-size:1.125rem; font-weight:700; color:var(--color-dark); margin-bottom:0.5rem">{tin['title']}</h3>
                <p style="color:#666; font-size:0.875rem">{tin['desc']}</p>
            </div>
        </a>"""

    return f"""
  <section class="section section--light" id="hoc-phan">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Chương Trình Đào Tạo</span>
        <h2>Các Học Phần Tiêu Biểu</h2>
        <p>Những môn học cốt lõi giúp bạn nắm vững kiến thức và kỹ năng thực tế.</p>
      </div>
      <div class="hoc-phan-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top:2rem;">
        {hocphan_html}
      </div>
    </div>
  </section>

  <section class="section" id="giang-vien">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Đội ngũ chuyên gia</span>
        <h2>Giảng Viên Tiêu Biểu</h2>
        <p>Học hỏi từ những giảng viên giàu kinh nghiệm thực chiến.</p>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top:2rem;">
        {giangvien_html}
      </div>
    </div>
  </section>

  <section class="section section--light" id="bang-tin">
    <div class="container">
      <div class="section-header animate-fade-up">
        <span class="eyebrow">Tin tức cập nhật</span>
        <h2>Bảng Tin & Thông Báo Tuyển Sinh</h2>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top:2rem;">
        {bangtin_html}
      </div>
    </div>
  </section>
"""

def render_related_programs(root_path):
    parent_dir = os.path.dirname(root_path)
    siblings = []
    
    for item in os.listdir(parent_dir):
        item_path = os.path.join(parent_dir, item)
        if os.path.isdir(item_path) and item_path != root_path:
            # check if it has page-data.json
            if os.path.exists(os.path.join(item_path, 'page-data.json')):
                siblings.append(item)
                
    if not siblings:
        return ""
        
    random.shuffle(siblings)
    selected = siblings[:3]
    
    cards_html = ""
    for s in selected:
        s_data_path = os.path.join(parent_dir, s, 'page-data.json')
        try:
            with open(s_data_path, 'r', encoding='utf-8') as f:
                s_data = json.load(f)
                title = s_data.get('hero', {}).get('titleHighlight', s)
                desc = s_data.get('hero', {}).get('description', '')[:80] + '...'
                cards_html += f"""
        <a href="../{s}/" class="related-card" style="display:block; padding:1.5rem; background:#fff; border-radius:12px; text-decoration:none; box-shadow:0 4px 10px rgba(0,0,0,0.05); border:1px solid var(--color-border); transition:transform 0.2s">
            <h3 style="font-size:1.125rem; font-weight:700; color:var(--color-primary); margin-bottom:0.5rem">{title}</h3>
            <p style="color:#666; font-size:0.875rem">{desc}</p>
        </a>"""
        except:
            pass

    if not cards_html: return ""

    return f"""
  <section class="section section--light" style="padding-top:2rem">
    <div class="container">
      <div class="section-header text-center">
        <h2>Các Ngành Tương Tự</h2>
        <p>Khám phá thêm các chuyên ngành khác thuộc cùng hệ đào tạo.</p>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top:2rem;">
        {cards_html}
      </div>
    </div>
  </section>
"""

def build():
    print("Building landing pages...")
    if not os.path.exists(TEMPLATE_PATH):
        print("Template not found:", TEMPLATE_PATH)
        return
        
    with open(TEMPLATE_PATH, 'r', encoding='utf-8') as f:
        template_raw = f.read()
        
    for root, dirs, files in os.walk(PAGES_DIR):
        if "_shared" in root or "_template" in root:
            continue
            
        data_path = os.path.join(root, 'page-data.json')
        if os.path.exists(data_path):
            try:
                with open(data_path, 'r', encoding='utf-8') as f:
                    page_data = json.load(f)
                    
                html = template_raw.replace('{{META_TITLE}}', page_data.get('seo', {}).get('title', ''))
                html = html.replace('{{META_DESCRIPTION}}', page_data.get('seo', {}).get('description', ''))
                
                hero_html = render_hero(page_data.get('hero', {}))
                html = html.replace('{{HERO_SECTION}}', hero_html)
                
                quick_info_html = render_quick_info(page_data.get('hero', {}))
                html = html.replace('{{QUICK_INFO_BAR}}', quick_info_html)
                
                new_sections_html = render_new_sections(page_data.get('newSections', {}))
                html = html.replace('{{NEW_SECTIONS}}', new_sections_html)
                
                related_html = render_related_programs(root)
                html = html.replace('{{RELATED_PROGRAMS}}', related_html)
                
                out_path = os.path.join(root, 'index.html')
                with open(out_path, 'w', encoding='utf-8') as f:
                    f.write(html)
                    
                rel_path = os.path.relpath(out_path, ROOT_DIR)
                print(f"- Compiled {rel_path}")
            except Exception as e:
                print(f"Error generating page for {root}: {e}")

if __name__ == "__main__":
    build()
