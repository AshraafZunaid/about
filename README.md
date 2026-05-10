# Ashraaf Zunaid Mohammad Portfolio

This repository contains the source code for Ashraaf Zunaid Mohammad's professional portfolio. The site is built with **React**, **TypeScript**, **Vite** and **Tailwind CSS** and is designed for local development, static hosting and GitHub Pages deployment.

## Features

- Futuristic single-page portfolio with smooth scrolling navigation.
- Resume-derived hero, impact metrics, experience map, platform toolkit, selected systems, credentials and contact sections.
- Local development shows Ashraaf's real personal data, profile image and contact links.
- Projects reflect real DevOps architecture, Azure governance, CI/CD modernization, MCP enablement and observability work.
- Blog posts are rendered via React Router.  Add your Markdown content in `src/data/blogPosts.ts`.
- Contact actions use `mailto:`, LinkedIn and GitHub links with no backend required.
- Includes a basic `Status` page at `/status` that returns `OK`.
- Configured for deployment to GitHub Pages using GitHub Actions.
- Dockerfile and docker‑compose file for local testing with a static server.
- The implementation spec is captured in `docs/site-spec.md`.

## Getting started

1. **Clone the repository**

   ```bash
   git clone https://github.com/AshraafZunaid/devops-portfolio.git
   cd devops-portfolio
   ```

2. **Install dependencies**

   Ensure you have Node.js installed (version 18+).  Then run:

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open <http://localhost:5173> in your browser to view the site.  The development server supports hot reloading.

4. **Build for production**

   ```bash
   npm run build
   npm run preview
   ```

   The compiled site will be output to the `dist` folder and served locally at <http://localhost:4173>.

5. **Local container testing**

   You can build and run the project in a Docker container using docker-compose:

   ```bash
   docker compose up --build
   ```

   The site will be available at <http://localhost:8080>.

6. **Deploy to GitHub Pages**

   - Make sure you have pushed the code to your GitHub repository and enabled GitHub Pages in *Settings → Pages* with **GitHub Actions** as the source.
   - Adjust the `base` option in `vite.config.ts` to `'/REPO_NAME/'` if your site will be served from `https://<USERNAME>.github.io/<REPO_NAME>/`【773349094114599†L243-L253】.
   - Commit and push your changes.  The workflow in `.github/workflows/deploy.yml` will automatically build and deploy the site to GitHub Pages.

## Editing your content

All personal content is stored in the `src/data` folder:

- **personalData.ts** – your name, title, tagline, biography, photo path and contact links.
- **skills.ts** – list your DevOps skills grouped by category.
- **projects.ts** – define your projects, tags and optional case study text.
- **timeline.ts** – add career or education milestones.
- **certifications.ts** – list your professional certifications.
- **blogPosts.ts** – define metadata for blog posts; create a Markdown file for each post if desired.
- **resume.md** – place your resume in Markdown format here.  The About section will link to a PDF version if you also place `resume.pdf` in the `public` folder.

Feel free to customise the components in `src/components` to suit your style.  Tailwind CSS classes make it easy to adjust spacing, colours and layout.

## Notes

- This project is intended to be a static site; no backend server is included.
- There is no integration with Azure DevOps for task tracking.  Keep tasks and user stories in repository Markdown files if you want lightweight planning next to the code.
- Automated tests are not provided; you should manually verify that the site meets your requirements.

---

Enjoy building your DevOps portfolio!
