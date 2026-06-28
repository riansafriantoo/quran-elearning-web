# Maheer, Al-Quran E-Learning — Web

React + Vite landing page for the e-learning platform.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173` and expects the API at `http://localhost:8080/api/v1` (configurable via `VITE_API_BASE_URL` in `.env`).

Make sure the backend (`quran-elearning-api`) is running first — see its README.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`, ready to serve via Nginx, Vercel, Netlify, or any static host/CDN.

## Project structure

- `src/api` — axios client + endpoint wrappers
- `src/hooks` — data-fetching hooks (`useCourses`, `useTestimonials`)
- `src/components/layout` — Navbar, Footer
- `src/components/sections` — Hero, Features, CourseList, Testimonials, NewsletterForm, ContactForm
- `src/components/common` — Button, Spinner
- `src/context` — ToastContext for global notifications
- `src/styles` — global CSS (plain CSS variables, no framework lock-in)
