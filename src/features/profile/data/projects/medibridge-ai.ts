import type { Project } from "../../types/projects";

// Featured Project 4: MediBridge-AI
export const mediBridgeAI: Project = {
  id: "medibridge-ai",
  slug: "medibridge-ai",
  image: "/images/projects/medibridge-ai.webp",
  title: "MediBridge-AI - AI-Powered Verifiable Clinical Handoff Platform",
  period: {
    start: "11.2026", // TODO: confirm project date
  },
  link: "https://github.com/Vish-2569/MediBridge-AI",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "React",
    "TypeScript",
    "FastAPI",
    "Gemini",
    "Multimodal Audio",
    "Rule Engine",
  ],
  summary: "AI Verifiable Clinical Handoff Platform",
  description: `A multilingual clinical handoff platform for rural health workers and doctors. It turns patient conversations in local languages into structured clinical summaries that can be traced back to evidence. Every critical detail is verified by a human before it reaches a doctor, which helps close communication gaps.`,
  isExpanded: false,
  intro:
    "A multilingual clinical handoff platform for rural health workers and doctors. It turns patient conversations in local languages into structured clinical summaries that can be traced back to evidence. Every critical detail is verified by a human before it reaches a doctor, which helps close communication gaps.",
  uniqueFeatures: [
    "Multilingual Voice Capture: Records patient conversations and produces transcripts with English translations, using Gemini's native audio understanding.",
    "Structured Clinical Extraction: Sorts each detail into Stated, Not Mentioned or AI Interpretation, so facts are never mixed with guesses.",
    "Source-Phrase Traceability: Links every extracted fact to the exact phrase in the transcript it came from.",
    'Critical Negation Detection: Flags negations that change meaning, including Tamil words like "illa", for human confirmation.',
    "Human-in-the-Loop Verification: The health worker must verify the data before it is handed off to a doctor.",
    "Explainable Urgency Triage: A rule-based Python engine (same input, same result) classifies each case as HIGH, MEDIUM or LOW urgency, with clear reasons.",
    "Doctor Handoff Dashboard: Shows cases in priority order with summaries, transcripts, audio and supporting evidence.",
    "Trust Ledger: Keeps verified facts, uncertain details, confirmed negations and missing information in separate lists.",
  ],
  techStackDetail: [
    { label: "Frontend", items: "React, Vite, TypeScript, Tailwind CSS" },
    { label: "Backend", items: "Python, FastAPI, Uvicorn, Pydantic" },
    {
      label: "AI/ML",
      items: "Gemini Flash (multimodal audio), LLM-based structured extraction",
    },
    {
      label: "Processing",
      items: "Rule-based Python engine, JSON Schema validation",
    },
    { label: "Deployment", items: "Vercel (frontend), Render (backend)" },
  ],
};
