import { cn } from "@/lib/utils";
import { statusLabels } from "@/lib/labels";

type StatusBadgeProps = {
  status: "NEW" | "CONTACTED" | "CLOSED";
};

const styles = {
  NEW: "bg-brand-100 text-brand-900",
  CONTACTED: "bg-sand-200 text-slate-800",
  CLOSED: "bg-slate-200 text-slate-700"
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        styles[status]
      )}
    >
      {statusLabels[status]}
    </span>
  );
}
