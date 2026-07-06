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
      <h2
        className="text-[32px] sm:text-[48px] font-light leading-[1.1] -tracking-[0.02em] text-ink"
        style={{ letterSpacing: "-0.96px" }}
      >
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 text-lg font-light leading-[1.4] text-ink-secondary">
          {subheadline}
        </p>
      )}
    </div>
  );
}
