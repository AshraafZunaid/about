# Portfolio Site Spec

## Goal

Rebuild the portfolio as a professional, futuristic single-page experience inspired by the previous public portfolio, while using Ashraaf's real resume data in local development and production.

## Requirements

- The first viewport must clearly establish Ashraaf Zunaid Mohammad, DevOps architecture, SRE, Azure platform engineering and contact intent.
- The site must not depend on placeholder content for the main portfolio experience.
- The content must emphasize measurable outcomes from the resume: 10+ years, 80 Azure subscriptions, 40+ apps, $50K savings, 45% design-effort reduction, 35% triage reduction and 40% manual-operation reduction.
- The visual language should feel modern, technical and intuitive without a generic template layout.
- The project section must describe real portfolio systems derived from resume experience.
- The top navigation must include a dedicated Resume page between Projects and Contact.
- The Resume page must display `src/data/Ashraaf_2026.pdf` inline and provide a download option.
- Routing must work when hosted on GitHub Pages.
- Local development at `http://localhost:5173` must show personal data, image, contact links and resume-derived work.

## Implementation

- Main experience lives in `src/App.tsx`.
- Resume PDF page lives in `src/pages/ResumePage.tsx`.
- Routing uses `HashRouter` so GitHub Pages can serve page navigation without custom server fallback rules.
- Presentation system lives in `src/index.css`.
- Profile image is imported from `src/data/images/Ashraaf.jpg`.
- Resume PDF is imported from `src/data/Ashraaf_2026.pdf`.
- Supporting data files are kept aligned with resume-derived content.

## Verification

- Run `npm run build`.
- Run or refresh `npm run dev` and open `http://localhost:5173`.
- Confirm hero, metrics, experience, platform toolkit, selected systems and contact sections render with Ashraaf's real data.
- Confirm `http://localhost:5173/#/resume` displays the resume PDF and exposes a working download action.
