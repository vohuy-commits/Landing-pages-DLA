const fs = require('fs');
const path = require('path');
const { renderHero } = require('../landing-pages/_shared/sections/hero.js');
const { renderNewSections } = require('../landing-pages/_shared/sections/new-sections.js');

const ROOT_DIR = path.resolve(__dirname, '..');
const PAGES_DIR = path.join(ROOT_DIR, 'landing-pages');
const TEMPLATE_PATH = path.join(PAGES_DIR, '_template', 'index.html');

async function build() {
    console.log('Building landing pages...');
    
    // Check if layout template exists
    if (!fs.existsSync(TEMPLATE_PATH)) {
        console.error('Template not found:', TEMPLATE_PATH);
        return;
    }

    const templateRaw = fs.readFileSync(TEMPLATE_PATH, 'utf8');

    // Get all directories under landing-pages
    const traverse = (dir) => {
        const files = fs.readdirSync(dir);
        for (const file of files) {
            const absolutePath = path.join(dir, file);
            if (fs.statSync(absolutePath).isDirectory() && !file.startsWith('_')) {
                traverse(absolutePath);
                
                // Check for page-data.json
                const dataPath = path.join(absolutePath, 'page-data.json');
                if (fs.existsSync(dataPath)) {
                    console.log(`- Compiling ${path.relative(ROOT_DIR, absolutePath).replace(/\\/g, '/')}/index.html`);
                    try {
                        const rawData = fs.readFileSync(dataPath, 'utf8');
                        const pageData = JSON.parse(rawData);
                        
                        // Replace placeholders
                        let html = templateRaw;
                        
                        html = html.replace('{{META_TITLE}}', pageData.seo.title || '');
                        html = html.replace('{{META_DESCRIPTION}}', pageData.seo.description || '');
                        
                        html = html.replace('{{HERO_SECTION}}', renderHero(pageData.hero));
                        html = html.replace('{{NEW_SECTIONS}}', renderNewSections(pageData.newSections));
                        
                        // Write to index.html
                        const outPath = path.join(absolutePath, 'index.html');
                        fs.writeFileSync(outPath, html, 'utf8');
                    } catch (e) {
                        console.error('Error generating page for', absolutePath, e);
                    }
                }
            }
        }
    };

    traverse(PAGES_DIR);
    console.log('Build complete!');
}

build();
