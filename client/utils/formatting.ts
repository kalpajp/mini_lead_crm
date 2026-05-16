import { formatDistanceToNow, formatDate } from "date-fns";
import { LeadStatus } from "@/types";

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatFullDate(date: string | Date): string {
  return formatDate(new Date(date), "MMM d, yyyy");
}

export function getStatusColor(status: LeadStatus): string {
  const colors: Record<LeadStatus, string> = {
    NEW: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    CONTACTED: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    QUALIFIED: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    CONVERTED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    LOST: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };
  return colors[status] || colors.NEW;
}

export function getStatusIcon(status: LeadStatus): string {
  const icons: Record<LeadStatus, string> = {
    NEW: "🆕",
    CONTACTED: "☎️",
    QUALIFIED: "✅",
    CONVERTED: "🎉",
    LOST: "❌",
  };
  return icons[status];
}
