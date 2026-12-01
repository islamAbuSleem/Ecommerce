type SocialButtonProps = {
  children: React.ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function SocialButton({ children, className = "", ...rest }: SocialButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
      type="button"
      {...rest}
    >
      {children}
    </button>
  );
}
