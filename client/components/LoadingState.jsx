import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState({ rows = 5, className = "" }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 p-4 border rounded-lg">
          <Skeleton className="w-4 h-4 rounded" />
          <Skeleton className="flex-1 h-4" />
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-32 h-4" />
        </div>
      ))}
    </div>
  );
}
