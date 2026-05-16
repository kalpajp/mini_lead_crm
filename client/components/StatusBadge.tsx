import { LeadStatus } from "@/types";
import { getStatusColor, getStatusIcon } from "@/utils/formatting";

interface StatusBadgeProps {
  status: LeadStatus;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const colorClass = getStatusColor(status);
  const icon = getStatusIcon(status);

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${colorClass} ${className}`}>
      <span>{icon}</span>
      {status}
    </span>
  );
}
