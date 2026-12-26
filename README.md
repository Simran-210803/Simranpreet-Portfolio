# Simranpreet — Cinematic Developer Portfolio

A responsive React/Vite portfolio presenting four personal and academic software prototypes. Includes four main pages and individual case studies.

## Run locally

Node.js 20.19+ (a supported LTS version is recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For production verification:

```bash
npm run build
npm run preview
```

## Configure your content

- Edit `src/data.js` to update projects, verified contributions, contact details, skills and education.
- Copy `.env.example` to `.env` and paste your **frontend** URLs into the four VITE_* variables. Rebuild after changes. All four supplied Vercel URLs are included as public defaults in src/data.js. VITE_* variables may override them.
- The supplied online resume is included unchanged at `public/resume.pdf`. The homepage, contact page and footer contain download links. Replace this file with a newer PDF when needed. The PDF contains the personal phone number; if you do not want it publicly accessible, replace it with a phone-free version before deployment. The site itself does not display the number.
- The project graphics are cinematic concept artwork, not screenshots of the deployed applications. TrafficX AI and Meemos use the approved concept images; HealthGuard Nexus and Invigilo AI use the alternate review concepts. Replace them with actual dashboard screenshots later if desired.
- The contact form opens the visitor's email client; no contact server is required and no email is sent automatically.
- Ctrl/Cmd+K opens quick navigation. Theme selection persists locally. Reduced-motion preferences are respected.

## Deploy on Vercel

Push the project folder to your own GitHub repository. Import it into Vercel, select the Vite preset, use build command `npm run build` and output folder `dist`. Add your public VITE_* demo URL variables in the project settings, then deploy. The hash-based page routes do not require redirects. No MongoDB or Render backend is necessary for this portfolio.

Do not add API keys or backend secrets to VITE_* variables; they are public.
