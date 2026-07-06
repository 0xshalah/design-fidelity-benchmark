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
        className="text-[36px] sm:text-[48px] font-medium leading-[1.1] text-ink"
        style={{ letterSpacing: "-1.44px" }}
      >
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 text-lg font-normal leading-[1.55] text-ink-mute">
          {subheadline}
        </p>
      )}
    </div>
  );
}
