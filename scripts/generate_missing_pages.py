import os
import json

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_DIR = os.path.join(ROOT_DIR, 'landing-pages')

# Template for generating page-data.json
def create_template(system_name, major_name, system_dir, major_dir):
    title = f"{major_name} - {system_name}"
    return {
      "hero": {
        "badges": [
          {"icon": "fa-clock", "text": "Đào tạo chuẩn theo quy định"},
          {"icon": "fa-medal", "text": "Bằng cấp chính quy"}
        ],
        "bgAlt": f"Sinh viên ngành {major_name}",
        "bgImage": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&q=80&fm=webp",
        "breadcrumbs": [
          {"label": system_name, "url": "../"},
          {"label": major_name, "url": "#"}
        ],
        "description": f"Chương trình đào tạo ngành {major_name} thuộc hệ {system_name} tại DLA. Cung cấp kiến thức nền tảng và chuyên sâu.",
        "eyebrow": f"{system_name} · Chuẩn Bộ GD&ĐT",
        "titleHighlight": major_name,
        "titleSuffix": "Khởi đầu vững chắc cho tương lai"
      },
      "newSections": {
        "bangTinData": [],
        "giangVienData": [],
        "hocPhanData": []
      },
      "seo": {
        "description": f"Tuyển sinh ngành {major_name} ({system_name}) tại DLA.",
        "title": f"Ngành {major_name} | {system_name} | Tuyển sinh DLA"
      }
    }

def format_name(folder_name):
    words = folder_name.split('-')
    if folder_name == 'cong-nghe-thong-tin': return "Công nghệ thông tin"
    if folder_name == 'ke-toan': return "Kế toán"
    if folder_name == 'quan-tri-kinh-doanh': return "Quản trị kinh doanh"
    if folder_name == 'luat-kinh-te': return "Luật kinh tế"
    if folder_name == 'ngon-ngu-anh': return "Ngôn ngữ Anh"
    if folder_name == 'kinh-doanh-quoc-te': return "Kinh doanh quốc tế"
    if folder_name == 'tai-chinh-ngan-hang': return "Tài chính ngân hàng"
    if folder_name == 'kien-truc': return "Kiến trúc"
    if folder_name == 'du-lich': return "Du lịch"
    
    if folder_name == 'dai-hoc-chinh-quy': return "Đại học Chính quy"
    if folder_name == 'dao-tao-tu-xa': return "Đào tạo Từ xa"
    if folder_name == 'sau-dai-hoc': return "Sau Đại học"
    if folder_name == 'dao-tao-thuong-xuyen': return "Đào tạo Thường xuyên"
    
    return " ".join([w.capitalize() for w in words])

generated_count = 0
for root, dirs, files in os.walk(PAGES_DIR):
    # skip shared/template
    if "_shared" in root or "_template" in root:
        continue
    
    rel_path = os.path.relpath(root, PAGES_DIR)
    parts = rel_path.split(os.sep)
    
    # We only care about level 2 directories (e.g. dai-hoc-chinh-quy/kien-truc)
    if len(parts) == 2:
        system_dir = parts[0]
        major_dir = parts[1]
        
        data_path = os.path.join(root, 'page-data.json')
        if not os.path.exists(data_path):
            system_name = format_name(system_dir)
            major_name = format_name(major_dir)
            
            data = create_template(system_name, major_name, system_dir, major_dir)
            with open(data_path, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
            print(f"Created: {data_path}")
            generated_count += 1

print(f"Done. Generated {generated_count} files.")
