import { Icon } from "@/components/ui/components/Icon";

type Props = {
  label?: string;
  error?: string;
  icon?: string;
  iconPosition?: "left" | "right";
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Input({
  label,
  error,
  icon,
  iconPosition = "left",
  className = "",
  id,
  ...rest
}: Props) {
  const hasLeftIcon = icon && iconPosition === "left";
  const hasRightContent = icon && iconPosition === "right";
  const errorId = id ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-label-sm text-text-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error && errorId ? errorId : undefined}
          className={`h-11 w-full rounded-lg border border-line bg-surface text-body-md text-ink placeholder:text-text-muted transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 ${hasLeftIcon ? "pl-10" : "px-3.5"} ${hasRightContent ? "pr-10" : "pr-3.5"} ${className}`}
          {...rest}
        />
        {icon && iconPosition === "left" && (
          <Icon
            size="md"
            className="text-outline absolute left-3 top-2.5 pointer-events-none select-none"
          >
            {icon}
          </Icon>
        )}
        {icon && iconPosition === "right" && (
          <Icon
            size="md"
            className="text-text-secondary absolute right-3 top-2.5 pointer-events-none select-none"
          >
            {icon}
          </Icon>
        )}
      </div>
      {error && (
        <span id={errorId} role="alert" className="text-xs text-error">
          {error}
        </span>
      )}
    </div>
  );
}
