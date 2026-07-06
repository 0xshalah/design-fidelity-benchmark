interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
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
    "inline-flex items-center justify-center font-medium rounded-[6px] transition-all duration-150";

  const variants = {
    primary: "bg-primary text-on-primary hover:bg-primary-deep",
    secondary:
      "bg-canvas text-ink border border-hairline-strong hover:bg-canvas-soft",
    dark: "bg-canvas-night text-on-dark hover:opacity-90",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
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
