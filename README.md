# SkillKwiz — Skill Assessment Platform

Frontend web application built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Pages & Features

- **Home (`/`)**
  - Floating rounded `#335f92` header featuring the transparent **SkillKwiz** brand icon, `Aardvark Cafe` wordmark, and `GardensC` tagline (*"How much do you know?"*) with active route indicators.
  - Full-brightness animated video hero section with floating global assessment graphic, clear CTAs, and aligned trust highlights.
  - **4-slide auto-rotating banner carousel** (advances every 4 seconds) covering *Skill Library*, *Candidate Verification*, *Secure Centers*, and *Hiring Simplified* with uncropped visuals and clean alignment.
  - **Authenticate Skills, Simplify Hiring** interactive Framer Motion showcase with all four assessment visuals clearly visible and toggleable highlights.
  - **Why Choose SkillKwiz?** responsive 3-card section (*Skill Library*, *Secure Testing*, *Flexible Pricing*) with smooth tilt/lift hover animations and zero text overlap.
  - **Testimonials** auto-rotating client quote carousel.
  - **Sign In / Sign Up** card featuring a light-themed illustration and full client-side input validation.

- **About Us (`/about`)**
  - Compact layout with reduced spacing around *Who We Are?* and CEO profile sections.
  - Distinct copy and hover styling for *Our Vision*, *Our Mission*, and *Our Purpose*.
  - Native HTML5 video player displaying an actual frame from `about_video.mp4` (`preload="metadata"`) with a clean play overlay.

- **Services Portal (`/services`)**
  - Role-based interactive frontend flow (**Employee / Candidate** & **Employer / Recruiter**) with strict client-side validation across login, registration, OTP, resume upload (`.pdf`/`.doc`/`.docx`, max `5 MB`), date/time, and assessment request fields.
  - **Employee flow:** Login/Sign Up → Registration → *Schedule Assessment* with distinct employer selections, dynamic skill authorization info, a **clickable mini-calendar date picker** (disables past dates), and a viewport-centered **Thank You** confirmation modal.
  - **Employer flow:** Login/Sign Up → Registration → Tabbed workspace with *Profile*, *Assessment Request* (interactive skill chips + submit confirmation modal), and *Candidate List* (live search/filters + **View Report** downloadable sample PDF reports).

- **Blog (`/blog`)**
  - Featured, secondary, and knowledge articles with zero header overlap.
  - Clicking any blue topic link generates and downloads a sample PDF guide client-side.

## Tech Stack

- **Framework:** Next.js `15.2.4` (App Router)
- **UI & Animation:** React `19`, Tailwind CSS `3.4`, Framer Motion, Lucide Icons, Radix UI / shadcn/ui
- **Language:** TypeScript `5`
- **Downloads:** Zero-dependency client-side PDF generator (`lib/download-dummy-file.ts`)
- **Validation:** Shared form validation helpers (`lib/validation.ts`)

## Getting Started

> Note: This repository includes `.npmrc` with `legacy-peer-deps=true` for clean installation with React 19 peer dependencies.

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Vercel)

This project is pre-configured for **Vercel** deployment:
- Uses `package-lock.json` (`npm`) with `.npmrc` (`legacy-peer-deps=true`).
- `images: { unoptimized: true }` in `next.config.mjs` ensures consistent media rendering across static/edge deployments.
- No environment variables or database setup are required for the frontend application.

## Note on Demo Scope

All authentication, registration, OTP verification, assessment scheduling, and PDF report/article downloads run purely on the client side using sample data—no backend server or database is required or connected.
