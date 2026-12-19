# Vanguard Performance Coaching

A modern, high-converting, fully motion-animated **Personal Trainer & Strength Coaching** web application built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Motion** (Framer Motion).

Designed with a dark athletic aesthetic (`#0f172a` charcoal canvas paired with `#22c55e` neon-lime accents), crisp typographic hierarchy (`Barlow Condensed`, `DM Sans`, and `JetBrains Mono`), and smooth GPU-composited scroll and micro-interaction animations.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)

---

## Author

Built and engineered by **Eng Mohamed Alhady**.

- **Website:** [https://mohamedalhady.com](https://mohamedalhady.com)

---

## Key Features

- **Scroll Progress Bar (`ScrollProgressBar`)**: Thin animated neon-green progress bar fixed at the top of the viewport tracking scroll position with spring-damped `scaleX`.
- **Sticky Glassmorphism Navbar (`Navbar`)**: Clean single-row navigation bar (`Home`, `Programs`, `About`, `Transformation`, `Contact`), responsive mobile drawer, and primary `Book Session` CTA.
- **Motion-Animated Hero (`HeroSection`)**: Scroll-linked parallax background photography, ambient lighting sweep, kinetic masked line-by-line headline reveal, animated accent divider, spring CTA physics, and bottom scroll prompt.
- **Animated Trust Stats Bar (`StatsBar`)**: Scroll-triggered numeric counters (`1,450+` Clients Coached, `96.4%` Goal Completion Rate, `12 Yrs` Experience) rendered in tabular monospace numerals.
- **Interactive Training Programs Grid (`ProgramsGrid`)**: Four structured programs featuring spring-damped **3D hover tilt cards**, a `Month-to-Month` vs. `12-Week Commit` pricing toggle, and direct booking selection.
- **Coach Profile & Methodology (`AboutCoach`)**: Editorial two-column breakdown of coaching principles and credentials.
- **Client Transformations Carousel (`TransformationsSection`)**: Smooth `AnimatePresence` switcher with quantified before/after metrics, 5-star ratings, and client selector rail.
- **Interactive Tabata & Interval Timer (`TabataTimerSection`)**:
  - Built-in presets (*Classic Tabata 20/10*, *HIIT Conditioning 40/20*, *EMOM Power 45/15*, *Sprint Repeats 30/30*) plus custom steppers for work, rest, rounds, and prep countdown.
  - Synthesized **Web Audio API** sound cues (3-2-1 countdown ticks, work start, rest transition, and completion chime) with mute/unmute toggle and audio test button.
  - Animated SVG circular progress ring, skip/reset controls, and an optional **Pinned Mini-Timer** that stays docked while browsing the page.
- **BMI & Calorie Baseline Calculator (`BmiAssessmentSection`)**: Dual-unit (`Imperial` / `Metric`) calculator estimating BMI category, daily calorie/protein targets, and recommended program—with one-click sync into the validated consultation form or booking modal.
- **Session Booking Modal & Footer (`BookingModal`, `Footer`)**: Program-aware consultation scheduler with time-slot picker, form validation, social links, and newsletter subscription.
- **Accessibility & Motion Discipline**: Wraps the app in `<MotionConfig reducedMotion="user">`, uses semantic landmarks and ARIA labels, and provides `ImageWithFallback` so media slots never render broken frames.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Bundler | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | Motion (`motion/react`) |
| Icons | Lucide React |
| Audio | Web Audio API (zero external audio files required) |
| Typography | Google Fonts (`Barlow Condensed`, `DM Sans`, `JetBrains Mono`) |

---

## Project Structure

```text
.
├── index.html                        # HTML entry point, SEO/OG metadata, font loading
├── package.json                      # Dependencies, metadata, and scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite config (including src/assets build copy plugin)
├── .env.example                      # Optional environment variables template
├── .gitignore                        # Git ignore rules
├── LICENSE                           # MIT License
├── README.md                         # Project documentation
└── src/
    ├── main.tsx                      # React root mount
    ├── index.css                     # Tailwind CSS v4 entry, font tokens, slider styles
    ├── App.tsx                       # Root layout and booking modal state
    ├── data/
    │   └── coachingData.ts           # Typed programs, trust stats, transformations, media paths
    ├── assets/
    │   └── images/                   # Local optimized photography bundled into dist/ on build
    └── components/
        ├── ScrollProgressBar.tsx     # Fixed top scroll progress indicator
        ├── Navbar.tsx                # Sticky glassmorphism header & mobile drawer
        ├── HeroSection.tsx           # Scroll-parallax kinetic hero section
        ├── StatsBar.tsx              # Animated viewport-triggered trust counters
        ├── ProgramsGrid.tsx          # 3D-tilt cards & billing cycle toggle
        ├── AboutCoach.tsx            # Coach bio & methodology pillars
        ├── TransformationsSection.tsx# Before/after carousel & selector rail
        ├── TabataTimerSection.tsx    # Interactive interval timer with audio cues & mini-timer
        ├── BmiAssessmentSection.tsx  # BMI/calorie calculator & validated inquiry form
        ├── BookingModal.tsx          # Consultation slot booking modal
        ├── Footer.tsx                # Navigation, social links, & newsletter signup
        └── ImageWithFallback.tsx     # Resilient image component with graceful fallback
```

---

## Getting Started

### Prerequisites

- **Node.js** `18+` (LTS recommended)
- **npm** (or `bun` / `pnpm`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/vanguard-performance-coaching.git
cd vanguard-performance-coaching

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

> **Note:** No API keys or environment variables are required to run this application. `.env.example` is provided strictly as a reference template if you add backend integrations later.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port `3000` |
| `npm run build` | Creates a production build in `dist/` (copies `src/assets/` automatically) |
| `npm run preview` | Serves the production build locally for verification |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes build artifacts (`dist/`) |

---

## Customization

- **Programs, Stats & Client Stories:** Update `src/data/coachingData.ts`.
- **Colors & Typography:** Update theme variables in `src/index.css` and Google Fonts links in `index.html`.
- **Workout Timer Presets:** Edit `TIMER_PRESETS` inside `src/components/TabataTimerSection.tsx`.
- **Images:** Replace images inside `src/assets/images/` and update paths in `src/data/coachingData.ts`.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

<p align="center">
  Built with care by <strong>Eng Mohamed Alhady</strong> · <a href="https://mohamedalhady.com">mohamedalhady.com</a>
</p>
