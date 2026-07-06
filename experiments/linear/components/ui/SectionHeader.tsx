interface SectionHeaderProps {
  headline: string;
  subheadline?: string;
  className?: string;
}

export function SectionHeader({
  headline,
  subheadline,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`text-center max-w-2xl mx-auto mb-16 ${className}`}>
      <h2 className="text-[36px] font-semibold leading-[1.2] -tracking-[0.01em] text-text-primary">
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 text-[20px] leading-[1.5] text-text-secondary">
          {subheadline}
        </p>
      )}
    </div>
  );
}
