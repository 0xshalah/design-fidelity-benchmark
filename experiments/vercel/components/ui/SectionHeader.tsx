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
        className="text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-ink"
        style={{ letterSpacing: "-0.8px" }}
      >
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 text-lg leading-[1.6] text-ink-secondary">
          {subheadline}
        </p>
      )}
    </div>
  );
}
