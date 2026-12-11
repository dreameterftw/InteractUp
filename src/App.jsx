import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mic,
  ArrowUpRight,
  Globe,
  Building2,
  GraduationCap,
  Rocket,
  Users,
  Play,
  Square,
  RotateCcw,
  CheckCircle2,
  Award,
  MapPin,
  Briefcase,
  Layers,
  Flame,
  X,
  Volume2,
  ShieldCheck,
  Compass,
  Share2,
  Theater,
  HeartHandshake,
  Cpu,
  ChevronDown,
  Sparkles
} from 'lucide-react';

/**
 * INTERACTUP — ULTRA-CLEAN EDITORIAL ECOSYSTEM
 * Design Inspiration: COSMOS Minimalist Orbital Canvas x Bold Periwinkle & Obsidian Geometry
 * Palette:
 *   - Primary Canvas: Pure Deep Obsidian (#08080A) & Clean Alabaster (#FAFAFB)
 *   - Elevated Surface: #111115 / #FFFFFF
 *   - Signature Accent: Soft Periwinkle-Lavender (#A89BFF) & Crisp Bone White (#F4F4F0)
 */

// --- DATA ARCHITECTURE ---

const PERSONAS = [
  {
    id: 'students',
    pillLabel: 'students',
    label: 'Students & Youth',
    headline: 'Speak without fear. Execute in the real world.',
    subheadline:
      'A 100% free public speaking, debate, and corporate execution community across 45+ Indian campuses. Build stage presence, LinkedIn authority, and live audit credentials.',
    primaryCta: 'Enter 30s Speaker Booth',
    primaryTarget: 'speaker-booth',
    secondaryCta: 'Join Circle Free',
    metrics: [
      { label: 'Active Speakers', value: '6,000+' },
      { label: 'Core Membership', value: '₹0 Free' },
      { label: 'Weekly Arenas', value: '18+ Batches' },
    ],
    highlights: [
      'Weekly Fluency & Impromptu Speaking Batches',
      'Paid Pan-India Mystery & Stock Audit Projects',
      'LinkedIn Branding & Mock Press Simulations',
    ],
  },
  {
    id: 'colleges',
    pillLabel: 'colleges',
    label: 'Colleges & Universities',
    headline: 'Turn passive classrooms into boardroom leaders.',
    subheadline:
      'Launch official InteractUp Campus Chapters or bring your cohort to our 2–7 Day New Delhi University Immersion Program—engineered for IQAC & placement readiness.',
    primaryCta: 'Estimate Cohort Immersion',
    primaryTarget: 'immersion',
    secondaryCta: 'Partner Your Campus',
    metrics: [
      { label: 'Partner Campuses', value: '45+' },
      { label: 'Immersion Starting', value: '₹3,000/day' },
      { label: 'Pedagogy Stages', value: '4-Stage Lab' },
    ],
    highlights: [
      '4-Stage Applied Simulation & 360° Observation',
      'Faculty Diagnostic Dossier & Placement Index',
      'Custom New Delhi Corporate & Policy Cohorts',
    ],
  },
  {
    id: 'companies',
    pillLabel: 'companies',
    label: 'Companies & Brands',
    headline: 'On-ground execution across 45+ cities at startup speed.',
    subheadline:
      'Deploy vetted, trained student execution squads for Mystery Audits, Fixed Asset Verification, Stock Audits, and Youth Market Research with real-time reporting.',
    primaryCta: 'Configure Live Audit',
    primaryTarget: 'live-projects',
    secondaryCta: 'Request Execution Deck',
    metrics: [
      { label: 'Execution Cities', value: '45+ Hubs' },
      { label: 'Vetted Field Talent', value: '2,400+' },
      { label: 'Audit Turnaround', value: '72 Hours' },
    ],
    highlights: [
      'Geo-Tagged Mystery Shopping & Retail Audits',
      'Pan-India Fixed Asset & Stock Verification',
      'Campus Case Leagues & Gen-Z Research',
    ],
  },
  {
    id: 'founders',
    pillLabel: 'founders',
    label: 'Founders & Builders',
    headline: 'Sharpen your pitch. Validate fast with operators.',
    subheadline:
      'From Mind Nutrients AI & Valuation Labs to Blueprint Syndicate and Mock Press Pitch Arenas—stress-test ideas with sharp builders, mentors, and early adopters.',
    primaryCta: 'Explore Founder Labs',
    primaryTarget: 'ecosystems',
    secondaryCta: 'Apply to Syndicate',
    metrics: [
      { label: 'Ventures Incubated', value: '85+' },
      { label: 'Demo Showcases', value: '120+' },
      { label: 'Mentor Network', value: '140+ CXOs' },
    ],
    highlights: [
      'Blueprint Syndicate: Zero-to-One Sprints',
      'Mind Nutrients: Applied AI & Valuation Labs',
      'Investor & Mock Press Pitch Stress-Tests',
    ],
  },
];

// Orbital cards inspired by COSMOS floating archive ring
const ORBITAL_CARDS = [
  { angle: -155, radius: 340, title: 'Mock Press Clash', meta: 'New Delhi • 120+ Live', tone: 'from-[#A89BFF]/25 to-[#18181F]' },
  { angle: -120, radius: 315, title: 'Mystery Audit Squad', meta: '45+ Cities • Retail', tone: 'from-white/15 to-[#15151B]' },
  { angle: -72, radius: 330, title: 'JAM 2.0 Arena', meta: '60s Zero Hesitation', tone: 'from-[#A89BFF]/20 to-[#14141A]' },
  { angle: -28, radius: 345, title: 'ND Immersion Lab', meta: '4-Stage Pedagogy', tone: 'from-white/12 to-[#16161D]' },
  { angle: 18, radius: 335, title: 'Mind Nutrients AI', meta: 'Valuations & GTM', tone: 'from-[#A89BFF]/25 to-[#15151C]' },
  { angle: 64, radius: 315, title: 'InspireTalk CXO', meta: 'Unfiltered Firesides', tone: 'from-white/12 to-[#14141A]' },
  { angle: 115, radius: 325, title: 'Blueprint Syndicate', meta: '2-Week Startup Sprints', tone: 'from-[#A89BFF]/20 to-[#17171F]' },
  { angle: 158, radius: 340, title: 'Fluency Circle', meta: '6,000+ Members Free', tone: 'from-white/14 to-[#14141A]' },
];

const IMPROMPTU_TOPICS = [
  {
    category: 'STARTUP & AI',
    prompt: 'Will AI replace mid-level managers before it replaces entry-level creators?',
    keywords: ['ai', 'managers', 'creators', 'human', 'leverage', 'judgment', 'automation', 'value'],
  },
  {
    category: 'GEN-Z & CULTURE',
    prompt: 'Is hustle culture dead, or has it simply rebranded as "personal branding"?',
    keywords: ['hustle', 'brand', 'work', 'linkedin', 'authenticity', 'burnout', 'growth', 'career'],
  },
  {
    category: 'POLICY & INDIA',
    prompt: 'What is the single biggest advantage Tier-2 Indian cities hold over metros right now?',
    keywords: ['tier', 'cities', 'cost', 'talent', 'internet', 'consumer', 'india', 'opportunity'],
  },
  {
    category: 'ABSTRACT STAGE',
    prompt: 'Sell a completely transparent umbrella to someone living in a desert.',
    keywords: ['sun', 'protection', 'uv', 'visibility', 'design', 'shelter', 'heat', 'imagine'],
  },
  {
    category: 'LEADERSHIP',
    prompt: 'Why do the smartest people in the room often lose the argument to the clearest communicator?',
    keywords: ['clarity', 'communication', 'trust', 'story', 'persuasion', 'ideas', 'listen', 'impact'],
  },
];

const SIMULATED_SPEECH_SCRIPTS = [
  "Clarity always beats complexity in high-stakes rooms. When we look at how modern teams operate, intelligence without structured articulation stays trapped inside a notebook. Great communicators translate dense insight into immediate conviction, creating momentum where others only create noise.",
  "Tier-two Indian cities hold a massive asymmetric advantage right now: lower burn rates paired with hungry, digitally native talent. While metros battle saturation and fatigue, emerging hubs are building profitable, grounded businesses with direct proximity to Bharat's real consumer.",
  "Personal branding isn't the death of hustle culture—it is hustle culture with public proof of work. Instead of working silently behind closed doors, young builders now document their thinking, attract serendipity, and turn every conversation into compounding career leverage."
];

const ECOSYSTEMS = [
  {
    id: 'core-community',
    title: 'Core Student Community',
    tag: 'SOFT SKILLS & STAGE',
    category: 'soft-skills',
    span: 'md:col-span-2',
    badge: '100% FREE FOREVER',
    icon: Users,
    summary: 'Daily speaking rooms, peer debates, and zero-judgment stage practice for 6,000+ learners.',
    details:
      'Our foundational sanctuary where first-time speakers overcome stage fear through structured 60-second drills, peer feedback loops, and weekly thematic discussions.',
    format: 'Live Online + Campus Chapters • 4x Weekly',
    outcome: 'Eliminate stage anxiety within 21 days',
  },
  {
    id: 'fluency-batches',
    title: 'Fluency & Weekend Sessions',
    tag: 'SOFT SKILLS & STAGE',
    category: 'soft-skills',
    span: 'md:col-span-1',
    badge: 'COHORT BASED',
    icon: Mic,
    summary: 'Structured articulation, vocabulary precision, and spontaneous rebuttal training.',
    details:
      'Intensive weekend cohorts focused on vocal modulation, eliminating filler words, structuring impromptu answers (PREP framework), and executive presence.',
    format: 'Sat–Sun • 90-Min Practical Drills',
    outcome: 'Measurable WPM & Clarity Gains',
  },
  {
    id: 'live-projects',
    title: 'Pan-India Live Projects',
    tag: 'EXECUTION & STARTUPS',
    category: 'execution',
    span: 'md:col-span-1',
    badge: 'STIPEND + CERT',
    icon: ShieldCheck,
    summary: 'Mystery Audits, Fixed Asset Verification, and Stock Audits across 45+ cities.',
    details:
      'Real commercial mandates from retail chains, banks, and D2C brands. Students execute field audits, submit structured compliance reports, and earn verified stipends.',
    format: 'Field + Hybrid • 45+ Indian Cities',
    outcome: 'Corporate Audit Experience + Payouts',
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients (AI & Valuations)',
    tag: 'HARD SKILLS & CAREERS',
    category: 'hard-skills',
    span: 'md:col-span-2',
    badge: 'PRACTITIONER LABS',
    icon: Cpu,
    summary: 'Applied AI workflows, startup valuation modeling, financial literacy, and product teardown labs.',
    details:
      'Taught by operators, VCs, and analysts—not textbook lecturers. Build live DCF models, automate research with AI agents, and dissect real P&Ls.',
    format: 'Bi-Weekly Masterlabs + Capstone',
    outcome: 'Portfolio-Grade Models & AI Workflows',
  },
  {
    id: 'inspire-talk',
    title: 'InspireTalk',
    tag: 'HARD SKILLS & CAREERS',
    category: 'hard-skills',
    span: 'md:col-span-1',
    badge: '120+ SHOWCASES',
    icon: Sparkles,
    summary: 'Unfiltered fireside dialogues with founders, CHROs, policy thinkers, and creators.',
    details:
      'No scripted PR answers. Students cross-examine industry leaders in live AMA formats on hiring realities, failures, and asymmetric career bets.',
    format: 'Live Interactive Firesides',
    outcome: 'Direct Access to Decision Makers',
  },
  {
    id: 'theatre-group',
    title: 'Theatre & Improv Group',
    tag: 'SOFT SKILLS & STAGE',
    category: 'soft-skills',
    span: 'md:col-span-1',
    badge: 'EXPERIENTIAL',
    icon: Theater,
    summary: 'Body language, emotional range, storytelling, and split-second improv instincts.',
    details:
      'Borrowed from conservatory actor training: learn spatial command, voice projection, and non-verbal authority that transforms boardroom presentations.',
    format: 'Weekend Studio & Campus Jams',
    outcome: 'Commanding Stage Presence',
  },
  {
    id: 'linkedin-branding',
    title: 'LinkedIn Personal Branding',
    tag: 'HARD SKILLS & CAREERS',
    category: 'hard-skills',
    span: 'md:col-span-1',
    badge: 'GROWTH ENGINE',
    icon: Share2,
    summary: 'Turn your voice and projects into inbound internships, clients, and network equity.',
    details:
      'Profile architecture, high-signal writing frameworks, hook engineering, and outbound networking systems built specifically for students and early-career builders.',
    format: '14-Day Writing & Positioning Sprint',
    outcome: 'Inbound Recruiter & Founder DMs',
  },
  {
    id: 'blueprint-syndicate',
    title: 'Blueprint Syndicate',
    tag: 'EXECUTION & STARTUPS',
    category: 'execution',
    span: 'md:col-span-1',
    badge: 'OPERATORS ONLY',
    icon: Layers,
    summary: 'Cross-functional student pods solving real GTM, growth, and ops bottlenecks.',
    details:
      'Curated teams of 4–5 builders paired with fast-growing startups to ship landing pages, campus acquisition playbooks, and market research in 2-week sprints.',
    format: '2-Week Execution Sprints',
    outcome: 'Shipped Case Studies + LORs',
  },
  {
    id: 'startup-group',
    title: 'Start-Up Group',
    tag: 'EXECUTION & STARTUPS',
    category: 'execution',
    span: 'md:col-span-2',
    badge: 'FOUNDER CIRCLE',
    icon: Rocket,
    summary: 'Co-founder matching, teardown clinics, and Mock Press pitch stress-tests.',
    details:
      'A high-trust foundry for student and first-time founders. Pitch your deck to a panel simulating tough journalists, VCs, and skeptical customers.',
    format: 'Weekly Pitch Arenas + Demo Days',
    outcome: 'Investor-Ready Narrative & Co-Founders',
  },
  {
    id: 'connect-circle',
    title: 'Connect Circle',
    tag: 'WELLNESS & GLOBAL',
    category: 'global',
    span: 'md:col-span-1',
    badge: 'CURATED 1:1',
    icon: Compass,
    summary: 'Algorithmic & curated 1-on-1 peer matching across disciplines and cities.',
    details:
      'Every fortnight, get matched with an ambitious peer outside your college bubble for a structured 30-minute deep conversation.',
    format: 'Bi-Weekly 1:1 Coffee Roulette',
    outcome: 'Pan-India High-Agency Network',
  },
  {
    id: 'interactup-social',
    title: 'InteractUp Social',
    tag: 'WELLNESS & GLOBAL',
    category: 'global',
    span: 'md:col-span-1',
    badge: 'CIVIC IMPACT',
    icon: HeartHandshake,
    summary: 'Youth-led communication workshops for underserved schools and social initiatives.',
    details:
      'Members pay it forward by mentoring school students in foundational spoken English, confidence, and career awareness.',
    format: 'Monthly Community Drives',
    outcome: 'Social Leadership & Empathy',
  },
  {
    id: 'interactup-international',
    title: 'InteractUp International',
    tag: 'WELLNESS & GLOBAL',
    category: 'global',
    span: 'md:col-span-1',
    badge: 'CROSS-BORDER',
    icon: Globe,
    summary: 'Global parliamentary debates, cross-cultural policy rooms, and international delegates.',
    details:
      'Collaborate and debate with student leaders across Asia, Europe, and the Middle East on climate, AI governance, and global trade.',
    format: 'Monthly Global Summits',
    outcome: 'Cross-Cultural Diplomacy Skills',
  },
];

const AUDIT_TRACKS = [
  {
    id: 'mystery',
    name: 'Mystery Audits',
    code: '01',
    turnaround: '48–72 Hrs',
    coverage: '45+ Cities • 1,200+ Outlets',
    description:
      'Undercover customer journey evaluations measuring staff hospitality, pitch accuracy, hygiene, billing compliance, and brand SOP adherence across retail, QSR, BFSI, and auto dealerships.',
    deliverables: ['Geo-tagged Timestamped Evidence', 'Scored SOP Compliance Matrix', 'Audio/Video Verbatim Logs', 'City-wise Executive Heatmap'],
  },
  {
    id: 'fixed-asset',
    name: 'Fixed Asset Audits',
    code: '02',
    turnaround: '5–7 Days',
    coverage: 'Pan-India Warehouses & Offices',
    description:
      'Physical tagging, barcode/RFID reconciliation, condition grading, and register matching for enterprise IT hardware, retail fixtures, and distributed branch infrastructure.',
    deliverables: ['100% Serial & Tag Reconciliation', 'Asset Condition Photo Ledger', 'Ghost/Missing Asset Variance Report', 'ERP-Ready CSV Export'],
  },
  {
    id: 'stock-audit',
    name: 'Stock & Inventory Audits',
    code: '03',
    turnaround: '72 Hrs',
    coverage: 'Dark Stores, Distributors & Retail',
    description:
      'Rapid SKU-level physical stock counts, expiry/damage checks, and shrinkage detection executed simultaneously across multi-city dark stores and franchise locations.',
    deliverables: ['SKU Variance & Shrinkage Sheet', 'Near-Expiry Batch Flagging', 'Simultaneous Multi-City Cut-Off', 'Signed Store Manager Sign-Off'],
  },
  {
    id: 'market-research',
    name: 'Youth Market Research',
    code: '04',
    turnaround: '4–6 Days',
    coverage: '45+ Campuses & Tier 1–3 Hubs',
    description:
      'High-signal qualitative & quantitative consumer studies, product sampling, and campus case leagues reaching India’s hardest-to-survey Gen-Z demographic.',
    deliverables: ['2,000+ Verified Respondent Sample', 'Focus Group Video Syntheses', 'Campus Ambassador Activation', 'Actionable GTM Playbook'],
  },
];

const IMMERSION_STAGES = [
  {
    step: '01',
    title: 'Applied Simulation',
    desc: 'Students are dropped into high-pressure boardroom crises, diplomatic negotiations, and live market challenges—no passive slides.',
  },
  {
    step: '02',
    title: 'Facilitated Debrief',
    desc: 'Practitioners dissect decision logic, communication blind spots, and group dynamics immediately after every simulation.',
  },
  {
    step: '03',
    title: '360° Observation',
    desc: 'Structured peer + mentor behavioral scorecards tracking clarity, leadership initiative, listening, and composure.',
  },
  {
    step: '04',
    title: 'Faculty Insights',
    desc: 'Comprehensive cohort diagnostic dossier handed to university leadership & placement cells with actionable student growth maps.',
  },
];

const MIND_GAMES = [
  {
    name: 'The Sealed Brief',
    tag: 'CRISIS STRATEGY',
    desc: 'Teams receive classified corporate crisis dossiers with 20 minutes to formulate a turnaround strategy before facing a live Mock Press interrogation.',
  },
  {
    name: 'Blind Commander',
    tag: 'PRECISION COMMUNICATION',
    desc: 'One leader holds the blueprint without seeing the floor; blindfolded teammates must execute complex spatial assembly purely via verbal precision.',
  },
  {
    name: 'The Great Negotiation',
    tag: 'GAME THEORY & DIPLOMACY',
    desc: 'Multi-party resource trading simulation with hidden incentives, asymmetric information, and shifting alliances under a ticking clock.',
  },
];

const LEADERBOARD_DATA = [
  { rank: '01', name: 'Aarav Mehta', campus: 'SRCC, Delhi Univ', streak: 64, credits: '4,820 IU', badge: 'Grand Orator' },
  { rank: '02', name: 'Diya Nair', campus: 'NMIMS, Mumbai', streak: 51, credits: '4,190 IU', badge: 'Audit Lead' },
  { rank: '03', name: 'Rohan Kulkarni', campus: 'COEP, Pune', streak: 47, credits: '3,940 IU', badge: 'Mock Press MVP' },
  { rank: '04', name: 'Sneha Krishnan', campus: 'Christ Univ, Bengaluru', streak: 39, credits: '3,410 IU', badge: 'JAM Champion' },
  { rank: '05', name: 'Kabir Malhotra', campus: 'DTU, New Delhi', streak: 33, credits: '2,980 IU', badge: 'Syndicate Builder' },
];

const SHOWCASE_ARCHIVE = [
  {
    id: 'mock-press',
    type: 'SIMULATION ARCHIVE',
    title: 'Mock Press: Crisis at FinScale',
    duration: '18:42',
    views: '14.2K plays',
    tag: 'HIGH-STAKES Q&A',
    summary: 'Watch 4 student founders defend a simulated data breach before 12 ruthless student journalists.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/eIho2S0ZahI',
  },
  {
    id: 'jam-clash',
    type: 'ARENA FINALS',
    title: 'JAM 2.0 National Speaking Clash',
    duration: '12:15',
    views: '22.8K plays',
    tag: '60-SEC ZERO HESITATION',
    summary: 'Zero repetition, zero hesitation, zero deviation—rapid-fire wit across 8 top campus finalists.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/Unzc731iCUY',
  },
  {
    id: 'inspire-chro',
    type: 'INSPIRETALK LIVE',
    title: 'Why 90% of Resumes Fail in 6 Seconds',
    duration: '34:10',
    views: '31.5K plays',
    tag: 'HIRING & BRANDING',
    summary: 'Unfiltered teardown of real student LinkedIn profiles and cold pitches by a Fortune 500 Talent VP.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/RIrG6xgLWsQ',
  },
];

// --- COSMOS-INSPIRED ORBITAL STAGE HERO ---

function OrbitalHero({
  darkMode,
  activePersona,
  onSelectPersona,
  onPrimaryAction,
  onSecondaryAction,
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setPointer({ x: 0, y: 0 });

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[86vh] flex flex-col items-center justify-center pt-16 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Ultra-Subtle Periwinkle Atmospheric Glow behind Centerpiece */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full blur-[140px] transition-opacity duration-500 ${
          darkMode
            ? 'bg-gradient-to-tr from-[#A89BFF]/14 via-[#7C6FF6]/8 to-transparent'
            : 'bg-gradient-to-tr from-[#A89BFF]/25 via-[#C4B5FD]/15 to-transparent'
        }`}
      />

      {/* COSMOS-Inspired Floating Orbital Archive Ring (Desktop & Tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            transform: `translate3d(${pointer.x * -16}px, ${pointer.y * -16}px, 0)`,
          }}
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
        >
          {ORBITAL_CARDS.map((card, idx) => {
            const rad = (card.angle * Math.PI) / 180;
            const x = Math.cos(rad) * (card.radius * 1.25);
            const y = Math.sin(rad) * (card.radius * 0.85);
            const tilt = (idx % 2 === 0 ? 1 : -1) * (4 + (idx % 3) * 3);

            return (
              <div
                key={card.title}
                style={{
                  transform: `translate(${x}px, ${y}px) rotate(${tilt}deg)`,
                }}
                className={`absolute w-40 p-3 rounded-2xl border backdrop-blur-md transition-all duration-500 ${
                  darkMode
                    ? `bg-gradient-to-br ${card.tone} border-white/[0.08] opacity-55`
                    : 'bg-white/75 border-black/[0.07] opacity-70 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A89BFF]" />
                  <span className="text-[9px] font-mono opacity-50">0{idx + 1}</span>
                </div>
                <div className="text-xs font-medium tracking-tight truncate">{card.title}</div>
                <div className="text-[10px] opacity-50 truncate mt-0.5">{card.meta}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered Editorial Focal Stack */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Minimal Eyebrow Pill */}
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-mono tracking-wider uppercase mb-7 ${
            darkMode
              ? 'bg-white/[0.03] border-white/[0.09] text-white/70'
              : 'bg-black/[0.03] border-black/[0.08] text-black/70'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#A89BFF]" />
          <span>6,000+ Speakers • 45+ Campuses • Pan-India</span>
        </div>

        {/* Oversized Clean Wordmark & Editorial Statement */}
        <h1 className="text-5xl sm:text-7xl md:text-[84px] font-medium tracking-[-0.04em] leading-[0.95] mb-5">
          INTERACTUP<sup className="text-xl sm:text-2xl font-normal opacity-45 ml-0.5">©</sup>
        </h1>

        {/* COSMOS-Style Inline Interactive Audience Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-base sm:text-xl opacity-85 mb-6">
          <span className="font-normal opacity-75">A kinetic ecosystem for</span>
          <div
            className={`inline-flex items-center p-1 rounded-xl border ${
              darkMode
                ? 'bg-[#121216] border-white/[0.12]'
                : 'bg-white border-black/[0.1] shadow-xs'
            }`}
          >
            {PERSONAS.map((p) => {
              const active = p.id === activePersona.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectPersona(p.id)}
                  className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? darkMode
                        ? 'bg-[#F4F4F0] text-[#08080A] shadow-xs'
                        : 'bg-[#08080A] text-white shadow-xs'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  {p.pillLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Persona Headline & Subcopy */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-normal tracking-tight max-w-2xl mb-3">
          {activePersona.headline}
        </h2>
        <p className="text-sm sm:text-base opacity-60 max-w-xl leading-relaxed mb-8">
          {activePersona.subheadline}
        </p>

        {/* Clean High-Contrast Dual Action Buttons (Reference Inspired) */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={onPrimaryAction}
            className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
              darkMode
                ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white shadow-[0_0_30px_rgba(244,244,240,0.18)]'
                : 'bg-[#08080A] text-white hover:bg-black/85 shadow-md'
            }`}
          >
            <span>{activePersona.primaryCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={onSecondaryAction}
            className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full border text-sm font-medium transition-all cursor-pointer ${
              darkMode
                ? 'bg-white/[0.03] border-white/[0.12] text-white hover:bg-white/[0.08]'
                : 'bg-white border-black/[0.12] text-black hover:bg-black/[0.04]'
            }`}
          >
            <span>{activePersona.secondaryCta}</span>
          </button>
        </div>

        {/* Minimalist 3-Metric Strip */}
        <div
          className={`grid grid-cols-3 gap-6 sm:gap-12 pt-7 border-t w-full max-w-xl ${
            darkMode ? 'border-white/[0.08]' : 'border-black/[0.08]'
          }`}
        >
          {activePersona.metrics.map((m, idx) => (
            <div key={idx} className="text-center">
              <div className="text-xl sm:text-2xl font-medium tracking-tight">{m.value}</div>
              <div className="text-[11px] font-mono uppercase tracking-wider opacity-50 mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Hint (COSMOS Style) */}
      <button
        onClick={onPrimaryAction}
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 right-8 text-xs opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
      >
        <span>Scroll to explore</span>
        <span
          className={`w-6 h-6 rounded-md border flex items-center justify-center ${
            darkMode ? 'border-white/15 bg-white/[0.04]' : 'border-black/15 bg-black/[0.04]'
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </span>
      </button>
    </section>
  );
}

// --- 30-SECOND SPEAKER BOOTH (CLEAN EDITORIAL LAB) ---

function SpeakerBooth({ darkMode, onOpenJoin, onSessionComplete }) {
  const [topicIdx, setTopicIdx] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | recording | simulating | completed
  const [timeLeft, setTimeLeft] = useState(30);
  const [transcript, setTranscript] = useState('');
  const [micError, setMicError] = useState('');
  const [waveform, setWaveform] = useState(() => Array(28).fill(14));
  const [copiedReport, setCopiedReport] = useState(false);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const simWordIntervalRef = useRef(null);
  const waveIntervalRef = useRef(null);

  const currentTopic = IMPROMPTU_TOPICS[topicIdx];

  const stopAllIntervals = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (simWordIntervalRef.current) clearInterval(simWordIntervalRef.current);
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore if already stopped
      }
    }
  };

  useEffect(() => {
    return () => stopAllIntervals();
  }, []);

  const cycleTopic = () => {
    stopAllIntervals();
    setStatus('idle');
    setTimeLeft(30);
    setTranscript('');
    setMicError('');
    setCopiedReport(false);
    setTopicIdx((prev) => (prev + 1) % IMPROMPTU_TOPICS.length);
  };

  const startWaveformAnimation = () => {
    waveIntervalRef.current = setInterval(() => {
      setWaveform(
        Array.from({ length: 28 }, (_, i) => {
          const centerBias = 1 - Math.abs(i - 13.5) / 15;
          return Math.max(12, Math.round((Math.random() * 75 + 15) * (0.45 + centerBias * 0.75)));
        })
      );
    }, 110);
  };

  const finishSession = () => {
    stopAllIntervals();
    setWaveform(Array(28).fill(14));
    setStatus('completed');
    
    // Trigger callback after completion with diagnostic data
    if (onSessionComplete && transcript.trim().length > 0) {
      // Calculate diagnostics one more time
      const cleanText = transcript.trim();
      const words = cleanText ? cleanText.split(/\s+/) : [];
      const wordCount = words.length;
      const elapsed = Math.max(1, 30);
      const wpm = wordCount > 0 ? Math.round((wordCount / elapsed) * 60) : 0;

      const fillerRegex = /\b(um|uh|like|basically|actually|you know|sort of|kind of|literally)\b/gi;
      const fillerMatches = cleanText.match(fillerRegex) || [];
      const fillerCount = fillerMatches.length;

      const lower = cleanText.toLowerCase();
      const matchedKeywords = currentTopic.keywords.filter((kw) => lower.includes(kw));
      const relevance =
        wordCount === 0
          ? 0
          : Math.min(98, Math.round(58 + matchedKeywords.length * 11 + Math.min(20, wordCount * 0.4)));

      const paceScore =
        wordCount === 0 ? 0 : Math.max(45, 100 - Math.abs(138 - Math.min(200, wpm)) * 0.65);
      const fillerPenalty = fillerCount * 7;
      const fluencyScore =
        wordCount === 0
          ? 0
          : Math.min(99, Math.max(42, Math.round(paceScore * 0.65 + relevance * 0.35 - fillerPenalty)));

      onSessionComplete({
        topic: currentTopic.prompt,
        fluencyScore,
        wpm,
        fillerCount,
        wordCount,
      });
    }
  };

  const startCountdown = () => {
    setTimeLeft(30);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleStartLiveMic = () => {
    setMicError('');
    setTranscript('');
    setCopiedReport(false);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError('Live browser speech recognition unavailable. Running AI Speech Simulation instead.');
      handleStartSimulation();
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN';

      let finalTranscript = '';

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += piece + ' ';
          } else {
            interim += piece;
          }
        }
        setTranscript((finalTranscript + interim).trim());
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed') {
          setMicError('Microphone permission blocked. Use "Simulate Live Speech" right beside it.');
        } else {
          setMicError(`Mic notice (${event.error}). Try "Simulate Live Speech" anytime.`);
        }
        finishSession();
      };

      recognition.start();
      recognitionRef.current = recognition;
      setStatus('recording');
      startCountdown();
      startWaveformAnimation();
    } catch (err) {
      setMicError('Could not access microphone. Launching live speech simulation.');
      handleStartSimulation();
    }
  };

  const handleStartSimulation = () => {
    stopAllIntervals();
    setMicError('');
    setTranscript('');
    setCopiedReport(false);
    setStatus('simulating');
    startCountdown();
    startWaveformAnimation();

    const script = SIMULATED_SPEECH_SCRIPTS[topicIdx % SIMULATED_SPEECH_SCRIPTS.length];
    const words = script.split(' ');
    let idx = 0;

    simWordIntervalRef.current = setInterval(() => {
      idx += 1;
      setTranscript(words.slice(0, idx).join(' '));
      if (idx >= words.length) {
        clearInterval(simWordIntervalRef.current);
      }
    }, 240);
  };

  const diagnostics = useMemo(() => {
    const cleanText = transcript.trim();
    const words = cleanText ? cleanText.split(/\s+/) : [];
    const wordCount = words.length;
    const elapsed = Math.max(1, 30 - timeLeft);
    const wpm = wordCount > 0 ? Math.round((wordCount / elapsed) * 60) : 0;

    const fillerRegex = /\b(um|uh|like|basically|actually|you know|sort of|kind of|literally)\b/gi;
    const fillerMatches = cleanText.match(fillerRegex) || [];
    const fillerCount = fillerMatches.length;

    const lower = cleanText.toLowerCase();
    const matchedKeywords = currentTopic.keywords.filter((kw) => lower.includes(kw));
    const relevance =
      wordCount === 0
        ? 0
        : Math.min(98, Math.round(58 + matchedKeywords.length * 11 + Math.min(20, wordCount * 0.4)));

    const paceScore =
      wordCount === 0 ? 0 : Math.max(45, 100 - Math.abs(138 - Math.min(200, wpm)) * 0.65);
    const fillerPenalty = fillerCount * 7;
    const fluencyScore =
      wordCount === 0
        ? 0
        : Math.min(99, Math.max(42, Math.round(paceScore * 0.65 + relevance * 0.35 - fillerPenalty)));

    return {
      wordCount,
      wpm,
      fillerCount,
      relevance,
      fluencyScore,
    };
  }, [transcript, timeLeft, currentTopic]);

  const handleCopyScorecard = () => {
    const summary = `INTERACTUP 30s SPEAKER DIAGNOSTIC\nTopic: "${currentTopic.prompt}"\nFluency Score: ${diagnostics.fluencyScore}/100 | Pace: ${diagnostics.wpm} WPM | Fillers: ${diagnostics.fillerCount} | Relevance: ${diagnostics.relevance}%\nPractice free at www.interactup.in`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary);
    }
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const summary = `🎤 *INTERACTUP 30s SPEAKER DIAGNOSTIC*\n\nTopic: "${currentTopic.prompt}"\n\n✨ Fluency Score: *${diagnostics.fluencyScore}/100*\n⚡ Pace: ${diagnostics.wpm} WPM\n🎯 Fillers: ${diagnostics.fillerCount}\n📊 Relevance: ${diagnostics.relevance}%\n\n🔗 Practice free at www.interactup.in`;
    const encodedText = encodeURIComponent(summary);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
  };

  const isRunning = status === 'recording' || status === 'simulating';

  return (
    <section
      id="speaker-booth"
      className={`py-24 sm:py-32 border-t ${
        darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
              01 / 30-SECOND SPEAKER BOOTH
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.05]">
              Step onto the stage.{' '}
              <span className="text-[#A89BFF]">Benchmark your clarity.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm opacity-60 leading-relaxed">
            Draw an impromptu prompt, speak for 30 seconds, and receive instant WPM, filler-word, and topic-alignment diagnostics.
          </p>
        </div>

        {/* Minimalist Glass Console */}
        <div
          className={`rounded-3xl border overflow-hidden ${
            darkMode
              ? 'bg-[#101014] border-white/[0.08]'
              : 'bg-white border-black/[0.08] shadow-sm'
          }`}
        >
          {/* Prompt Bar */}
          <div
            className={`p-6 sm:p-8 border-b flex flex-col md:flex-row md:items-center justify-between gap-6 ${
              darkMode
                ? 'border-white/[0.07] bg-gradient-to-r from-[#A89BFF]/[0.06] via-transparent to-transparent'
                : 'border-black/[0.07] bg-gradient-to-r from-[#A89BFF]/[0.12] via-transparent to-transparent'
            }`}
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                    darkMode
                      ? 'bg-[#A89BFF]/15 text-[#C4B9FF]'
                      : 'bg-[#A89BFF]/25 text-[#3B2F80]'
                  }`}
                >
                  {currentTopic.category}
                </span>
                <span className="text-xs font-mono opacity-45">0{topicIdx + 1} / 05</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight leading-snug">
                “{currentTopic.prompt}”
              </h3>
            </div>

            <button
              onClick={cycleTopic}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                darkMode
                  ? 'border-white/[0.12] hover:bg-white/[0.06]'
                  : 'border-black/[0.12] hover:bg-black/[0.04]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Prompt
            </button>
          </div>

          {/* Booth Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 Cols: Stage & Transcript */}
            <div
              className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r ${
                darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono text-base font-medium border ${
                      isRunning
                        ? 'bg-[#A89BFF] text-[#08080A] border-transparent'
                        : darkMode
                        ? 'bg-white/[0.03] border-white/[0.1]'
                        : 'bg-black/[0.03] border-black/[0.1]'
                    }`}
                  >
                    0:{timeLeft.toString().padStart(2, '0')}
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase opacity-45">Status</div>
                    <div className="text-sm font-medium flex items-center gap-2">
                      {status === 'idle' && 'Ready for Stage'}
                      {status === 'recording' && (
                        <>
                          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                          Live Microphone
                        </>
                      )}
                      {status === 'simulating' && (
                        <>
                          <span className="w-2 h-2 rounded-full bg-[#A89BFF] animate-ping" />
                          Simulating Delivery
                        </>
                      )}
                      {status === 'completed' && 'Diagnostic Complete'}
                    </div>
                  </div>
                </div>

                {/* Clean Minimalist Waveform */}
                <div className="hidden sm:flex items-center gap-1 h-10 px-2">
                  {waveform.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-1 rounded-full transition-all duration-100 ${
                        isRunning
                          ? 'bg-[#A89BFF]'
                          : darkMode
                          ? 'bg-white/[0.12]'
                          : 'bg-black/[0.12]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Transcript Box */}
              <div
                className={`min-h-[145px] p-5 rounded-2xl border font-mono text-xs sm:text-sm leading-relaxed mb-6 ${
                  darkMode
                    ? 'bg-[#08080A] border-white/[0.07] text-white/85'
                    : 'bg-[#FAFAFB] border-black/[0.07] text-black/85'
                }`}
              >
                {transcript ? (
                  <p>
                    {transcript}
                    {isRunning && (
                      <span className="inline-block w-1.5 h-4 ml-1 bg-[#A89BFF] animate-pulse align-middle" />
                    )}
                  </p>
                ) : (
                  <div className="h-full flex flex-col justify-center opacity-45 space-y-1">
                    <p>// Live speech transcription appears here...</p>
                    <p className="text-xs">Target: 125–155 WPM, zero filler words, clear opening hook.</p>
                  </div>
                )}
              </div>

              {micError && (
                <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#A89BFF]/10 border border-[#A89BFF]/25 text-xs">
                  {micError}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                {!isRunning ? (
                  <>
                    <button
                      onClick={handleStartLiveMic}
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        darkMode
                          ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                          : 'bg-[#08080A] text-white hover:bg-black/85'
                      }`}
                    >
                      <Mic className="w-4 h-4" />
                      Start Live Mic (30s)
                    </button>

                    <button
                      onClick={handleStartSimulation}
                      className={`inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        darkMode
                          ? 'border-white/[0.12] hover:bg-white/[0.06]'
                          : 'border-black/[0.12] hover:bg-black/[0.04]'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      Simulate Live Speech
                    </button>
                  </>
                ) : (
                  <button
                    onClick={finishSession}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-medium transition-all cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    Stop & Score
                  </button>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Clean Scorecard */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-wider opacity-45">
                    Diagnostic Scorecard
                  </span>
                  <span className="text-[11px] font-mono text-[#A89BFF]">
                    {diagnostics.fluencyScore >= 85
                      ? 'BOARDROOM READY'
                      : diagnostics.fluencyScore > 0
                      ? 'ACTIVE METRICS'
                      : 'STANDBY'}
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <div className="text-5xl sm:text-6xl font-medium tracking-tight">
                    {diagnostics.fluencyScore}
                    <span className="text-lg opacity-35">/100</span>
                  </div>
                  <div className="text-xs opacity-50">Fluency Index</div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mb-6">
                  <div
                    className={`p-3.5 rounded-2xl border ${
                      darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase opacity-45">Pace</div>
                    <div className="text-lg font-medium mt-1">{diagnostics.wpm}</div>
                    <div className="text-[10px] opacity-45">WPM</div>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl border ${
                      darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase opacity-45">Fillers</div>
                    <div className="text-lg font-medium mt-1">{diagnostics.fillerCount}</div>
                    <div className="text-[10px] opacity-45">Detected</div>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl border ${
                      darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase opacity-45">Relevance</div>
                    <div className="text-lg font-medium mt-1">{diagnostics.relevance}%</div>
                    <div className="text-[10px] opacity-45">Aligned</div>
                  </div>
                </div>

                <p className="text-xs opacity-60 leading-relaxed mb-6">
                  {diagnostics.wordCount === 0
                    ? 'Start speaking or run the simulation to generate an instant fluency breakdown.'
                    : `Delivered ${diagnostics.wordCount} words at ${diagnostics.wpm} WPM with ${diagnostics.fillerCount} filler words. Join a free batch to refine your delivery.`}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={handleCopyScorecard}
                    disabled={diagnostics.wordCount === 0}
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border text-xs font-medium transition-all cursor-pointer disabled:opacity-35 ${
                      darkMode
                        ? 'border-white/[0.12] hover:bg-white/[0.06]'
                        : 'border-black/[0.12] hover:bg-black/[0.04]'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {copiedReport ? 'Copied!' : 'Copy Score'}
                  </button>

                  <button
                    onClick={handleShareWhatsApp}
                    disabled={diagnostics.wordCount === 0}
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border text-xs font-medium transition-all cursor-pointer disabled:opacity-35 ${
                      darkMode
                        ? 'border-white/[0.12] hover:bg-white/[0.06]'
                        : 'border-black/[0.12] hover:bg-black/[0.04]'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    WhatsApp
                  </button>
                </div>

                <button
                  onClick={() => onOpenJoin('Students & Youth', 'Fluency & Speaking Batch')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs font-medium bg-[#A89BFF] text-[#08080A] hover:opacity-90 transition-all cursor-pointer"
                >
                  Join Free Batch
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- MAIN APPLICATION ---

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activePersonaId, setActivePersonaId] = useState('students');
  const [ecosystemFilter, setEcosystemFilter] = useState('all');
  const [selectedEcosystem, setSelectedEcosystem] = useState(null);

  // Live Projects Configurator State
  const [selectedAuditTrack, setSelectedAuditTrack] = useState(AUDIT_TRACKS[0]);
  const [auditCityCount, setAuditCityCount] = useState(8);
  const [auditOutlets, setAuditOutlets] = useState(50);

  // University Immersion Cohort Calculator State
  const [cohortSize, setCohortSize] = useState(60);
  const [immersionDays, setImmersionDays] = useState(4);
  const [immersionTier, setImmersionTier] = useState('standard');

  // Join / Partner Modal State
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [joinRole, setJoinRole] = useState('Students & Youth');
  const [joinInterest, setJoinInterest] = useState('Core Speaking Community (Free)');
  const [joinName, setJoinName] = useState('');
  const [joinEmail, setJoinEmail] = useState('');
  const [joinOrg, setJoinOrg] = useState('');
  const [joinSubmitted, setJoinSubmitted] = useState(false);

  // Video Preview Modal State
  const [activeVideo, setActiveVideo] = useState(null);

  // Speaker Booth & Streak Arena State
  const [userStreakData, setUserStreakData] = useState(() => {
    const saved = localStorage.getItem('interactup_user_streak');
    return saved ? JSON.parse(saved) : { streak: 0, credits: 0 };
  });

  const [leaderboardData, setLeaderboardData] = useState(LEADERBOARD_DATA);

  const activePersona = PERSONAS.find((p) => p.id === activePersonaId) || PERSONAS[0];

  const filteredEcosystems = useMemo(() => {
    if (ecosystemFilter === 'all') return ECOSYSTEMS;
    return ECOSYSTEMS.filter((item) => item.category === ecosystemFilter);
  }, [ecosystemFilter]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openJoinModal = (role = 'Students & Youth', interest = 'Core Speaking Community (Free)') => {
    setJoinRole(role);
    setJoinInterest(interest);
    setJoinSubmitted(false);
    setJoinModalOpen(true);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // Web3Forms Access Key - Replace with your own from web3forms.com
  const WEB3FORMS_KEY = '70b835dc-9724-4a8d-a283-4b63dfea162d';

  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    if (!joinName.trim() || !joinEmail.trim()) return;
    
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Send to Web3Forms
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: joinName,
          email: joinEmail,
          role: joinRole,
          interest: joinInterest,
          organization: joinOrg || 'Not provided',
          subject: `New InteractUp ${joinRole} Lead: ${joinInterest}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Save to localStorage
        const existingLeads = JSON.parse(localStorage.getItem('interactup_leads') || '[]');
        const newLead = {
          name: joinName,
          email: joinEmail,
          role: joinRole,
          interest: joinInterest,
          organization: joinOrg,
          timestamp: new Date().toISOString(),
        };
        existingLeads.push(newLead);
        localStorage.setItem('interactup_leads', JSON.stringify(existingLeads));

        setJoinSubmitted(true);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError('Submission failed. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const perStudentPerDay = immersionTier === 'standard' ? 3000 : 4200;
  const totalCohortInvestment = cohortSize * immersionDays * perStudentPerDay;
  const earnedIU = cohortSize * immersionDays * 150;

  // Handle completion of a 30-second speaker session
  const handleSessionComplete = (sessionData) => {
    // Save speech history to localStorage
    const existingHistory = JSON.parse(localStorage.getItem('interactup_speech_history') || '[]');
    const newSession = {
      topic: sessionData.topic,
      fluencyScore: sessionData.fluencyScore,
      wpm: sessionData.wpm,
      fillerCount: sessionData.fillerCount,
      wordCount: sessionData.wordCount,
      timestamp: new Date().toISOString(),
    };
    existingHistory.push(newSession);
    localStorage.setItem('interactup_speech_history', JSON.stringify(existingHistory));

    // Update user streak and credits
    const newStreakData = {
      streak: userStreakData.streak + 1,
      credits: userStreakData.credits + 120,
    };
    setUserStreakData(newStreakData);
    localStorage.setItem('interactup_user_streak', JSON.stringify(newStreakData));

    // Update leaderboard with user at top
    const userEntry = {
      rank: '👤',
      name: 'You (Guest Speaker)',
      campus: 'Live Session',
      streak: newStreakData.streak,
      credits: `${newStreakData.credits.toLocaleString()} IU`,
      badge: 'Active Speaker',
    };
    
    setLeaderboardData([userEntry, ...LEADERBOARD_DATA]);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-[#A89BFF] selection:text-[#08080A] ${
        darkMode ? 'bg-[#08080A] text-[#F4F4F0]' : 'bg-[#FAFAFB] text-[#0A0A0D]'
      }`}
    >
      {/* 1. COSMOS-INSPIRED CENTERED COMPACT FLOATING PILL NAVBAR */}
      <header className="sticky top-0 z-40 pt-5 px-4 flex justify-center">
        <nav
          className={`inline-flex items-center gap-2 sm:gap-5 px-3 sm:px-4 py-2 rounded-full border backdrop-blur-xl transition-colors ${
            darkMode
              ? 'bg-[#121216]/85 border-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
              : 'bg-white/85 border-black/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.06)]'
          }`}
        >
          {/* Minimal Geometric Dot Emblem (Inspired by COSMOS Logo) */}
          <a href="#top" className="flex items-center gap-2 pl-1 pr-1 font-medium text-sm tracking-tight">
            <span className="w-5 h-5 rounded-full border border-dashed border-[#A89BFF] flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A89BFF]" />
            </span>
            <span className="hidden sm:inline">InteractUp</span>
          </a>

          {/* Clean Navigation Links */}
          <div className="hidden md:flex items-center gap-5 text-xs opacity-65">
            <button
              onClick={() => scrollToSection('speaker-booth')}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              Speaker Booth
            </button>
            <button
              onClick={() => scrollToSection('ecosystems')}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              Ecosystems
            </button>
            <button
              onClick={() => scrollToSection('live-projects')}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              Live Audits
            </button>
            <button
              onClick={() => scrollToSection('immersion')}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              Immersion
            </button>
            <button
              onClick={() => scrollToSection('arena')}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              Arena
            </button>
          </div>

          {/* Right Pill Actions */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => openJoinModal(activePersona.label, 'General Ecosystem Access')}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                darkMode
                  ? 'border-white/[0.12] hover:bg-white/[0.06]'
                  : 'border-black/[0.12] hover:bg-black/[0.04]'
              }`}
            >
              Partner
            </button>

            <button
              onClick={() => openJoinModal(activePersona.label, 'Join Community Circle')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                darkMode
                  ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white shadow-[0_0_20px_rgba(244,244,240,0.22)]'
                  : 'bg-[#08080A] text-white hover:bg-black/85'
              }`}
            >
              Join Circle
            </button>
          </div>
        </nav>
      </header>

      {/* COSMOS-STYLE BOTTOM-LEFT FIXED DARK / LIGHT SEGMENTED PILL */}
      <div
        className={`fixed bottom-5 left-5 z-40 inline-flex items-center p-1 rounded-full border backdrop-blur-md text-[11px] font-medium ${
          darkMode
            ? 'bg-[#121216]/90 border-white/[0.1]'
            : 'bg-white/90 border-black/[0.1] shadow-sm'
        }`}
      >
        <button
          onClick={() => setDarkMode(true)}
          className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
            darkMode ? 'bg-white/[0.12] text-white' : 'opacity-45 hover:opacity-100'
          }`}
        >
          Dark
        </button>
        <button
          onClick={() => setDarkMode(false)}
          className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
            !darkMode ? 'bg-black/[0.08] text-black' : 'opacity-45 hover:opacity-100'
          }`}
        >
          Light
        </button>
      </div>

      {/* 2. COSMOS-INSPIRED ORBITAL HERO */}
      <main id="top">
        <OrbitalHero
          darkMode={darkMode}
          activePersona={activePersona}
          onSelectPersona={setActivePersonaId}
          onPrimaryAction={() => scrollToSection(activePersona.primaryTarget)}
          onSecondaryAction={() => openJoinModal(activePersona.label, activePersona.secondaryCta)}
        />

        {/* BOLD PERIWINKLE & OBSIDIAN ARCHITECTURAL STATEMENT BAND (Inspired by 2nd Reference Image) */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-6xl mx-auto rounded-[32px] overflow-hidden relative bg-gradient-to-br from-[#A89BFF] via-[#9586FA] to-[#7D6DF2] text-[#08080A] p-8 sm:p-14 md:p-16">
            {/* Bold Diagonal Sweeping Ribbon Curves inspired by the Music Production Course reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-12 w-28 sm:w-36 h-[150%] bg-[#08080A] rotate-[24deg] rounded-full opacity-95"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-28 sm:w-36 h-[150%] bg-[#08080A] rotate-[24deg] rounded-full opacity-95"
            />

            <div className="relative z-10 max-w-xl">
              <div className="text-xs font-mono uppercase tracking-widest opacity-70 mb-4">
                THE INTERACTUP MANIFESTO
              </div>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.04] mb-5">
                You don’t have to be great to start, but you have to start to be great.
              </h2>
              <p className="text-sm sm:text-base opacity-80 leading-relaxed mb-8 max-w-md">
                Zero-fee speaking clubs, paid Pan-India corporate audits, and New Delhi university immersions—unified in one calm, high-agency ecosystem.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => openJoinModal(activePersona.label, 'Manifesto Cohort Access')}
                  className="px-6 py-3.5 rounded-full bg-white text-[#08080A] text-xs sm:text-sm font-medium hover:bg-white/90 transition-all cursor-pointer shadow-sm"
                >
                  Apply now
                </button>
                <button
                  onClick={() => scrollToSection('ecosystems')}
                  className="px-6 py-3.5 rounded-full bg-[#08080A] text-white text-xs sm:text-sm font-medium hover:bg-[#08080A]/85 transition-all cursor-pointer"
                >
                  Explore 12 circles
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 30-SECOND SPEAKER BOOTH */}
        <SpeakerBooth 
          darkMode={darkMode} 
          onOpenJoin={openJoinModal}
          onSessionComplete={handleSessionComplete}
        />

        {/* 4. THE 12 SPECIALIZED ECOSYSTEMS BENTO GRID */}
        <section
          id="ecosystems"
          className={`py-24 sm:py-32 border-t ${
            darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
                  02 / ARCHITECTURE
                </div>
                <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
                  Twelve circles. <span className="text-[#A89BFF]">One standard.</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All (12)' },
                  { id: 'soft-skills', label: 'Soft Skills' },
                  { id: 'hard-skills', label: 'Hard Skills' },
                  { id: 'execution', label: 'Execution' },
                  { id: 'global', label: 'Global' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setEcosystemFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      ecosystemFilter === tab.id
                        ? darkMode
                          ? 'bg-[#F4F4F0] text-[#08080A] border-transparent'
                          : 'bg-[#08080A] text-white border-transparent'
                        : darkMode
                        ? 'border-white/[0.1] opacity-60 hover:opacity-100'
                        : 'border-black/[0.1] opacity-60 hover:opacity-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredEcosystems.map((eco) => {
                const Icon = eco.icon;
                return (
                  <div
                    key={eco.id}
                    onClick={() => setSelectedEcosystem(eco)}
                    className={`group rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                      eco.span
                    } ${
                      darkMode
                        ? 'bg-[#101014] border-white/[0.08] hover:border-[#A89BFF]/50'
                        : 'bg-white border-black/[0.08] hover:border-[#7D6DF2]/50 shadow-2xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
                            darkMode
                              ? 'bg-white/[0.03] border-white/[0.09] text-[#A89BFF]'
                              : 'bg-black/[0.03] border-black/[0.08] text-[#5B4CE6]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <span className="text-[10px] font-mono uppercase tracking-wider opacity-45">
                          {eco.badge}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-medium tracking-tight mb-2">
                        {eco.title}
                      </h3>
                      <p className="text-sm opacity-60 leading-relaxed">{eco.summary}</p>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between text-xs ${
                        darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
                      }`}
                    >
                      <span className="opacity-55">{eco.outcome}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. PAN-INDIA LIVE PROJECTS & CORPORATE EXECUTION */}
        <section
          id="live-projects"
          className={`py-24 sm:py-32 border-t ${
            darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
                  03 / PAN-INDIA EXECUTION
                </div>
                <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
                  Field audits across <span className="text-[#A89BFF]">45+ cities.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm opacity-60 leading-relaxed">
                Trained student squads executing Mystery Audits, Fixed Asset Verification, and Stock Audits at startup velocity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 7 Cols */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {AUDIT_TRACKS.map((track) => {
                    const active = track.id === selectedAuditTrack.id;
                    return (
                      <button
                        key={track.id}
                        onClick={() => setSelectedAuditTrack(track)}
                        className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? darkMode
                              ? 'bg-[#F4F4F0] text-[#08080A] border-transparent'
                              : 'bg-[#08080A] text-white border-transparent'
                            : darkMode
                            ? 'bg-[#101014] border-white/[0.08] hover:border-white/[0.2]'
                            : 'bg-white border-black/[0.08] hover:border-black/[0.2]'
                        }`}
                      >
                        <div className="text-[10px] font-mono uppercase opacity-55 mb-1">
                          {track.code} • {track.turnaround}
                        </div>
                        <div className="text-base sm:text-lg font-medium tracking-tight">
                          {track.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`p-6 sm:p-8 rounded-3xl border ${
                    darkMode
                      ? 'bg-[#101014] border-white/[0.08]'
                      : 'bg-white border-black/[0.08] shadow-2xs'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono opacity-50">{selectedAuditTrack.coverage}</span>
                    <span className="text-xs font-mono text-[#A89BFF]">
                      SLA: {selectedAuditTrack.turnaround}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-tight mb-3">
                    {selectedAuditTrack.name}
                  </h3>
                  <p className="text-sm opacity-65 leading-relaxed mb-6">
                    {selectedAuditTrack.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedAuditTrack.deliverables.map((del, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs ${
                          darkMode
                            ? 'bg-[#08080A] border-white/[0.07]'
                            : 'bg-[#FAFAFB] border-black/[0.07]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A89BFF] shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 5 Cols */}
              <div
                className={`lg:col-span-5 p-6 sm:p-8 rounded-3xl border flex flex-col justify-between ${
                  darkMode
                    ? 'bg-[#101014] border-white/[0.08]'
                    : 'bg-white border-black/[0.08] shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider opacity-45">
                      Scope Configurator
                    </span>
                    <MapPin className="w-4 h-4 opacity-45" />
                  </div>

                  <h3 className="text-xl font-medium mb-2">Configure a Mandate</h3>
                  <p className="text-xs opacity-60 mb-6">
                    Estimate field squad deployment across Indian cities and retail touchpoints.
                  </p>

                  <div className="mb-6">
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="opacity-60">CITIES</span>
                      <span>{auditCityCount} Cities</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="45"
                      value={auditCityCount}
                      onChange={(e) => setAuditCityCount(Number(e.target.value))}
                      className="w-full accent-[#A89BFF] cursor-pointer"
                    />
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="opacity-60">TOUCHPOINTS</span>
                      <span>{auditOutlets} Outlets</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="500"
                      step="10"
                      value={auditOutlets}
                      onChange={(e) => setAuditOutlets(Number(e.target.value))}
                      className="w-full accent-[#A89BFF] cursor-pointer"
                    />
                  </div>

                  <div
                    className={`p-4 rounded-2xl border space-y-2.5 mb-6 text-xs ${
                      darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
                    }`}
                  >
                    <div className="flex justify-between">
                      <span className="opacity-55">Track</span>
                      <span className="font-medium">{selectedAuditTrack.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-55">Field Squad</span>
                      <span className="font-mono">
                        {Math.max(4, Math.ceil(auditOutlets / 4))} Vetted Auditors
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-55">Hubs</span>
                      <span className="font-mono">
                        NCR, Mumbai, BLR + {Math.max(0, auditCityCount - 3)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    onClick={() =>
                      openJoinModal(
                        'Companies & Brands',
                        `${selectedAuditTrack.name} (${auditCityCount} Cities, ${auditOutlets} Touchpoints)`
                      )
                    }
                    className={`w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      darkMode
                        ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                        : 'bg-[#08080A] text-white hover:bg-black/85'
                    }`}
                  >
                    Request Proposal
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() =>
                      openJoinModal('Students & Youth', `Student Auditor — ${selectedAuditTrack.name}`)
                    }
                    className={`w-full py-2.5 px-4 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                      darkMode
                        ? 'border-white/[0.12] hover:bg-white/[0.06]'
                        : 'border-black/[0.12] hover:bg-black/[0.04]'
                    }`}
                  >
                    Apply as Student Auditor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. NEW DELHI UNIVERSITY IMMERSION PROGRAM */}
        <section
          id="immersion"
          className={`py-24 sm:py-32 border-t ${
            darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
                  04 / NEW DELHI EDITION
                </div>
                <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
                  University <span className="text-[#A89BFF]">Immersion Lab.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm opacity-60 leading-relaxed">
                2–7 Day experiential leadership immersion in New Delhi engineered for IQAC & placement readiness.
              </p>
            </div>

            {/* 4-Stage Pedagogy */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {IMMERSION_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className={`p-6 rounded-3xl border ${
                    darkMode
                      ? 'bg-[#101014] border-white/[0.08]'
                      : 'bg-white border-black/[0.08] shadow-2xs'
                  }`}
                >
                  <div className="text-xs font-mono text-[#A89BFF] mb-3">{stage.step}</div>
                  <h3 className="text-base font-medium mb-2">{stage.title}</h3>
                  <p className="text-xs opacity-60 leading-relaxed">{stage.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Mind Games */}
              <div
                className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border flex flex-col justify-between ${
                  darkMode
                    ? 'bg-[#101014] border-white/[0.08]'
                    : 'bg-white border-black/[0.08] shadow-2xs'
                }`}
              >
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider opacity-45 mb-2">
                    Experiential Labs
                  </div>
                  <h3 className="text-2xl font-medium tracking-tight mb-6">
                    Behavioral Mind Games
                  </h3>

                  <div className="space-y-3">
                    {MIND_GAMES.map((game) => (
                      <div
                        key={game.name}
                        className={`p-4 rounded-2xl border ${
                          darkMode
                            ? 'bg-[#08080A] border-white/[0.07]'
                            : 'bg-[#FAFAFB] border-black/[0.07]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{game.name}</span>
                          <span className="text-[10px] font-mono text-[#A89BFF]">{game.tag}</span>
                        </div>
                        <p className="text-xs opacity-60 leading-relaxed">{game.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-6 p-4 rounded-2xl border flex items-center justify-between gap-4 text-xs ${
                    darkMode
                      ? 'bg-[#A89BFF]/[0.08] border-[#A89BFF]/20'
                      : 'bg-[#A89BFF]/[0.15] border-[#A89BFF]/30'
                  }`}
                >
                  <span>
                    <strong>InteractUp Credits:</strong> Earned live across every simulation and redeemable for national showcases.
                  </span>
                  <Award className="w-5 h-5 shrink-0 text-[#A89BFF]" />
                </div>
              </div>

              {/* Cohort Estimator */}
              <div
                className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border flex flex-col justify-between ${
                  darkMode
                    ? 'bg-[#101014] border-white/[0.08]'
                    : 'bg-white border-black/[0.08] shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider opacity-45">
                      Cohort Estimator
                    </span>
                    <span className="text-xs font-mono opacity-60">From ₹3,000 / student / day</span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-tight mb-6">
                    Configure Campus Cohort
                  </h3>

                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    <button
                      onClick={() => setImmersionTier('standard')}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        immersionTier === 'standard'
                          ? darkMode
                            ? 'bg-[#F4F4F0] text-[#08080A] border-transparent'
                            : 'bg-[#08080A] text-white border-transparent'
                          : darkMode
                          ? 'border-white/[0.1] opacity-60 hover:opacity-100'
                          : 'border-black/[0.1] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase">Academic</div>
                      <div className="text-base font-medium mt-0.5">₹3,000 / day</div>
                    </button>

                    <button
                      onClick={() => setImmersionTier('executive')}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        immersionTier === 'executive'
                          ? darkMode
                            ? 'bg-[#F4F4F0] text-[#08080A] border-transparent'
                            : 'bg-[#08080A] text-white border-transparent'
                          : darkMode
                          ? 'border-white/[0.1] opacity-60 hover:opacity-100'
                          : 'border-black/[0.1] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase">CXO + Policy</div>
                      <div className="text-base font-medium mt-0.5">₹4,200 / day</div>
                    </button>
                  </div>

                  <div className="mb-5">
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="opacity-60">STUDENTS</span>
                      <span>{cohortSize} Students</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="200"
                      step="5"
                      value={cohortSize}
                      onChange={(e) => setCohortSize(Number(e.target.value))}
                      className="w-full accent-[#A89BFF] cursor-pointer"
                    />
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="opacity-60">DURATION</span>
                      <span>{immersionDays} Days</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="7"
                      value={immersionDays}
                      onChange={(e) => setImmersionDays(Number(e.target.value))}
                      className="w-full accent-[#A89BFF] cursor-pointer"
                    />
                  </div>

                  <div
                    className={`p-5 rounded-2xl border mb-6 ${
                      darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-[11px] font-mono uppercase opacity-45">
                        Estimated Investment
                      </span>
                      <span className="text-2xl sm:text-3xl font-medium">
                        ₹{totalCohortInvestment.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="text-xs opacity-55 flex justify-between pt-2 border-t border-current/10">
                      <span>Simulations + Faculty Dossier</span>
                      <span className="font-mono text-[#A89BFF]">
                        +{earnedIU.toLocaleString()} IU Credits
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    openJoinModal(
                      'Colleges & Universities',
                      `New Delhi Immersion (${cohortSize} Students, ${immersionDays} Days — ₹${totalCohortInvestment.toLocaleString(
                        'en-IN'
                      )})`
                    )
                  }
                  className={`w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    darkMode
                      ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                      : 'bg-[#08080A] text-white hover:bg-black/85'
                  }`}
                >
                  Request University Dossier
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. STREAK ARENA & ARCHIVE */}
        <section
          id="arena"
          className={`py-24 sm:py-32 border-t ${
            darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Streak Arena */}
              <div className="lg:col-span-6">
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
                  05 / LEADERBOARD
                </div>
                <h2 className="text-3xl font-medium tracking-[-0.03em] mb-3">Streak Arena.</h2>
                <p className="text-sm opacity-60 mb-6">
                  Daily speaking consistency unlocks Circle Matches and paid audit mandates.
                </p>

                <div
                  className={`rounded-3xl border overflow-hidden ${
                    darkMode
                      ? 'bg-[#101014] border-white/[0.08]'
                      : 'bg-white border-black/[0.08] shadow-2xs'
                  }`}
                >
                  <div className="divide-y divide-current/[0.07]">
                    {leaderboardData.map((row, idx) => (
                      <div
                        key={row.rank}
                        className="px-5 py-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs ${
                              row.rank === '01'
                                ? 'bg-[#A89BFF] text-[#08080A] font-semibold'
                                : 'opacity-50'
                            }`}
                          >
                            {row.rank}
                          </span>
                          <div>
                            <div className="font-medium text-sm flex items-center gap-2">
                              <span>{row.name}</span>
                              <span className="text-[10px] font-mono text-[#A89BFF]">
                                {row.badge}
                              </span>
                            </div>
                            <div className="text-xs opacity-50">{row.campus}</div>
                          </div>
                        </div>

                        <div className="text-right font-mono">
                          <div className="text-xs font-medium">{row.streak}d streak</div>
                          <div className="text-[11px] opacity-45">{row.credits}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Experience Archive */}
              <div className="lg:col-span-6">
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-3">
                  06 / ARCHIVE
                </div>
                <h2 className="text-3xl font-medium tracking-[-0.03em] mb-3">
                  Ethereal Archives.
                </h2>
                <p className="text-sm opacity-60 mb-6">
                  Real Mock Press cross-examinations, JAM 2.0 clashes, and CXO InspireTalks.
                </p>

                <div className="space-y-3.5">
                  {SHOWCASE_ARCHIVE.map((vid) => (
                    <div
                      key={vid.id}
                      onClick={() => setActiveVideo(vid)}
                      className={`group p-5 rounded-3xl border flex items-center justify-between gap-4 transition-all cursor-pointer ${
                        darkMode
                          ? 'bg-[#101014] border-white/[0.08] hover:border-[#A89BFF]/50'
                          : 'bg-white border-black/[0.08] hover:border-[#7D6DF2]/50 shadow-2xs'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono uppercase opacity-45">
                          {vid.type} • {vid.duration}
                        </div>
                        <h3 className="text-base font-medium">{vid.title}</h3>
                        <p className="text-xs opacity-60 line-clamp-1">{vid.summary}</p>
                      </div>

                      <div
                        className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border transition-transform group-hover:scale-105 ${
                          darkMode
                            ? 'bg-white/[0.04] border-white/[0.12] text-white'
                            : 'bg-black/[0.04] border-black/[0.12] text-black'
                        }`}
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. CLEAN EDITORIAL FOOTER */}
      <footer
        className={`border-t py-16 ${
          darkMode ? 'border-white/[0.07]' : 'border-black/[0.07]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-current/[0.08]">
            <div>
              <div className="flex items-center gap-2 font-medium text-xl tracking-tight mb-2">
                <span className="w-5 h-5 rounded-full border border-dashed border-[#A89BFF] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A89BFF]" />
                </span>
                <span>INTERACTUP©</span>
              </div>
              <p className="text-xs sm:text-sm opacity-55 max-w-sm">
                India’s public speaking, leadership, and corporate execution ecosystem.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => openJoinModal('Students & Youth', 'Free Student Membership')}
                className={`px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer ${
                  darkMode
                    ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                    : 'bg-[#08080A] text-white hover:bg-black/85'
                }`}
              >
                Join Free
              </button>
              <button
                onClick={() => openJoinModal('Colleges & Universities', 'Campus Chapter / Immersion')}
                className={`px-5 py-2.5 rounded-full border text-xs font-medium cursor-pointer ${
                  darkMode
                    ? 'border-white/[0.12] hover:bg-white/[0.06]'
                    : 'border-black/[0.12] hover:bg-black/[0.04]'
                }`}
              >
                Partner Campus
              </button>
              <button
                onClick={() => openJoinModal('Companies & Brands', 'Pan-India Live Audit Mandate')}
                className={`px-5 py-2.5 rounded-full border text-xs font-medium cursor-pointer ${
                  darkMode
                    ? 'border-white/[0.12] hover:bg-white/[0.06]'
                    : 'border-black/[0.12] hover:bg-black/[0.04]'
                }`}
              >
                Hire Audit Squads
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono opacity-45">
            <div>© {new Date().getFullYear()} INTERACTUP • NEW DELHI & PAN-INDIA</div>
            <div>6,000+ MEMBERS • 45+ CAMPUSES</div>
          </div>
        </div>
      </footer>

      {/* --- ECOSYSTEM DETAIL MODAL --- */}
      {selectedEcosystem && (
        <div
          onClick={() => setSelectedEcosystem(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl border p-6 sm:p-8 relative ${
              darkMode
                ? 'bg-[#101014] border-white/[0.1] text-white'
                : 'bg-white border-black/[0.1] text-black'
            }`}
          >
            <button
              onClick={() => setSelectedEcosystem(null)}
              className="absolute top-5 right-5 p-2 rounded-full opacity-50 hover:opacity-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-mono uppercase tracking-wider text-[#A89BFF] block mb-2">
              {selectedEcosystem.badge}
            </span>

            <h3 className="text-2xl font-medium tracking-tight mb-3">{selectedEcosystem.title}</h3>
            <p className="text-sm opacity-70 leading-relaxed mb-6">{selectedEcosystem.details}</p>

            <div
              className={`p-4 rounded-2xl border space-y-2 text-xs mb-6 ${
                darkMode ? 'bg-[#08080A] border-white/[0.07]' : 'bg-[#FAFAFB] border-black/[0.07]'
              }`}
            >
              <div className="flex justify-between">
                <span className="opacity-50">Cadence</span>
                <span className="font-mono">{selectedEcosystem.format}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">Outcome</span>
                <span>{selectedEcosystem.outcome}</span>
              </div>
            </div>

            <button
              onClick={() => {
                const title = selectedEcosystem.title;
                setSelectedEcosystem(null);
                openJoinModal('Students & Youth', title);
              }}
              className={`w-full py-3.5 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer ${
                darkMode
                  ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                  : 'bg-[#08080A] text-white hover:bg-black/85'
              }`}
            >
              Register for {selectedEcosystem.title}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* --- VIDEO ARCHIVE PREVIEW MODAL --- */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-xl w-full rounded-3xl border p-6 sm:p-8 relative ${
              darkMode
                ? 'bg-[#101014] border-white/[0.1] text-white'
                : 'bg-white border-black/[0.1] text-black'
            }`}
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-5 right-5 p-2 rounded-full opacity-50 hover:opacity-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-[10px] font-mono uppercase opacity-45 mb-1">{activeVideo.type}</div>
            <h3 className="text-2xl font-medium tracking-tight mb-4">{activeVideo.title}</h3>

            {activeVideo.youtubeEmbedUrl ? (
              <div className="aspect-video rounded-2xl overflow-hidden mb-5">
                <iframe
                  src={activeVideo.youtubeEmbedUrl}
                  title={activeVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                className={`aspect-video rounded-2xl border flex flex-col items-center justify-center p-6 text-center mb-5 ${
                  darkMode
                    ? 'bg-[#08080A] border-white/[0.08]'
                    : 'bg-[#FAFAFB] border-black/[0.08]'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-3">
                  {[35, 70, 50, 90, 60, 80, 40, 75, 55].map((h, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${h * 0.45}px` }}
                      className="w-1 rounded-full animate-pulse bg-[#A89BFF]"
                    />
                  ))}
                </div>
                <div className="font-mono text-xs uppercase tracking-wider mb-1">
                  REEL PREVIEW // {activeVideo.duration}
                </div>
                <p className="text-xs opacity-60 max-w-md">{activeVideo.summary}</p>
              </div>
            )}

            <button
              onClick={() => {
                const title = activeVideo.title;
                setActiveVideo(null);
                openJoinModal('Students & Youth', `Live Access: ${title}`);
              }}
              className={`w-full py-3.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer ${
                darkMode
                  ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                  : 'bg-[#08080A] text-white hover:bg-black/85'
              }`}
            >
              Join Next Live Session Free
            </button>
          </div>
        </div>
      )}

      {/* --- JOIN / PARTNER MODAL --- */}
      {joinModalOpen && (
        <div
          onClick={() => setJoinModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl border p-6 sm:p-8 relative ${
              darkMode
                ? 'bg-[#101014] border-white/[0.1] text-white'
                : 'bg-white border-black/[0.1] text-black'
            }`}
          >
            <button
              onClick={() => setJoinModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full opacity-50 hover:opacity-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!joinSubmitted ? (
              <form onSubmit={handleJoinSubmit} className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#A89BFF] mb-1">
                    INTERACTUP GATEWAY
                  </div>
                  <h3 className="text-2xl font-medium tracking-tight">Join the Circle</h3>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase opacity-55 mb-1.5">
                    Role
                  </label>
                  <select
                    value={joinRole}
                    onChange={(e) => setJoinRole(e.target.value)}
                    className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none ${
                      darkMode
                        ? 'bg-[#08080A] border-white/[0.1] text-white'
                        : 'bg-[#FAFAFB] border-black/[0.1] text-black'
                    }`}
                  >
                    <option>Students & Youth</option>
                    <option>Colleges & Universities</option>
                    <option>Companies & Brands</option>
                    <option>Founders & Builders</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase opacity-55 mb-1.5">
                    Track / Mandate
                  </label>
                  <input
                    type="text"
                    value={joinInterest}
                    onChange={(e) => setJoinInterest(e.target.value)}
                    className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none ${
                      darkMode
                        ? 'bg-[#08080A] border-white/[0.1] text-white'
                        : 'bg-[#FAFAFB] border-black/[0.1] text-black'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase opacity-55 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Aarav Sharma"
                      value={joinName}
                      onChange={(e) => setJoinName(e.target.value)}
                      className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none ${
                        darkMode
                          ? 'bg-[#08080A] border-white/[0.1] text-white'
                          : 'bg-[#FAFAFB] border-black/[0.1] text-black'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase opacity-55 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={joinEmail}
                      onChange={(e) => setJoinEmail(e.target.value)}
                      className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none ${
                        darkMode
                          ? 'bg-[#08080A] border-white/[0.1] text-white'
                          : 'bg-[#FAFAFB] border-black/[0.1] text-black'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase opacity-55 mb-1.5">
                    College / Company / City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Delhi University / Retail Corp / Mumbai"
                    value={joinOrg}
                    onChange={(e) => setJoinOrg(e.target.value)}
                    className={`w-full px-3.5 py-3 rounded-xl border text-sm outline-none ${
                      darkMode
                        ? 'bg-[#08080A] border-white/[0.1] text-white'
                        : 'bg-[#FAFAFB] border-black/[0.1] text-black'
                    }`}
                  />
                </div>

                {submitError && (
                  <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-500 text-xs">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 ${
                    darkMode
                      ? 'bg-[#F4F4F0] text-[#08080A] hover:bg-white'
                      : 'bg-[#08080A] text-white hover:bg-black/85'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm & Unlock Access'}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-[#A89BFF] text-[#08080A]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-medium">You’re on the list, {joinName}.</h3>
                <p className="text-xs sm:text-sm opacity-65 max-w-sm mx-auto leading-relaxed">
                  We’ve logged your <strong>{joinRole}</strong> request for{' '}
                  <strong>{joinInterest}</strong> and sent details to{' '}
                  <span className="font-mono underline">{joinEmail}</span>.
                </p>
                <button
                  onClick={() => setJoinModalOpen(false)}
                  className={`px-6 py-2.5 rounded-full text-xs font-medium cursor-pointer ${
                    darkMode ? 'bg-[#F4F4F0] text-[#08080A]' : 'bg-[#08080A] text-white'
                  }`}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}