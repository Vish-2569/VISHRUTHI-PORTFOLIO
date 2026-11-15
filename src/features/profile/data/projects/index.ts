import type { Project } from "../../types/projects";
import { crowdFlow } from "./crowd-flow";
import { inventoryPilotAI } from "./inventorypilot-ai";
import { medBalanceQ } from "./medbalance-q";
import { mediBridgeAI } from "./medibridge-ai";
import { talentLens } from "./talentlens";
import { testPulseAI } from "./testpulse-ai";
import { thadam } from "./thadam";

/** Every project, in the order the site lists them. */
export const PROJECTS: Project[] = [
  crowdFlow,
  medBalanceQ,
  thadam,
  mediBridgeAI,
  inventoryPilotAI,
  testPulseAI,
  talentLens,
];

/** Look up a project by its URL slug. */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
