# cablooo.github.io/cablo

Personal website of **Yousef Bafayad**, full-stack developer, data analyst and MIS student in Jeddah, Saudi Arabia.

**Live:** https://cablooo.github.io/cablo/

[![Home page](public/og-image.jpg)](https://cablooo.github.io/cablo/)

## Built with

React 18 (Create React App), styled-components, Framer Motion and Font Awesome. Hosted on GitHub Pages.

## Run it

```bash
npm install
npm start        # http://localhost:3000/cablo
npm run build    # production build in build/
```

## Where things are

| To change | Edit |
| --- | --- |
| Projects, their order and links | `src/data.js` (the "Live projects" number updates by itself) |
| Intro, stats and social links | `src/Components/About.js` |
| Experience, education and certificates | `src/Components/Experience.js` |
| Skills | `src/Components/Languages.js` |
| Colors and fonts | `src/GlobalStyles.js` |
| CV | `public/CV_Yousef_Bafayad.pdf` |
| Link preview, SEO and the no-JavaScript text | `public/index.html` |

## Deploy

```bash
npm run deploy
```

This builds the site and pushes it to the `gh-pages` branch. It only clears the old `static/` files there, because the branch also holds pages that are not in this source (`pm-quiz/`, `ec-quiz/`, `fin-quiz/`, `bc-quiz/`). A plain `gh-pages -d build` would delete them.
