interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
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
    "inline-flex items-center justify-center font-medium rounded-[9999px] transition-colors duration-150 leading-none";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary:
      "bg-surface-glass text-ink hover:bg-surface-strong",
    ghost:
      "bg-transparent text-ink hover:bg-surface-glass",
  };

  const sizes = {
    sm: "px-3 py-1 text-[12px]",
    md: "px-3 py-1 text-[13px]",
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
