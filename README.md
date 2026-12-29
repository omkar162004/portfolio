# Omkar Mahtole

One-page portfolio for an AI/ML engineering student at Deogiri Institute of Engineering and Management Studies. The site is a static React application with an inline SVG illustration and direct links for contact.

**Live site** — Add the published URL here after deployment.

## Screenshots

[Desktop · 1440 px](screenshots/desktop.png) · [Tablet · 768 px](screenshots/tablet.png) · [Mobile · 360 px](screenshots/mobile.png)

These full-page screenshots show the initial version. Replace them after major design or content changes. They are separate from the production bundle.

## Local development

Use Node.js 22.12 or later in the 22.x series and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Stop the server with Ctrl+C. To check the optimized site, run

```sh
npm run build
npm run preview
```

The production files are in `dist/`. GitHub Actions installs the locked dependencies and builds on pushes and pull requests.

## Editing the portfolio

Open [src/data/portfolioData.js](src/data/portfolioData.js). Vite refreshes the page when you save.

- **Profile and contact** — Edit `profile`, `socials` and `content`. The email links use `profile.email`. Keep the search and social preview text in [index.html](index.html) in sync if the name, degree or location changes.
- **Résumé** — Put your PDF at `public/resume.pdf` and change the line to `export const resumeUrl = '/resume.pdf'`. Clear the string to hide the link.
- **Skills** — Add quoted names inside the `skills` array. Separate entries with commas. An empty list hides the section.
- **Projects** — Inside the `projects` array, remove the surrounding `/*` and `*/` from the first object and fill in its fields. Duplicate the object for each additional project. The first entry automatically replaces the coming-soon card.

Use a short `problem` description, a list of technologies in `tech`, your `role` and the verified `result`. For `screenshot`, supply a WebP URL, descriptive alt text and the image’s actual width and height in pixels. A local image at `public/work.webp` uses the path `/work.webp`. Omit unavailable links or leave them empty.

The expandable case study reuses `problem` and `result`. Add the data source, method and lessons in `caseStudy.data`, `caseStudy.approach` and `caseStudy.learned`. Omit the whole `caseStudy` field to hide the disclosure.

## Implementation

- React and JavaScript compose the page in [src/App.jsx](src/App.jsx) and [src/components/](src/components/).
- Tailwind CSS and [src/index.css](src/index.css) handle layout, typography, keyboard focus and reduced motion.
- Inter is bundled locally through Fontsource. Icons use Lucide React.
- Vite builds static files. The site needs no environment variables or backend.

## Publish later with Vercel

1. When ready, place the source in your own Git repository and import it into Vercel.
2. Choose the Vite preset and the repository root. Use `npm run build` and the `dist` output directory.
3. Review the resulting preview on desktop and mobile. Check section navigation, both profiles and the email link.
4. Publish when approved, then add the final URL above and set the Open Graph URL in `index.html`.
