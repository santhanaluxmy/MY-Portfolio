# SanthanaLuxmy Yoenthiraraja · Portfolio

The existing React/Vite portfolio with its original white-and-blue styling, system font stack, section layouts, and portrait treatment. The personal logo is removed. The Projects section uses a centred, photographic album with five real website screenshots and Framer Motion interactions. No backend or environment variables are required.

## Develop

Use Node.js 20.19+ (22.12+ recommended). Run these commands from the directory containing `package.json`: `portfolio/` in the original workspace, or the repository root after cloning from GitHub.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, including `/MY-Portfolio/`.

## Build and deploy

```sh
npm run build
npm run preview
```

The production Vite base path is `/MY-Portfolio/`. Local development and preview URLs therefore include that path, for example `http://localhost:5173/MY-Portfolio/`. Navigation uses native section anchors, so no router rewrites are required.

Publish the production build to the configured `origin` repository:

```sh
npm run deploy
```

`predeploy` runs the build first, and `gh-pages -d dist` publishes only `dist/` to the `gh-pages` branch, preserving branch history. Source code remains on `main`.

Repository: [santhanaluxmy/MY-Portfolio](https://github.com/santhanaluxmy/MY-Portfolio)

Website: [santhanaluxmy.github.io/MY-Portfolio](https://santhanaluxmy.github.io/MY-Portfolio/)

In repository **Settings → Pages**, select **Deploy from a branch**, **gh-pages**, and **/ (root)**, then save. Future deployments use the same command.

## Content and assets

- `src/data.js`: supplied project descriptions, live URLs, complete technology lists, and the résumé data retained from the content update.
- `src/App.jsx`: the original hero, About, Experience, Skills, Contact, footer, and navigation layout, restored from the source captured before the redesign. The logo's space is retained to preserve navbar alignment. The existing corrected social URLs and résumé file are preserved.
- `src/components/ProjectDeck.jsx`: centred project album and accessible native project dialogs. Click the front card or swipe horizontally to move through the stack. Previous/next buttons, the project counter, and a project index provide additional navigation. There is no automatic rotation. Website and source links work independently of card rotation. Detail buttons open the complete technology list. Escape closes the dialog and restores focus.
- `src/components/projects.css`: styles scoped to the Projects section and its detail dialog, using the portfolio's original colours and font stack.
- `style.css`: the original responsive styles, font stack, colours, spacing, and hover effects. No Tailwind reset or replacement fonts are loaded.
- `public/projects/`: WebP screenshots captured from all five supplied live sites. These are actual public landing pages, captured December 4, 2026. They are stored locally rather than embedded as third-party iframes. Update them when the projects change. A missing image falls back to the project's real title and subtitle.
- `public/portrait.png`: the existing portrait, retained without changing the file.
- `public/resume.pdf`: the existing updated two-page résumé, retained. The navbar download uses this file.
- `public/fonts/`: unused font assets retained from the previous revision; the restored design does not load them.

Only MaxBud has a project repository URL in the supplied brief; other projects show their live demo without inventing repository links. Project links open a new tab. The original email button opens the visitor's email application; no contact backend is required.

The previous personal logo and its favicon references have been removed.

## Browser checks

Install Google Chrome, then run:

```sh
npm test
```

The test runner starts or reuses Vite on port 5174 under `/MY-Portfolio/`. Tests cover all five projects and wraparound, real screenshot loading, separate website links, touch swipes in both directions, manual-only rotation, popup contents and keyboard focus, the restored colour/font/portrait styles, mobile navigation, résumé responses, horizontal overflow, and reduced motion at desktop, tablet, 390px, and 320px widths. Failure traces and screenshots are written to the ignored `test-results/` directory. Set `CHROME_PATH` to use another Chromium executable. Set `PORTFOLIO_TEST_URL` to test an already running preview or the live website without starting a local server.

To regenerate the PDF after content changes:

```sh
npm run resume
```

This uses the retained résumé data plus the work experience, certification, and volunteering text in `scripts/generate-resume.mjs`. The résumé generator is independent of the restored page layout.

```sh
npm run format
```

Formats the source, styles, scripts, tests, and documentation with Prettier.
