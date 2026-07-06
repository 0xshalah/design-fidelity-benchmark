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
    "inline-flex items-center justify-center font-normal rounded-full transition-all duration-150 active:scale-95";

  const variants = {
    primary: "bg-primary text-white hover:opacity-90",
    secondary:
      "bg-transparent text-primary border border-primary hover:bg-canvas-parchment",
    dark: "bg-ink text-white hover:opacity-90",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-[22px] py-[11px] text-[17px]",
    lg: "px-[28px] py-[14px] text-[18px] font-light",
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
