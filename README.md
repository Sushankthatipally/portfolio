# Sushank Thatipelly

A cinematic portfolio built with React, Vite, Tailwind CSS, GSAP, and Lenis.

## Highlights

- Smooth single-page portfolio experience
- Animated hero, skills, projects, certifications, photography, and contact sections
- Project cards with repository links and responsive previews
- Hackathon certificates linked to Google Drive
- Resume link in the Connect section

## Routes

- `/` - Portfolio

## Quick Start

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Content

- Projects: `src/data/projects.jsx`
- Photos: `src/data/photos.js`
- Resume PDF: `public/resume/resume.pdf`
- Project images: `public/projects/`
- Photography images: `public/photography/`

## Project Structure

```text
src/
  components/scroll-sections/  Portfolio page sections
  data/                        Projects and photos data
  hooks/                       Page title and magnetic hover hooks
  pages/                       ScrollPage route
  styles/                      Portfolio CSS
  utils/                       GSAP and text split helpers
```
