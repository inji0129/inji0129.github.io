# 지인 · Backend Engineer

GitHub Pages publishes the main branch from the repository root. Keep personal notes, internal issue IDs and private links out of the site.

## General résumé

- Korean uses index.html, _layouts/general.html and _data/general.json. Keep titles in the SMAXH highlights wrapped in double asterisks. The layout separates each title from the description at those markers.
- Keep the static Korean mirror in portfolio/resume-ko.html and the English page in en/index.html in sync. The English copy is also stored in _data/general_en.json.
- assets/general14.css and assets/work.css control the résumé, case index and interactive examples. The FDE pages have independent styles and content.
- Keep the Korean and English PDF pairs in pdf/. The legacy résumé links under assets/ point to copies of the matching résumé PDFs.

## Portfolio

- The public lists are portfolio/work.html and portfolio/work-en.html. Preserve the original portfolio/index.html for existing deep links.
- Each case has a matching English page. Simulations run locally with sample data and never call production APIs. MCP and session examples share portfolio/scenarios.js.
- Keep the eight online cases in sync with the downloadable portfolios. Review diagrams, the direct links to each case and the reduced motion styles when updating them.

## Local preview

Run bundle install and bundle exec jekyll serve from this directory.
