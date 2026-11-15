import type { Project } from "../../types/projects";

// Featured Project 6: TestPulse-AI (in progress)
export const testPulseAI: Project = {
  id: "testpulse-ai",
  slug: "testpulse-ai",
  image: "/images/projects/testpulse-ai.webp",
  title:
    "TestPulse-AI - AI-Powered CI/CD Intelligence & Testing Analytics Platform",
  period: {
    start: "11.2026", // TODO: confirm project start date (no end date = in progress)
  },
  link: "https://github.com/Vish-2569/TestPulse-AI",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "React",
    "FastAPI",
    "PostgreSQL",
    "GitHub Actions",
    "Gemini",
    "Scikit-learn",
  ],
  summary: "AI CI/CD Intelligence & Testing Analytics Platform",
  description: `A CI/CD intelligence platform that pulls repository and workflow data into one place. It turns raw GitHub Actions runs into testing insights, so teams can see why builds fail, spot flaky or recurring failures, and fix problems faster.`,
  isExpanded: false,
  intro:
    "A CI/CD intelligence platform that pulls repository and workflow data into one place. It turns raw GitHub Actions runs into testing insights, so teams can see why builds fail, spot flaky or recurring failures, and fix problems faster.",
  uniqueFeatures: [
    "GitHub Repository Integration: Connects to GitHub repositories to collect code and workflow activity.",
    "CI/CD Workflow Monitoring: Tracks GitHub Actions runs as they happen, including status, duration and trigger.",
    "Workflow Analytics: Brings pass/fail rates, run times and performance trends together in one place.",
    "Test Execution Intelligence: Organises test results so execution patterns and flaky tests are easy to spot.",
    "AI Failure Analysis: Reads failure logs to summarise the likely root cause of each failed run.",
    "Recurring Issue Detection: Groups similar failures across repositories to surface problems that keep coming back.",
    "Unified Dashboard: One view of repository health, workflow activity and testing insights.",
  ],
  techStackDetail: [
    {
      label: "Frontend",
      items: "React, TypeScript, Vite, Tailwind CSS, Recharts",
    },
    { label: "Backend", items: "Python, FastAPI, PostgreSQL" },
    {
      label: "AI/ML",
      items:
        "Gemini API (log summarisation & root-cause analysis), Scikit-learn (failure clustering)",
    },
    {
      label: "Integration",
      items: "GitHub REST API, GitHub Actions, Webhooks",
    },
    { label: "Status", items: "In Progress" },
  ],
};
