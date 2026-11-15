import type { Project } from "../../types/projects";

// Featured Project 7: TalentLens
export const talentLens: Project = {
  id: "talentlens",
  slug: "talentlens",
  image: "/images/projects/talentlens.webp",
  title: "TalentLens - AI-Powered Talent Decision Intelligence OS",
  period: {
    start: "10.2026", // TODO: confirm project date
  },
  link: "https://github.com/Vish-2569/talentlens",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "React",
    "FastAPI",
    "PostgreSQL",
    "Gemini",
    "Embeddings",
    "Pandas",
  ],
  summary: "AI Talent Decision Intelligence OS",
  description: `A workforce planning platform that checks internal and external talent before an organisation decides to hire. It combines scattered workforce data to find internal candidates, evaluate contractors and read the talent market. It then recommends the best strategy: Build, Buy, Borrow, Automate or Relocate.`,
  isExpanded: false,
  intro:
    "A workforce planning platform that checks internal and external talent before an organisation decides to hire. It combines scattered workforce data to find internal candidates, evaluate contractors and read the talent market. It then recommends the best strategy: Build, Buy, Borrow, Automate or Relocate.",
  uniqueFeatures: [
    "Multi-Source Talent Intelligence: Combines data from ATS, HRIS, VMS/MSP, staffing suppliers, job boards and market sources.",
    "Role & Skill Normalisation: Standardises job titles and skills across sources so talent can be matched consistently.",
    "Internal Talent Matching: Finds existing employees with relevant skills and shows how they could grow into the role.",
    "Contractor Intelligence: Evaluates available contingent workers and spots contractor-to-employee conversion opportunities.",
    "Talent Market Analysis: Estimates talent availability, time-to-fill and salary ranges by role and location.",
    "Compensation & Location Comparison: Compares market pay, location-based cost differences and remote talent pools.",
    "5-Strategy Recommendation Engine: Scores Build, Buy, Borrow, Automate and Relocate against each other.",
    "Explainable Decision Support: Backs each recommendation with evidence and alternatives, so humans make the final call.",
  ],
  techStackDetail: [
    { label: "Frontend", items: "React, TypeScript, Tailwind CSS, Recharts" },
    { label: "Backend", items: "Python, FastAPI, Pydantic, PostgreSQL" },
    {
      label: "AI/ML",
      items:
        "Gemini API (role/skill normalisation & reasoning), Sentence-Transformers (semantic skill matching)",
    },
    { label: "Data Processing", items: "Pandas, NumPy" },
    {
      label: "Data Sources",
      items:
        "Simulated ATS, HRIS, VMS/MSP, contractor, job-board and market datasets",
    },
  ],
};
