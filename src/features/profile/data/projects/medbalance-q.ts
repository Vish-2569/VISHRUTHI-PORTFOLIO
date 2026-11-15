import type { Project } from "../../types/projects";

// Featured Project 2: MedBalance-Q
export const medBalanceQ: Project = {
  id: "medbalance-q",
  slug: "medbalance-q",
  image: "/images/projects/medbalance-q.webp",
  title:
    "MedBalance-Q - Quantum-Assisted, Expiry-Aware Essential Medicine Redistribution Platform",
  period: {
    start: "10.2026", // TODO: confirm project date
  },
  link: "https://github.com/Vish-2569/MedBalance-Q",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: ["Python", "FastAPI", "Streamlit", "Gemini", "QpiAI", "QUBO", "QAOA"],
  summary: "Quantum-Assisted Medicine Redistribution Platform",
  description: `A medicine redistribution platform that cuts wastage and prevents shortages across healthcare facilities. It looks at inventory, demand, expiry dates and reserve requirements to find surplus stock that can be moved. It then recommends transfers that get each medicine used before it expires.`,
  isExpanded: false,
  intro:
    "A medicine redistribution platform that cuts wastage and prevents shortages across healthcare facilities. It looks at inventory, demand, expiry dates and reserve requirements to find surplus stock that can be moved. It then recommends transfers that get each medicine used before it expires.",
  uniqueFeatures: [
    "Multi-Facility Inventory Monitoring: Tracks quantities, batches, expiry dates and availability across facilities.",
    "AI Report Extraction: Gemini pulls structured inventory data from uploaded reports, and the output is checked against a schema.",
    "Expiry-Aware Surplus Detection: Finds stock that can be transferred without breaking each facility's minimum reserve.",
    "FEFO Allocation: First Expiry, First Out logic sends the soonest-to-expire medicines first.",
    "Demand-Aware Redistribution: Transfers stock only when the receiving facility can use it before it expires.",
    "Quantum-Assisted Optimisation: Models redistribution as a QUBO problem and solves it with QpiAI quantum optimisation.",
    "Constraint Validation: Checks every proposed transfer against eligibility and inventory rules, so invalid allocations are blocked.",
    "Regret Ledger: Records the alternative allocations that were not chosen and highlights the top ones for review.",
    "Transfer Explanations: Explains in plain language why each transfer was recommended.",
    "Scenario Replay: Runs a 4-week simulation comparing outcomes against greedy and no-action strategies.",
  ],
  techStackDetail: [
    { label: "Frontend", items: "Streamlit" },
    { label: "Backend", items: "Python 3.11+, FastAPI, Pydantic" },
    {
      label: "AI/ML",
      items: "Google Gemini (report extraction & transfer explanations)",
    },
    { label: "Optimisation", items: "QpiAI Quantum, QpiAI Opt, QUBO, QAOA" },
    {
      label: "Validation",
      items: "Constraint and schema-based data validation",
    },
    { label: "Infrastructure", items: "Docker" },
  ],
};
