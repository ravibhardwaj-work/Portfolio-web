# Portfolio change summary

## Finance and analytics redesign

The original single-page developer portfolio is now a local React website with five primary page types and a separate demos page. Start with [the homepage](http://localhost:5173/) or run `npm run dev` from the project folder. Nothing was published.

### 1. Where to edit your information

| Content file | What to change |
| --- | --- |
| [src/content/profile.js](src/content/profile.js) | Replaces the old `src/profile.js`. Edit the name, role, introduction, about paragraph, email, professional links and resume PDF in `profile`. The same file contains disciplines, experience, education, skill groups and certificates. |
| [src/content/projects.js](src/content/projects.js) | Holds four illustrative articles. Three appear on the homepage. Each entry provides a slug, title, category, summary, image, order, visibility flags and an ordered list of sections. |

**Before sharing publicly**, review the draft biography, replace the examples, and provide genuine contact details and documents. No real professional history, qualifications or research results were supplied. The previous example email was removed. Blank email, social, verification and PDF fields produce no dead links.

- **Projects** — Copy an entry and choose a unique lowercase slug, such as `annual-report`. Set `published` to show it, `featured` for the home preview and `sample` to false only for genuine work. Smaller order numbers come first. Use a local path like `/assets/images/report.jpg` or a named photo. The slug doubles as the unique ID. Publication flags control display only. Never store confidential data in client files.
- **Case studies** — Reorder the section objects freely. Plain sections use `title` and `text`. Other types include `note`, `table`, `chart`, `code`, `related`, `images` and `links`. Images take a list of src and alt pairs. Links take name, url and an optional download flag. Charts accept nonnegative values.
- **Resume** — Copy an experience or education record with a new ID. Fill in title, organization, location, start, end, description, details and skills. Empty arrays hide optional groups. Put a PDF in `public/documents/` and set `resumePdf` to its path starting with `/documents/`. Each professional link needs a name and url.
- **Certificates** — Copy a record with a unique ID. Add issuer, dates, skills, credential ID, verification URL and file. For PDF cards, supply an optional thumbnail image. The enlarged view uses the browser’s document viewer. Featured credentials reuse the same record.

### 2. Page and component map

| Route or responsibility | Implementation |
| --- | --- |
| Site entry | [index.html](index.html) adds the tab icon, title and top anchor. [main.jsx](src/main.jsx) loads the two local fonts, styles and React root. |
| Routing | [App.jsx](src/App.jsx) wraps pages in browser history, updates titles, handles fragment scrolling and provides missing-page fallbacks. |
| Shared layout | [Layout.jsx](src/components/Layout.jsx) contains Navigation, Footer, Contact, Action, Label and Photo. Both menus read one destination list. |
| [Home](http://localhost:5173/) | [Home.jsx](src/pages/Home.jsx) combines the city cover, About statement, selected projects, interactive disciplines, overview tiles and featured certificate preview. |
| [Projects](http://localhost:5173/projects) | [Projects.jsx](src/pages/Projects.jsx) supplies the directory, reusable gallery and cards. Filters appear with at least four published items across multiple categories. |
| [Example detail](http://localhost:5173/projects/margin-model) | [Project.jsx](src/pages/Project.jsx) matches the URL slug, dispatches content blocks and folds notes into accessible disclosures. [Research.jsx](src/components/Research.jsx) renders charts, financial tables and copyable code. |
| [Resume](http://localhost:5173/resume) | [Resume.jsx](src/pages/Resume.jsx) shares timeline entries between work and education, lists skills and references published credentials. |
| [Certificates](http://localhost:5173/certificates) | [Certificates.jsx](src/pages/Certificates.jsx) handles full and featured galleries, document metadata, previews and native dialogs. |
| [React demos](http://localhost:5173/demos) | The footer still links to the original [Timer](src/components/Timer.jsx) and [Palette](src/components/Palette.jsx). Their logic was retained and formatting standardized. |

### 3. Styling and assets

[main.css](src/styles/main.css) now imports focused stylesheets. Comments explain the purpose of each group. The [design system](docs/design-system.md) retains the visual brief and distinguishes future patterns from current features.

| Stylesheet | Scope |
| --- | --- |
| [tokens.css](src/styles/tokens.css) | Color, typography, spacing, corners, shadows, grain and motion variables |
| [global.css](src/styles/global.css) | Page widths, headings, photos, buttons, focus rings, responsive grids and reduced motion |
| [navigation.css](src/styles/navigation.css) | Fixed capsule, mobile dropdown, contact area and footer wordmark |
| [home.css](src/styles/home.css) | Image crop, translucent panel, biography, dark discipline list and overview tiles |
| [projects.css](src/styles/projects.css) | Staggered gallery, articles, disclosure rows, charts, tables and code |
| [credentials.css](src/styles/credentials.css) | Resume timelines, document frames and modal sizing |
| [demos.css](src/styles/demos.css) | Isolated timer and swatch layouts |

The supplied [city original](assets/originals/city.png) and generated [editorial contact sheet](assets/originals/editorial.png) are stored outside the public directory. The site serves compressed [city](public/assets/images/city.jpg) and [editorial](public/assets/images/editorial.jpg) JPEGs. CSS selects the four editorial photographs. The photography website screenshot was only a visual reference. The original [mountain graphic](assets/originals/mountains.png) is archived. A [grain tile](public/assets/textures/grain.svg) and [tab icon](public/assets/images/mark.svg) are local SVG files.

### 4. Dependencies and verification

[package.json](package.json) and [package-lock.json](package-lock.json) add React Router and Cormorant Garamond, remove Space Grotesk and retain Manrope, React, Lucide and Vite. The npm scripts are unchanged. Prettier and Playwright Core ran from a temporary folder outside the project. No test dependency or automated suite was added to the repository.


- The production build passed. Vite reported nonblocking client-directive warnings from React Router and Lucide.
- Local Chrome checks covered 320, 390, 768 and 1440px widths, including page overflow and navigation height. A narrow-screen label wrap was corrected and retested.
- Checked the mobile menu, project filters, article links, expandable assumptions, SQL clipboard feedback, discipline selection, contact scrolling, certificate opening and Escape dismissal, timer reset and palette switching.
- Temporary browser-only records confirmed automatic rendering of an extra project, its detail page, featured previews, a certificate and both timeline entry types. They were never written to the content files.
- Real PDF downloads, third-party verification links and actual email delivery remain untested because no live details or files were supplied. Browser testing was limited to Chrome.

---
## Initial React build

The workspace started empty. Node.js and npm were already available. The installation added project-local dependencies without modifying the system installation or publishing a site.

### Where the page starts

| File | What it does |
| --- | --- |
| [index.html](index.html) | Sets the page title and mobile viewport. Provides the empty `root` element and loads the entry script. |
| [src/main.jsx](src/main.jsx) | Imports local fonts and CSS, then mounts the React app inside `root`. |
| [src/App.jsx](src/App.jsx) | Originally assembled the header, introduction, selected work, biography and footer. The Work and About links used section IDs. |
| [Profile data, now moved](src/content/profile.js) | Originally held the display name, role, introduction, biography and sample address. Both email links used the same value. |

### Interactive examples

- [Timer.jsx](src/components/Timer.jsx) — `Timer` tracks seconds remaining in a 25-minute session. `toggle` starts or pauses it. `reset` restores the full time. The effect compares the finish time to the current clock and clears its interval on cleanup.
- [Palette.jsx](src/components/Palette.jsx) — `palettes` contains three rows of five hexadecimal colors. `nextPalette` advances one row and returns to the first after the last. Each color is rendered as a swatch with selectable text.

### Original visual design

[main.css](src/styles/main.css) originally defined the cream, navy and orange palette, navigation, two-column introduction, project panels and mobile rules below 760px. The original hero used a generated [mountain illustration](assets/originals/mountains.png). Handwritten JSX, JavaScript, HTML and CSS include explanations before logical blocks.

### Project setup

- [package.json](package.json) defines the npm commands and packages. The initial build used React and React DOM for rendering, Vite for development and builds, Lucide for icons, and Fontsource for Manrope and Space Grotesk.
- [package-lock.json](package-lock.json) records resolved package versions. npm maintains this file automatically.
- [.gitignore](.gitignore) excludes installed packages in `node_modules/` and generated build files in `dist/`. Edit the source files instead of these folders.

### Local commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Reinstall the locked packages on a fresh checkout. |
| `npm run dev` | Start local development and open the URL printed by Vite in your browser. |
| `npm run build` | Generate a production build in `dist/`. |
| `npm run preview` | Serve the most recent build locally. |

The initial build passed with two Lucide bundler warnings about client directives. The local server returned the HTML and React module. The initial layout was not visually tested. The original profile and sample email were placeholders.
