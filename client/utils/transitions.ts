import { LeadStatus } from "@/types";

const VALID_TRANSITIONS: Record<LeadStatus, LeadStatus[]> = {
  NEW: ["CONTACTED", "LOST"],
  CONTACTED: ["QUALIFIED", "LOST"],
  QUALIFIED: ["CONVERTED", "LOST"],
  CONVERTED: [],
  LOST: [],
};

export function getValidTransitions(status: LeadStatus): LeadStatus[] {
  return VALID_TRANSITIONS[status] || [];
}

export function isValidTransition(from: LeadStatus, to: LeadStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}

export function isTerminalStatus(status: LeadStatus): boolean {
  return status === "CONVERTED" || status === "LOST";
}

export function getCommonValidTransitions(statuses: LeadStatus[]): LeadStatus[] {
  if (statuses.length === 0) return [];
  
  const validSets = statuses.map((status) => new Set(getValidTransitions(status)));
  const common = validSets[0];
  
  for (let i = 1; i < validSets.length; i++) {
    const current = validSets[i];
    for (const item of common) {
      if (!current.has(item)) {
        common.delete(item);
      }
    }
  }
  
  return Array.from(common);
}
