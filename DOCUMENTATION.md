# InteractUp© — Complete Project Documentation

🌐 **Live:** [https://interact-up-seven.vercel.app](https://interact-up-seven.vercel.app)  
📦 **GitHub:** [https://github.com/dreameterftw/InteractUp](https://github.com/dreameterftw/InteractUp)

---

## 📌 Table of Contents

1. [What is InteractUp?](#what-is-interactup)
2. [Why It Exists](#why-it-exists)
3. [Who It's For](#who-its-for)
4. [Core Features](#core-features)
5. [How Each Feature Works](#how-each-feature-works)
6. [Tech Stack](#tech-stack)
7. [Project Structure](#project-structure)
8. [Running the Project](#running-the-project)
9. [Key Design Decisions](#key-design-decisions)
10. [Data & Persistence](#data--persistence)
11. [Deployment](#deployment)

---

## What is InteractUp?

InteractUp is a **free, community-driven platform** that bridges the gap between classroom education and real-world professional skills. It operates across **45+ Indian campuses** and brings together:

- Students who want to develop public speaking, communication, and leadership skills
- Colleges and universities looking to improve placement readiness
- Companies needing pan-India field execution and audit teams
- Founders and builders who want to stress-test ideas and build in public

It is not a course platform. It is not a coaching app. It is a **kinetic ecosystem** — a living community where people learn by doing: speaking on stage, executing real corporate audits, pitching to mock press, and building in teams.

---

## Why It Exists

Most Indian students graduate with strong academic knowledge but struggle with:

- **Stage fear** — inability to speak confidently in interviews, presentations, or public forums
- **Execution gaps** — no real-world project experience beyond theory
- **Network poverty** — limited access to mentors, founders, and industry leaders
- **Employability** — placement cells focus on resumes, not on boardroom-ready skills

InteractUp addresses all four. It provides **zero-cost speaking rooms**, **paid corporate field projects**, and **immersive university programs** — all in one platform.

---

## Who It's For

### 🎓 Students & Youth
Build stage presence, eliminate filler words, earn IU Credits, and get real corporate audit experience with stipends. Everything is 100% free to join.

### 🏫 Colleges & Universities
Launch official campus chapters or bring your cohort to the New Delhi University Immersion Program — a 2 to 7 day hands-on leadership and communication lab designed for IQAC and placement readiness.

### 🏢 Companies & Brands
Deploy vetted student execution squads for Mystery Audits, Fixed Asset Verification, Stock Audits, and Gen-Z market research across 45+ Indian cities with 72-hour turnaround.

### 🚀 Founders & Builders
Stress-test your pitch in Mock Press arenas, find co-founders through Blueprint Syndicate, and validate ideas through Mind Nutrients AI and Valuation Labs.

---

## Core Features

### 1. 🎤 30-Second Speaker Booth
The centrepiece of the platform. Any visitor can step onto the virtual stage, draw an impromptu prompt, and speak for 30 seconds — using their real microphone or the built-in AI simulation.

**What it measures:**
- **WPM (Words Per Minute)** — ideal range is 125–155 WPM for a professional pace
- **Filler Word Count** — detects "um", "uh", "like", "basically", "actually" etc.
- **Topic Relevance** — checks how many topic keywords appear in the speech
- **Fluency Score** — a composite 0–100 index combining pace, relevance, and filler penalty

**Why it's useful:** Most speaking platforms only offer passive content (videos, articles). The Speaker Booth creates an **active, measurable feedback loop** in under a minute — turning a website visitor into an engaged speaker before they've even signed up.

---

### 2. 🏆 Streak Arena Leaderboard
Every completed speaker session awards the user **+120 IU Credits** and **+1 day streak**, placing them dynamically at the top of the leaderboard.

**Why it's useful:** Gamification creates return visits. A student who completes a session and sees their name on the leaderboard has a reason to come back tomorrow. The streak system builds a daily speaking habit — the core behavioural outcome InteractUp is designed to create.

---

### 3. 📧 Lead Capture with Web3Forms
The Join Circle and Partner modals collect name, email, role, interest area, and organisation. Submissions are:
- Sent via email using **Web3Forms API** (free, no backend required)
- Saved to **localStorage** as a local backup

**Why it's useful:** No backend server means zero infrastructure cost and zero maintenance. Every lead goes directly to the team's inbox while also being stored client-side so no submission is ever lost.

---

### 4. 🎬 Ethereal Archives (Video Embeds)
The showcase archive displays real embedded YouTube videos in a responsive 16:9 modal player. Each archive item has a type tag, duration, view count, and summary.

**Why it's useful:** Social proof is critical for community platforms. Real video content — mock press sessions, speaking finals, fireside chats — demonstrates that InteractUp events actually happen and are worth attending.

---

### 5. 🌐 Four-Persona Hero
The hero section dynamically switches between four audience types: Students, Colleges, Companies, and Founders. Each persona has its own headline, subheadline, metrics, and call-to-action buttons.

**Why it's useful:** A single landing page serves four completely different user types without redirecting them. The persona switcher lets each visitor self-identify and immediately see content relevant to them — reducing bounce rate and increasing conversion.

---

### 6. 🗂 Twelve Ecosystem Circles
InteractUp runs 12 specialised programs across four categories — Soft Skills, Hard Skills, Execution, and Global. These are displayed in a filterable bento grid with detail modals.

**Why it's useful:** Most edtech platforms offer one or two programs. The bento grid communicates the breadth of InteractUp's ecosystem at a glance while the filter system lets users find exactly what they need.

---

### 7. 🔧 Live Project Configurator
Companies can configure a custom audit brief — selecting audit type (Mystery, Fixed Asset, Stock, Market Research), city count, and outlet count — with dynamic pricing and turnaround estimates.

**Why it's useful:** B2B buyers need to feel in control of scope and cost before committing. The interactive configurator replaces a static "contact us" form with a self-service estimation tool, reducing friction in the sales process.

---

### 8. 🏫 University Immersion Calculator
Colleges can calculate the cost of bringing InteractUp's immersion program to their campus — selecting cohort size (20–200 students), duration (2–7 days), and program tier (Standard at ₹3,000/day or Premium at ₹4,200/day).

**Why it's useful:** University procurement decisions require clear, upfront cost visibility. The calculator makes the buying decision faster and more transparent.

---

## How Each Feature Works

### Speaker Booth — Technical Flow

```
User clicks "Start Live Mic"
  → Requests microphone permission
  → If granted: starts Web Speech API (SpeechRecognition)
  → If denied: auto-switches to AI simulation
  → 30-second countdown begins
  → Real-time transcript updates as user speaks
  → On completion: calculates WPM, fillers, relevance, fluency score
  → Saves session to localStorage ("interactup_speech_history")
  → Updates streak and IU Credits in localStorage ("interactup_user_streak")
  → Adds user to top of leaderboard
  → Enables Copy Score and WhatsApp Share buttons
```

### Form Submission — Technical Flow

```
User fills form → clicks "Confirm & Unlock Access"
  → Button shows "Submitting..." (isSubmitting = true)
  → POST request to https://api.web3forms.com/submit
  → On success:
      → Save lead to localStorage ("interactup_leads")
      → Show success confirmation screen
  → On failure:
      → Show error message
      → Button re-enables for retry
```

### Video Modal — Technical Flow

```
User clicks archive card
  → setActiveVideo(item)
  → Modal opens
  → If item.youtubeEmbedUrl exists:
      → Renders <iframe> with YouTube embed URL
      → allow="autoplay; fullscreen" for full playback
  → If no URL:
      → Renders animated waveform preview (fallback)
```

---

## Tech Stack

| Technology | Version | Why |
|------------|---------|-----|
| **Vite** | 8.4.2 | Fastest build tool for React, instant HMR |
| **React** | 18.3.1 | Component model, hooks for state management |
| **Tailwind CSS** | v4 | Utility-first, no custom CSS files needed |
| **Lucide React** | Latest | Lightweight, consistent icon set |
| **Web3Forms** | API | Free email submissions, no backend |
| **Vercel** | Hobby | Zero-config deployment, free HTTPS + CDN |
| **Web Speech API** | Browser | Native microphone transcription, no cost |
| **localStorage** | Browser | Client-side persistence, no database needed |

---

## Project Structure

```
interactup-app/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── App.jsx            ← Entire application (all components + logic)
│   ├── index.css          ← @import "tailwindcss" (single line)
│   └── main.jsx           ← React root render
│
├── index.html             ← SEO meta tags + Google Fonts
├── vite.config.js         ← Vite + Tailwind CSS v4 plugin
├── package.json           ← Dependencies
│
├── README.md              ← Project overview
├── DOCUMENTATION.md       ← This file
├── QUICK_START.md         ← 3-minute launch guide
├── SETUP_COMPLETE.md      ← Detailed setup notes
└── WEB3FORMS_SETUP.md     ← Email configuration guide
```

### Key Data Structures in App.jsx

| Constant | Purpose |
|----------|---------|
| `PERSONAS` | 4 audience types with headlines, metrics, CTAs |
| `ECOSYSTEMS` | 12 program circles with details |
| `IMPROMPTU_TOPICS` | 5 speaking prompts with keyword arrays |
| `SIMULATED_SPEECH_SCRIPTS` | 3 AI simulation scripts |
| `AUDIT_TRACKS` | 4 corporate audit types |
| `IMMERSION_STAGES` | 4 pedagogy stages |
| `LEADERBOARD_DATA` | Base leaderboard entries |
| `SHOWCASE_ARCHIVE` | 3 video archive items with YouTube URLs |

---

## Running the Project

### Prerequisites
- Node.js 18 or higher
- npm

### Local Development
```bash
git clone https://github.com/dreameterftw/InteractUp.git
cd InteractUp
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Production Build
```bash
npm run build
```
Output goes to `dist/` folder.

### Deploy to Vercel
```bash
npx vercel --prod
```
Or connect GitHub repo at [vercel.com/new](https://vercel.com/new) for automatic deployments on every push.

---

## Key Design Decisions

### Why no backend?
The entire platform runs client-side. Web3Forms handles email delivery, localStorage handles persistence, and Vercel serves the static files. This means:
- Zero server costs
- Zero maintenance
- Instant global CDN delivery
- No database to manage

### Why Tailwind CSS v4?
Tailwind v4 uses a Vite plugin instead of a PostCSS config, making setup one line in `vite.config.js`. It also supports modern CSS features natively, reducing bundle size.

### Why one App.jsx file?
For a hackathon/submission project, keeping everything in one file makes it easier to review, share, and understand. The component structure is still clean — each section is a named function.

### Why localStorage over a database?
For a demo/submission platform, localStorage is sufficient and free. It demonstrates persistence without requiring a backend. If the platform scales, migrating to Supabase or Firebase would be straightforward.

### Why Web Speech API with simulation fallback?
Browser speech recognition only works in Chrome/Edge and requires HTTPS. The simulation fallback ensures the Speaker Booth feature is always demonstrable regardless of browser, device, or mic availability — critical for a live demo.

---

## Data & Persistence

All user data is stored in the browser's localStorage. No data leaves the user's device except form submissions sent to the team's email via Web3Forms.

### Viewing Stored Data
1. Open browser DevTools (`F12`)
2. Go to **Application** → **Local Storage** → site URL

### Data Schema

**`interactup_leads`** — Array of form submissions
```json
[
  {
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "role": "Students & Youth",
    "interest": "Core Speaking Community (Free)",
    "organization": "Delhi University",
    "timestamp": "2024-12-11T10:30:00.000Z"
  }
]
```

**`interactup_speech_history`** — Array of speaking sessions
```json
[
  {
    "topic": "Will AI replace mid-level managers...",
    "fluencyScore": 87,
    "wpm": 142,
    "fillerCount": 2,
    "wordCount": 71,
    "timestamp": "2024-12-11T10:35:00.000Z"
  }
]
```

**`interactup_user_streak`** — Current user progress
```json
{
  "streak": 3,
  "credits": 360
}
```

---

## Deployment

### Live URL
**[https://interact-up-seven.vercel.app](https://interact-up-seven.vercel.app)**

### Infrastructure
- **Hosting:** Vercel Hobby (free)
- **CDN:** Vercel Edge Network (global)
- **HTTPS:** Auto-provisioned by Vercel
- **CI/CD:** Auto-deploys on every push to `main` branch

### Build Stats
```
dist/index.html         0.93 kB  │ gzip:  0.51 kB
dist/assets/index.css  47.20 kB  │ gzip:  7.74 kB
dist/assets/index.js  299.49 kB  │ gzip: 90.42 kB

Build time: 271ms
Errors: 0
```

### Environment
No environment variables required. The Web3Forms access key is embedded in `src/App.jsx` (safe to expose — it only allows sending to the pre-configured recipient email).

---

*Built with React, Tailwind CSS v4, and Vite. Deployed on Vercel. Forms powered by Web3Forms. All free.*
