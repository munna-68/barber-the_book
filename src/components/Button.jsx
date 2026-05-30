import { Link } from "react-router-dom";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:bg-secondary",
  secondary:
    "bg-transparent text-on-surface hover:bg-on-surface hover:text-background",
  light: "bg-background text-on-surface hover:bg-surface-container-highest",
};

export default function Button({
  to,
  children,
  variant = "primary",
  className = "",
  type = "link",
  onClick,
}) {
  const classes = `inline-flex items-center justify-center border-2 border-on-surface px-6 py-3 font-mono text-[12px] uppercase tracking-[0.18em] leading-none transition-colors ${variantClasses[variant]} ${className}`;

  if (type === "button") {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  );
}
