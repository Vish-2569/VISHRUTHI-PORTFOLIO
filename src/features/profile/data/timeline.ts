import type { TimelineEvent } from "../types/timeline";

// Hackathon journey.
// - Photos live in /public/images/timeline/<event>/ (16:9, 1280x720 works best).
//   Add or remove paths in `images` to change how many photos an event shows.
// - `sortDate` controls the order (most recent first); `date` is what's shown.
export const TIMELINE: TimelineEvent[] = [
  {
    id: "techno-a-thon",
    title: "Techno-A-Thon 2025",
    subtitle: "24-Hour IoT Hackathon | St. Joseph College",
    date: "Sep 18-19, 2025",
    sortDate: "2025-09-18",
    description:
      "Built a working **smart meter** prototype in 24 hours, taking it from breadboard wiring to a live demo with an Arduino Uno and Nano, sensors and a relay module. Ranked among the **Top 50 teams** at this national-level IoT hackathon at St. Joseph College.",
    images: [
      "/images/timeline/techno-a-thon/1.webp",
      "/images/timeline/techno-a-thon/2.webp",
      "/images/timeline/techno-a-thon/3.webp",
    ],
  },
  {
    id: "trigenix",
    title: "Trigenix 2026",
    subtitle: "National Level Hackathon | Dhanalakshmi Srinivasan College",
    date: "Mar 26-27, 2026",
    sortDate: "2026-03-26",
    description:
      "Built the first version of **[CROWD FLOW](/projects/crowd-flow)** in 24 non-stop hours: an AI crowd intelligence system that detects every person in a video, follows each one with a stable ID, shows which way the crowd is moving and predicts upcoming crowd levels. This national-level hackathon was organised by the School of Electrical Sciences at Dhanalakshmi Srinivasan College of Engineering and Technology, Mamallapuram, and the prototype grew into the full CROWD FLOW project.",
    images: [
      "/images/timeline/trigenix/1.webp",
      "/images/timeline/trigenix/2.webp",
      "/images/timeline/trigenix/3.webp",
      "/images/timeline/trigenix/4.webp",
    ],
  },
  {
    id: "code-o-clock",
    title: "Code O Clock 2026",
    subtitle: "3rd Prize Winner Among 140+ Teams | CIT, Coimbatore",
    date: "Aug 21-22, 2026",
    sortDate: "2026-08-21",
    description:
      'Won **3rd Prize (Platinum) among 140+ teams** with **[MediBridge-AI](/projects/medibridge-ai)**, a multilingual clinical handoff platform for rural health workers. It turns patient conversations in local languages into structured summaries where every fact links back to the exact phrase it came from, flags Tamil negations like "illa" for a human to confirm, and triages urgency with a rule engine that explains every decision. Built in 24 hours as team **NIVORIX** at this industry-collaborated hackathon by CIT\'s AI & DS department, winning **₹10,000**.',
    images: [
      "/images/timeline/code-o-clock/1.webp",
      "/images/timeline/code-o-clock/2.webp",
      "/images/timeline/code-o-clock/3.webp",
    ],
  },
  {
    id: "kernel-prime-26",
    title: "Kernel Prime '26",
    subtitle: "Top 40 Among 100+ Teams | S.A. Engineering College, Chennai",
    date: "Oct 8-9, 2026",
    sortDate: "2026-10-08",
    description:
      "Built **[TalentLens](/projects/talentlens)**, pitched as **Nirecta**, an AI talent decision OS built on one idea: most companies don't have a hiring problem, they have a memory problem. It brings together ATS, HRIS and contractor data, looks for internal talent first, and recommends whether to **Build, Buy, Borrow, Automate or Relocate**. Ranked **Top 40 among 100+ teams** at this 24-hour national-level hackathon by the Department of ECE & VLSI, S.A. Engineering College.",
    images: [
      "/images/timeline/kernel-prime-26/1.webp",
      "/images/timeline/kernel-prime-26/2.webp",
      "/images/timeline/kernel-prime-26/3.webp",
      "/images/timeline/kernel-prime-26/4.webp",
    ],
  },
  {
    id: "quant-a-maze",
    title: "Quant-A-Maze 3.0",
    subtitle: "Top 35 Among 375+ Teams | NMIT, Bengaluru",
    date: "Oct 28-30, 2026",
    sortDate: "2026-10-28",
    description:
      "Built **[MedBalance-Q](/projects/medbalance-q)** in 36 hours: a quantum-assisted platform that moves essential medicines between healthcare facilities before they expire. We modelled redistribution as a **QUBO** problem solved with **QpiAI** quantum optimisation, used Gemini to read inventory reports, and checked every transfer against reserve and expiry rules. Ranked **Top 35 among 375+ teams** as team **HackNova** at this national-level hackathon by Q-BITS, the Quantum Technology Club of NMIT, Bengaluru.",
    images: [
      "/images/timeline/quant-a-maze/1.webp",
      "/images/timeline/quant-a-maze/2.webp",
      "/images/timeline/quant-a-maze/3.webp",
    ],
  },
  {
    id: "airo-5",
    title: "AIRO 5.0 Symposium 2025",
    subtitle: "Runner-Up, Chatbot Challenge | Sairam SEC",
    date: "Sep 12, 2025",
    sortDate: "2025-09-12",
    description:
      "Won **Runner-Up (2nd Prize)** in the **Chatbot Challenge** with **Spidey Bot**, a chatbot my team designed and built for AIRO 5.0, a national-level technical symposium by the Department of Artificial Intelligence and Data Science at **Sri Sairam Engineering College**, Chennai.",
    images: [
      "/images/timeline/airo-5/1.webp",
      "/images/timeline/airo-5/2.webp",
      "/images/timeline/airo-5/3.webp",
      "/images/timeline/airo-5/4.webp",
    ],
  },
];
