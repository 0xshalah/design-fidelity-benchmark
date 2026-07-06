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
        className="text-[34px] sm:text-[40px] font-semibold leading-[1.1] text-ink"
        style={{ letterSpacing: "-0.374px" }}
      >
        {headline}
      </h2>
      {subheadline && (
        <p
          className="mt-4 text-[17px] leading-[1.47] text-ink-muted-80"
          style={{ letterSpacing: "-0.374px" }}
        >
          {subheadline}
        </p>
      )}
    </div>
  );
}
