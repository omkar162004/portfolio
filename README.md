# Omkar Mahtole — Portfolio

Personal portfolio of **Omkar Mahtole**, an AI/ML engineering student at Deogiri Institute of Engineering and Management Studies, Chhatrapati Sambhajinagar (B.Tech CSE (AI/ML), Class of 2028).

**Live site:** https://omkarmahtole.vercel.app

![Portfolio homepage](screenshots/desktop.png)

## About this site

A one-page, frontend-only portfolio built to present who I am, what I am studying, and the projects I build as I learn. It intentionally contains no placeholder projects or claims — the Projects section will fill with real work as I build, test and ship it.

## Tech stack

- **React + Vite** — component-based frontend and build tooling
- **JavaScript** — application logic
- **Tailwind CSS + custom CSS** — styling, grid layout and animations
- **Inline SVG** — geometric hero artwork, no image dependencies
- **Vercel** — hosting and continuous deployment from `main`
- **GitHub Actions** — build check on every push and pull request

No backend, database or API is used. Contact happens through direct email and social links.

## Features

- Clean minimal design — white, black and electric blue with a visible grid
- Fully responsive layout (desktop, tablet and mobile)
- Accessible markup with skip-to-content link and keyboard-friendly navigation
- Reduced-motion support
- All personal content editable from one data file

## Screenshots

- [Desktop · 1440 px](screenshots/desktop.png)
- [Tablet · 768 px](screenshots/tablet.png)
- [Mobile · 360 px](screenshots/mobile.png)

## Project structure

```text
src/
  components/   Navbar, Hero, Projects, About, Contact, Footer, Artwork
  data/
    portfolioData.js   ← edit name, links, projects, skills, resume here
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
screenshots/    desktop, tablet and mobile captures
```

## Updating content

Most content lives in `src/data/portfolioData.js`:

- Add a project by adding an entry to the `projects` list.
- Add skills to the `skills` list as they are learned — the section appears automatically.
- Set `resumeUrl` to the resume file path when a resume is ready — the Resume button appears automatically.

## Local development

Requires Node.js 22.12 or later (22.x series) and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite. Stop the server with `Ctrl+C`.

Production build check:

```bash
npm run build
npm run preview
```

## Deployment

The site is deployed on Vercel from the `main` branch of this repository. Every push to `main` triggers a new production deployment automatically.

## Contact

- GitHub: https://github.com/omkar162004
- LinkedIn: https://www.linkedin.com/in/omkarmahtole
- Email: Omkar162004@gmail.com

---

Built and maintained by Omkar Mahtole. Learning by building, in public.
