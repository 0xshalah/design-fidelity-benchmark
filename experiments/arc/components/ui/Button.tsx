interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-[12px] transition-all duration-200";

  const variants = {
    primary:
      "bg-primary text-on-primary hover:bg-primary-hover shadow-[0_4px_16px_rgba(49,57,251,0.30)] hover:shadow-[0_8px_24px_rgba(49,57,251,0.40)] hover:scale-[1.02] active:scale-[0.97]",
    secondary:
      "bg-canvas-white text-ink border border-hairline hover:bg-canvas shadow-[0_1px_3px_rgba(0,0,0,0.06)]",
    ghost:
      "bg-transparent text-primary hover:bg-primary-bg-subdued",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}
