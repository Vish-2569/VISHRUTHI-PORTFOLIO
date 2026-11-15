import type { Project } from "../../types/projects";

// Featured Project 5: InventoryPilot-AI
export const inventoryPilotAI: Project = {
  id: "inventorypilot-ai",
  slug: "inventorypilot-ai",
  image: "/images/projects/inventorypilot-ai.webp",
  title:
    "InventoryPilot-AI - AI-Powered Inventory Intelligence & Demand Forecasting Platform",
  period: {
    start: "07.2026", // TODO: confirm project date
  },
  link: "https://github.com/Vish-2569/InventoryPilot--AI",
  // liveLink: "https://...", // TODO: add your live demo link; until then the demo button shows "Demo coming soon"
  skills: [
    "Python",
    "React",
    "FastAPI",
    "PostgreSQL",
    "LightGBM",
    "LangChain",
    "Groq",
  ],
  summary: "AI Inventory Intelligence & Demand Forecasting Platform",
  description: `An inventory intelligence platform that forecasts product demand and recommends when and how much to restock, based on data. It helps businesses avoid overstocking and stockouts, plan reorders better and spend procurement budgets where they matter most.`,
  isExpanded: false,
  intro:
    "An inventory intelligence platform that forecasts product demand and recommends when and how much to restock, based on data. It helps businesses avoid overstocking and stockouts, plan reorders better and spend procurement budgets where they matter most.",
  uniqueFeatures: [
    "Multi-Horizon Demand Forecasting: LightGBM predicts demand for the next 30, 60 and 90 days.",
    "Dynamic Safety Stock: Calculates buffer stock from how much demand varies, how much supplier delivery times vary, and the target service level.",
    "Stock Risk Analysis: Flags products at risk of running out or being overstocked.",
    "Smart Reorder Recommendations: Suggests how much to reorder, using projected stock levels and the calculated safety stock.",
    "Budget-Constrained Procurement: Puts critical products first when the procurement budget is limited.",
    "AI-Generated Explanations: LangChain with LLMs served on Groq explains every forecast and recommendation in plain language.",
    "Role-Based Access Control: Separate access for Admin, Inventory Manager and Warehouse Staff.",
    "Inventory Analytics Dashboard: Forecasts, stock risks and procurement recommendations in one view.",
  ],
  techStackDetail: [
    { label: "Frontend", items: "React, TypeScript, Tailwind CSS, Recharts" },
    {
      label: "Backend",
      items: "Python, FastAPI, PostgreSQL, JWT authentication",
    },
    { label: "AI/ML", items: "LightGBM, Scikit-learn, Pandas, NumPy" },
    { label: "AI Integration", items: "LangChain, Groq (Llama models)" },
    {
      label: "Access Control",
      items: "RBAC (Admin, Inventory Manager, Warehouse Staff)",
    },
  ],
};
