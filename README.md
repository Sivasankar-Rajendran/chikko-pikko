# Chikko & Pikko

A gamified learning platform for Tamil Nadu State Board students (Class 1–12), built with React + Vite.

**Live URL:** https://sivasankar-rajendran.github.io/chikko-pikko/

---

## Roles & Login

| Role | Login Method | Credentials |
|------|-------------|-------------|
| Student | EMIS number + Date of Birth | (Firebase lookup) |
| Class Teacher | Staff EMIS number + Date of Birth | (Firebase lookup) |
| HeadMaster | Password | `hm123` |
| Block / BEO | Password | `block123` |
| District / CEO | Password | `district123` |
| State / Secretary | Password | `state123` |

---

## Student Dashboard

After login, students access the following tabs:

- **Home** — Overview of Maths and English scores, weekly progress chart
- **My Learning** — Subject lessons organised by chapter; topics unlocked progressively
- **Assignments** — View and attempt teacher-assigned tasks
- **Quiz** — Auto-generated quizzes by subject, chapter, and difficulty (Easy / Medium / Hard)
- **Tests** — Formal assessments
- **Progress** — Visual progress rings and bar charts for Maths and English
- **Badges** — Earned achievement badges
- **Library** — Reading resources
- **My Garden** — Reward garden that grows with activity
- **Games** — Educational mini-games
- **Store** — Redeem points for virtual items

The app auto-signs out idle students after a warning overlay.

---

## Staff Dashboards

- **Teacher** — Manages class, monitors student progress, creates assignments
- **HeadMaster** — School-level overview of teachers and student performance
- **Block / BEO** — Block-wide school progress tracking
- **District / CEO** — District-wide progress tracking
- **State / Secretary** — State-wide insights and analytics

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS |
| Routing | React Router v6 (HashRouter for GitHub Pages) |
| Auth & DB | Firebase |
| Charts | Recharts |
| Icons | Lucide React |
| Export | ExcelJS, SheetJS (xlsx) |

---

## Local Development

```bash
git clone https://github.com/Sivasankar-Rajendran/chikko-pikko.git
cd chikko-pikko
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

---

## Deployment

Deployed automatically to GitHub Pages via GitHub Actions on every push to `main`.

Build output goes to `dist/` with base path `/chikko-pikko/`.
