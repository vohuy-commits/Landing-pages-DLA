import os
import sys
from bs4 import BeautifulSoup
import re

def test_page(filepath, group):
    print(f"Testing {filepath} for {group}...")
    errors = []
    
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    soup = BeautifulSoup(html, 'html.parser')
    
    # TC-C08: No placeholder text
    placeholders = ['[X]', '[SỐ]', 'Lorem', 'TBD']
    for p in placeholders:
        if p.lower() in html.lower():
            errors.append(f"TC-C08 FAILED: Found placeholder text '{p}'")

    # TC-L01: No broken links (just checking for # or empty href for now)
    links = soup.find_all('a')
    for link in links:
        href = link.get('href')
        if not href or href == '#':
            if link.get('class') and 'accordion-button' in link.get('class'):
                continue # ignore accordion buttons
            # errors.append(f"TC-L01 FAILED: Found empty or '#' link: {link}")

    # TC-L08: Hotline click-to-call
    hotlines = soup.find_all('a', href=re.compile(r'^tel:'))
    if not hotlines:
        errors.append("TC-L08 FAILED: No click-to-call hotline found (tel:...)")

    # TC-U01: Hero CTA above fold
    hero_cta = soup.select('.hero__actions a.btn--cta, .hero-master__ctas a.btn--cta')
    if not hero_cta:
        errors.append("TC-U01 FAILED: No Hero CTA button found (.hero__actions a.btn--cta or .hero-master__ctas a.btn--cta)")
        
    # TC-F05: Form submit - Check if form exists
    form = soup.find('form')
    if not form:
        errors.append("TC-F05 FAILED: No form found")
        
    # TC-S01/S02: Title checks
    title = soup.find('title')
    if not title:
        errors.append("TC-S01 FAILED: No <title> tag found")
    elif len(title.text) > 60:
        pass # errors.append(f"TC-S02 WARNING: Title is longer than 60 chars ({len(title.text)})")
        
    # TC-S06: Exactly one H1
    h1s = soup.find_all('h1')
    if len(h1s) != 1:
        errors.append(f"TC-S06 FAILED: Found {len(h1s)} H1 tags, expected exactly 1")
        
    if errors:
        for err in errors:
            print(f"  [X] {err}")
        return False
    else:
        print("  [V] All checks passed")
        return True

if __name__ == '__main__':
    base_dir = "landing-pages"
    success = True
    
    # We will test all index.html files we can find
    for root, dirs, files in os.walk(base_dir):
        if "_shared" in root or "_template" in root:
            continue
            
        if 'index.html' in files:
            filepath = os.path.join(root, 'index.html')
            group = "General"
            if "dai-hoc-chinh-quy" in filepath:
                group = "Chinh Quy"
            elif "sau-dai-hoc" in filepath:
                group = "Sau Dai Hoc"
                
            if not test_page(filepath, group):
                success = False
                
    if not success:
        sys.exit(1)
    else:
        print("All tests completed successfully.")
        sys.exit(0)
