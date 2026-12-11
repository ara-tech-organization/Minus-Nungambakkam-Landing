// GitHub Pages has no SPA fallback. Write one HTML file per section so clean URLs
// like /form and /about load directly (Pages serves /form from form.html, no redirect),
// plus 404.html as a catch-all.
import { copyFileSync } from 'node:fs'

const sections = ['about', 'transformation', 'services', 'testimonials', 'review', 'faqs', 'form', 'contact']

for (const id of sections) copyFileSync('dist/index.html', `dist/${id}.html`)
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`postbuild: wrote ${sections.length} section pages + 404.html`)
