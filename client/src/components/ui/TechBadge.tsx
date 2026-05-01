type TechBadgeProps = {
  label: string;
};

export function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="rounded-full border border-cyan-300/14 bg-slate-950/70 px-3 py-1 text-sm text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      {label}
    </span>
  );
}
