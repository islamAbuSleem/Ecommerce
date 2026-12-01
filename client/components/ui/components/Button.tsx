import { Icon } from "@/components/ui/components/Icon";

type Variant = "primary" | "secondary" | "ghost" | "social";

type Props = {
  variant?: Variant;
  icon?: string;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-paper-bright hover:bg-accent-dark shadow-card",
  secondary:
    "border border-line bg-surface text-ink hover:bg-surface-secondary",
  ghost:
    "bg-transparent text-text-secondary hover:bg-surface-secondary hover:text-ink",
  social:
    "border border-line bg-surface text-ink hover:bg-surface-secondary shadow-card",
};

export function Button({
  variant = "primary",
  icon,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon && (
        <Icon size={variant === "social" ? "sm" : "md"}>
          {icon}
        </Icon>
      )}
    </button>
  );
}
