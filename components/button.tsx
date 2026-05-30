import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "light";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-secondary",
  secondary:
    "bg-transparent text-on-surface hover:bg-on-surface hover:text-background",
  light: "bg-background text-on-surface hover:bg-surface-container-highest",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center border-2 border-on-surface px-6 py-3 font-mono text-[12px] uppercase tracking-[0.18em] leading-none transition-colors ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
