interface SectionHeaderProps {
  headline: string;
  subheadline?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  headline,
  subheadline,
  className = "",
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={`${
        align === "center" ? "text-center" : "text-left"
      } max-w-2xl mx-auto mb-16 ${className}`}
    >
      <h2 className="text-[32px] font-bold leading-tight tracking-tight text-ink">
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-3 text-base leading-relaxed text-ink-subtle">
          {subheadline}
        </p>
      )}
    </div>
  );
}
