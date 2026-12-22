export function SectionBadge({
  label,
  icon: Icon,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#dce8f8] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0264E2] shadow-[0_2px_10px_-4px_rgba(2,100,226,0.18)]">
      {Icon ? (
        <Icon className="h-3.5 w-3.5 text-[#00AFFF]" />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
      )}
      {label}
    </span>
  );
}
