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
      } max-w-2xl mx-auto mb-12 ${className}`}
    >
      <h2 className="text-[24px] font-semibold leading-[1.25] text-ink -tracking-[0.15px]">
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-2 text-[14px] leading-[1.4] text-ink-mute">
          {subheadline}
        </p>
      )}
    </div>
  );
}
