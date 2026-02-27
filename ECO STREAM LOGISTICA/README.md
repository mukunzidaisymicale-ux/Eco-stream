# Eco-Stream Logistics — Student Deliverable

This project is a small multi-page static website created to meet the "Eco-Stream Logistics" brief: a clean, green, responsive site for a local electric courier service.

Quick start

1. Open `index.html` in your browser (no server required).
2. Review pages: `index.html`, `about.html`, `services.html`, `contact.html`.

What I built

- Responsive HTML5 pages with semantic elements.
- Accessible features: ARIA attributes, keyboard-focusable controls, alt text, table semantics.
- Creative, green brand palette and modern layout.
- Contact form with mock submission for UAT.

Files

- `index.html` — Home with hero image and CTA
- `about.html` — Mission and values
- `services.html` — Rates table and notes
- `contact.html` — Quote form (mock)
- `css/styles.css` — Styling and responsive rules
- `js/main.js` — Nav and form scripts
- `ASSET_LOG.md` — Asset catalogue and sources
- `wireframes.md` — Wireframe notes and sitemap

Testing

- Open pages and resize the window to test responsiveness.
- Tab through the site to check keyboard navigation.
- Use an accessibility checker (axe, Lighthouse) to verify WCAG points.

Running Lighthouse and axe locally

1) Install Node.js (if not already installed): https://nodejs.org/
2) From the project root, run (PowerShell):

```powershell
npx -y lighthouse "http://localhost:8080" --output html --output-path=./lighthouse-report.html --chrome-flags="--headless"
```

Start a simple static server first (from project folder):

```powershell
python -m http.server 8080
```

3) Run axe CLI to get programmatic accessibility checks:

```powershell
npx -y @axe-core/cli "http://localhost:8080/index.html"
```

Review the generated `lighthouse-report.html` and axe output for color-contrast and other WCAG issues. Adjust colors or markup as needed.

Next steps (optional)

- Hook `contact.html` to a real serverless function or email service.
- Replace placeholder images with optimized assets and add image srcsets for performance.
- Deploy to GitHub Pages, Netlify, or Vercel.
