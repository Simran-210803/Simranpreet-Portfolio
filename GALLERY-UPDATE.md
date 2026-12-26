# Simranpreet Portfolio — live application gallery update

This is an update package for the existing React/Vite portfolio, not a new project. Extract and copy its `src` and `public` folders into your existing portfolio repository, merging folders. It replaces `src/App.jsx` (based on the latest locally available version, including the capitalized logo), adds `src/ProjectGallery.jsx` and `src/project-gallery.css`, and adds `public/screenshots/`. It does not replace `src/style.css`, `src/Particles.jsx`, `src/Universe.jsx`, `src/data.js`, the resume, README, or environment files. Keep your original Git repository. If you separately changed `App.jsx`, back it up and merge the gallery and cover changes rather than discarding your edits.

TrafficX AI and Meemos retain their previously approved concept artwork. HealthGuard Nexus and Invigilo AI use screenshots in their cover cards and banners. All four case studies have genuine deployed application screenshot galleries, accessible via thumbnails, next/previous controls, and an enlarged view. Sample data is labeled; no fabricated native mobile screenshot, real-time detection footage, actual exam attempt or protected Invigilo admin screen is included.

Local check:

    npm run dev
    npm run build

Commit if satisfied:

    git status
    git add src/App.jsx src/ProjectGallery.jsx src/project-gallery.css public/screenshots
    git commit -m "Add live application screenshot galleries"
    git push origin main

Existing Vercel settings remain unchanged. The portfolio is frontend-only and does not need Render or Atlas. The test users created in the three separate application databases can be deleted after this gallery update; screenshots are static assets. The test account email is `portfolio-test-20261226@example.com`. Verify individual matches before deleting any record.
