import type { AuthMode } from "./AuthShell";

const MODES: { id: AuthMode; label: string }[] = [
  { id: "login", label: "Sign in" },
  { id: "register", label: "Create account" },
];

export function AuthTabs({ mode, onModeChange }: { mode: AuthMode; onModeChange: (mode: AuthMode) => void }) {
  return (
    <div
      className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-paper-warm p-1"
      role="group"
      aria-label="Account access"
    >
      {MODES.map(({ id, label }) => {
        const active = mode === id;
        return (
          <button
            key={id}
            aria-pressed={active}
            className={`inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active
                ? "bg-surface text-accent"
                : "text-text-secondary hover:text-ink"
            }`}
            onClick={() => onModeChange(id)}
            type="button"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
