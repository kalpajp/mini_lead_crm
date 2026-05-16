/**
 * @type {Object.<string, string[]>}
 */
const VALID_TRANSITIONS = {
  NEW: ["CONTACTED", "LOST"],
  CONTACTED: ["QUALIFIED", "LOST"],
  QUALIFIED: ["CONVERTED", "LOST"],
  CONVERTED: [],
  LOST: [],
};

/**
 * Get valid transitions for a lead status
 * @param {string} status - Current lead status
 * @returns {string[]} Array of valid next statuses
 */
export function getValidTransitions(status) {
  return VALID_TRANSITIONS[status] || [];
}

/**
 * Check if a transition from one status to another is valid
 * @param {string} from - Current status
 * @param {string} to - Target status
 * @returns {boolean}
 */
export function isValidTransition(from, to) {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false;
}

/**
 * Check if a status is terminal (cannot change)
 * @param {string} status
 * @returns {boolean}
 */
export function isTerminalStatus(status) {
  return status === "CONVERTED" || status === "LOST";
}

/**
 * Get transitions that are valid for ALL statuses in a list
 * @param {string[]} statuses
 * @returns {string[]} Common valid transitions
 */
export function getCommonValidTransitions(statuses) {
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
