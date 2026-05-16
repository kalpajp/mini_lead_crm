import { getStatusColor, getStatusIcon } from "@/utils/formatting";

export function StatusBadge({ status, className = "" }) {
  const colorClass = getStatusColor(status);
  const icon = getStatusIcon(status);

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${colorClass} ${className}`}>
      <span>{icon}</span>
      {status}
    </span>
  );
}
