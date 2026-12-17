# Sai Yashwanth — Mechanical Engineering Portfolio

Personal engineering portfolio for **Sai Yashwanth**, B.Tech Mechanical Engineering student at Mohan Babu University, Tirupati (from Nellore, Andhra Pradesh, India).

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Framer Motion
- jsPDF (dynamic import for single-page A4 resume PDF generation)

## Features
- **Cinematic Intro Preloader** with Skip Intro support
- **Sticky Responsive Navbar** with desktop links, mobile drawer, and Resume trigger
- **3D Tilt Hero Showcase** with portrait frame, engineering gear backdrop, `Explore My Work`, `Download Resume`, and `Preview CV`
- **About Me Bento Grid** covering summary, Nellore home location, Mohan Babu University, interests, and career goals
- **Core Focus Domains** (GSAP ScrollTrigger stacked cards) & **Career Objective** Mission Briefing
- **Filterable Skills Matrix** (`All`, `Technical`, `Software`, `Co-Curricular`) with SVG icons and qualitative domain indicators
- **Horizontal Scrolling Projects Row** with Prev/Next navigation and full **Project Detail Modal** with visual gallery switcher
- **Vertical Education Timeline**, **Certifications & Internships**, and **Achievements** slots
- **Direct Contact Cards** (Gmail Compose, Mail App, Phone, LinkedIn, GitHub with Copy buttons) + validated Contact Form with optional `VITE_CONTACT_ENDPOINT`

## Setup & Scripts
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Optional Contact Endpoint
Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a Formspree or Web3Forms endpoint if you want direct server-side submissions. Without it, submitting the form opens a pre-filled Gmail Compose window with quick copy/mail fallbacks.
