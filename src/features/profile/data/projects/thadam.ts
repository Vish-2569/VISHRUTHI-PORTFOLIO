import type { Project } from "../../types/projects";

// Featured Project 3: THADAM
export const thadam: Project = {
  id: "thadam",
  slug: "thadam",
  image: "/images/projects/thadam.webp",
  title:
    "THADAM - AI-Powered Civic Issue Reporting & Predictive Civic Intelligence Platform",
  period: {
    start: "03.2026", // TODO: confirm project date
  },
  link: "https://github.com/Vish-2569/CIVIC-FIX",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "React",
    "FastAPI",
    "PostGIS",
    "NLP",
    "Whisper",
    "DBSCAN",
    "Leaflet",
  ],
  summary: "AI Civic Issue Reporting & Predictive Intelligence Platform",
  description: `A civic intelligence platform where citizens report infrastructure and community issues. Authorities use it to spot recurring problems, prioritise complaints and track how they are resolved. AI links complaints that look isolated, exposing patterns that would otherwise be missed.`,
  isExpanded: false,
  intro:
    "A civic intelligence platform where citizens report infrastructure and community issues. Authorities use it to spot recurring problems, prioritise complaints and track how they are resolved. AI links complaints that look isolated, exposing patterns that would otherwise be missed.",
  uniqueFeatures: [
    "Multimodal Reporting: Citizens report issues using text, voice, images and GPS location.",
    "AI Complaint Understanding: NLP reads each complaint and assigns it the right category automatically.",
    "Semantic & Geo Clustering: Groups similar complaints by meaning and location to reveal recurring problems.",
    "Civic Hotspot Mapping: Shows on a map where complaints are concentrated and where problems keep recurring.",
    "Impact & Priority Scoring: Ranks issues by severity, how often they recur and how many people are affected.",
    "Predictive Civic Intelligence: Spots emerging community-level problems early from complaint patterns.",
    "AI Action Briefs: Turns each identified problem into a structured brief that authorities can act on.",
    "Role-Based Access: Separate interfaces for citizens, officers and administrators.",
    "Resolution Tracking: Citizens and authorities can both follow status updates on each complaint.",
    "Authority Dashboard: Complaint analytics, assignments and issue monitoring for officers and admins.",
    "Tamper-Proof Accountability: Every status change is recorded in a hash-chained audit log, so the resolution history cannot be quietly altered.",
  ],
  techStackDetail: [
    {
      label: "Frontend",
      items: "React, TypeScript, Tailwind CSS, Leaflet + OpenStreetMap",
    },
    { label: "Backend", items: "Python, FastAPI, PostgreSQL + PostGIS" },
    {
      label: "AI/ML",
      items:
        "Gemini API (complaint understanding & action briefs), Sentence-Transformers + DBSCAN (semantic and geo clustering)",
    },
    { label: "Speech-to-Text", items: "OpenAI Whisper" },
    { label: "Accountability", items: "SHA-256 hash-chained audit log" },
  ],
};
