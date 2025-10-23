# Frontend Stage 1 — Dark React App

**Project:** Frontend Stage 1 — Multi-page React app (dark theme)  
**Author:** joe_renegade03

## Overview
This repository contains a two-page React app implementing the Stage 1 frontend task:
- Page 1 — Contact form (full realtime validation, accessibility, EmailJS-ready)
- Page 2 — About page (story, goals, confidence areas, reflections, future dreams)
- Dark theme only, responsive and keyboard accessible
- `data-testid` attributes present for testing

## Files included
- `package.json`, `vite.config.js`, `index.html`
- `src/` (React source files)
- `README.md`, `src/styles.css`

## Quick start
1. Install dependencies:
```bash
npm install
```
2. Run development server:
```bash
npm run dev
```
3. Open http://localhost:5173

## EmailJS integration (ready-to-copy)
The contact form uses **emailjs-com**. Replace these placeholders in `src/pages/Contact.jsx`:
- `service_xxxxxx` -> your EmailJS **SERVICE_ID**
- `template_xxxxxx` -> your EmailJS **TEMPLATE_ID**
- `user_xxxxxx` -> your EmailJS **USER_ID** (optional for some setups)

Example (already in code):
```js
await emailjs.send('service_xxxxxx', 'template_xxxxxx', templateParams, 'user_xxxxxx')
```

## Deploying to Vercel
1. Push repo to GitHub.
2. On Vercel dashboard, import project from GitHub.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables in Vercel (optional):
   - `EMAILJS_SERVICE_ID` = service_xxxxxx
   - `EMAILJS_TEMPLATE_ID` = template_xxxxxx
   - `EMAILJS_USER_ID` = user_xxxxxx

## Deploying to Netlify
1. Push repo to GitHub.
2. On Netlify, create a new site from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Set environment variables as above in Netlify UI.

## Suggested git commands
```bash
git init
git add .
git commit -m "feat: frontend-stage1 dark theme"
git branch -M main
git remote add origin https://github.com/<your-username>/frontend-stage1-dark.git
git push -u origin main
```

## Notes
- All interactive elements include `data-testid` attributes as requested.
- The code is intentionally dependency-light and ready to deploy.
- Replace the EmailJS placeholders with your real values before deploying.

## License
MIT
