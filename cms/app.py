import os
import json
import subprocess
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder='public', static_url_path='')
CORS(app)

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_DIR = os.path.join(ROOT_DIR, 'landing-pages')
SCRIPTS_DIR = os.path.join(ROOT_DIR, 'scripts')
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')
LEADS_FILE = os.path.join(DATA_DIR, 'leads.json')

if not os.path.exists(DATA_DIR):
    os.makedirs(DATA_DIR)
if not os.path.exists(LEADS_FILE):
    with open(LEADS_FILE, 'w', encoding='utf-8') as f:
        json.dump([], f)

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/pages', methods=['GET'])
def get_pages():
    pages = []
    for root, dirs, files in os.walk(PAGES_DIR):
        if "_shared" in root or "_template" in root:
            continue
        data_path = os.path.join(root, 'page-data.json')
        if os.path.exists(data_path):
            rel_path = os.path.relpath(root, PAGES_DIR)
            # Read basic info
            try:
                with open(data_path, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                title = data.get('seo', {}).get('title', rel_path)
                pages.append({
                    'id': rel_path.replace('\\', '/'),
                    'title': title
                })
            except Exception as e:
                pass
    return jsonify(pages)

@app.route('/api/pages/<path:page_id>', methods=['GET'])
def get_page_data(page_id):
    # Sanitize page_id
    page_id = page_id.replace('../', '')
    data_path = os.path.join(PAGES_DIR, os.path.normpath(page_id), 'page-data.json')
    if os.path.exists(data_path):
        with open(data_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        return jsonify(data)
    return jsonify({"error": "Page not found"}), 404

@app.route('/api/pages/<path:page_id>', methods=['POST'])
def save_page_data(page_id):
    page_id = page_id.replace('../', '')
    data_path = os.path.join(PAGES_DIR, os.path.normpath(page_id), 'page-data.json')
    
    if not os.path.exists(data_path):
        return jsonify({"error": "Page not found"}), 404
        
    try:
        data = request.json
        with open(data_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/build', methods=['POST'])
def trigger_build():
    build_script = os.path.join(SCRIPTS_DIR, 'build.py')
    try:
        # Run the build script
        result = subprocess.run(['python', build_script], capture_output=True, text=True, cwd=ROOT_DIR)
        if result.returncode == 0:
            return jsonify({"success": True, "output": result.stdout})
        else:
            return jsonify({"success": False, "error": result.stderr}), 500
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

import datetime

@app.route('/api/leads', methods=['POST'])
def save_lead():
    try:
        data = request.json
        # Generate ID and timestamp
        data['id'] = str(int(datetime.datetime.now().timestamp() * 1000))
        data['timestamp'] = datetime.datetime.now().isoformat()
        
        # Read existing
        with open(LEADS_FILE, 'r', encoding='utf-8') as f:
            leads = json.load(f)
            
        leads.append(data)
        
        # Write back
        with open(LEADS_FILE, 'w', encoding='utf-8') as f:
            json.dump(leads, f, ensure_ascii=False, indent=2)
            
        return jsonify({"success": True, "message": "Lead saved successfully"})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/leads', methods=['GET'])
def get_leads():
    try:
        with open(LEADS_FILE, 'r', encoding='utf-8') as f:
            leads = json.load(f)
        # Sort by timestamp desc
        leads.sort(key=lambda x: x.get('timestamp', ''), reverse=True)
        return jsonify(leads)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting Admin CMS Portal on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
