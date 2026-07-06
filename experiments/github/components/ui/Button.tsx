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
    "inline-flex items-center justify-center font-medium transition-colors duration-150";

  const variants = {
    primary:
      "bg-primary text-ink-inverse border border-primary hover:bg-primary-hover active:bg-primary-active",
    secondary:
      "bg-canvas text-ink border border-hairline hover:bg-canvas-soft hover:border-hairline-strong",
    dark: "bg-ink text-ink-inverse hover:opacity-90",
  };

  const sizes = {
    sm: "text-sm px-3 py-1 rounded-md",
    md: "text-sm px-4 py-[6px] rounded-md",
    lg: "text-base px-6 py-[10px] rounded-md",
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
