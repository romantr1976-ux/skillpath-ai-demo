import { cn } from "@/lib/utils";

type ProgressProps = {
  value: number;
  className?: string;
};

export function Progress({ value, className }: ProgressProps) {
  const normalized = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("h-2.5 overflow-hidden rounded-full bg-slate-200", className)} aria-label={`${normalized}%`}>
      <div className="h-full rounded-full bg-brand-emerald" style={{ width: `${normalized}%` }} />
    </div>
  );
}

