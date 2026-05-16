import { formatDistanceToNow, formatDate } from "date-fns";

/**
 * Format a date as relative time (e.g., "2 hours ago")
 * @param {string | Date} date
 * @returns {string}
 */
export function formatRelativeTime(date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

/**
 * Format a date as full date (e.g., "Jan 1, 2025")
 * @param {string | Date} date
 * @returns {string}
 */
export function formatFullDate(date) {
  return formatDate(new Date(date), "MMM d, yyyy");
}

/**
 * Get Tailwind CSS classes for a lead status
 * @param {string} status
 * @returns {string}
 */
export function getStatusColor(status) {
  const colors = {
    NEW: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    CONTACTED: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    QUALIFIED: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    CONVERTED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    LOST: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };
  return colors[status] || colors.NEW;
}

/**
 * Get emoji icon for a lead status
 * @param {string} status
 * @returns {string}
 */
export function getStatusIcon(status) {
  const icons = {
    NEW: "🆕",
    CONTACTED: "☎️",
    QUALIFIED: "✅",
    CONVERTED: "🎉",
    LOST: "❌",
  };
  return icons[status];
}
