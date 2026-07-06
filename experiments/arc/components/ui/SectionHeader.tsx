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
        className="text-[32px] sm:text-[40px] font-normal leading-[1.12] text-ink font-display"
        style={{ letterSpacing: "-0.02em" }}
      >
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 text-[17px] font-normal leading-[1.6] text-ink-secondary">
          {subheadline}
        </p>
      )}
    </div>
  );
}
