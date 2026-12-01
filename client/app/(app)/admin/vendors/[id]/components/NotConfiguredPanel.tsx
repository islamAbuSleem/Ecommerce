import { Icon } from "@/components/ui/components/Icon";
import { UNAVAILABLE_SECTIONS } from "../../components/adminConfig";

export function NotConfiguredPanel() {
  return (
    <section
      className="rounded-xl border border-line bg-paper-warm/60 p-5"
      aria-labelledby="not-configured-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2
            id="not-configured-heading"
            className="flex items-center gap-2 text-headline-sm text-ink"
          >
            <Icon size="md" className="text-steel">
              tune
            </Icon>
            Not configured
          </h2>
          <p className="mt-0.5 text-caption text-text-secondary">
            Provider integrations Marketplace has not made yet.
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-line bg-surface px-2.5 py-0.5 text-caption text-steel">
          0 checks run
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {UNAVAILABLE_SECTIONS.map((section) => (
          <li
            key={section.title}
            className="flex items-start gap-3 rounded-lg border border-line-soft bg-surface p-3"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-paper-warm text-steel"
            >
              <Icon size="sm">{section.icon}</Icon>
            </span>
            <div className="min-w-0">
              <p className="text-label-md text-ink">{section.title}</p>
              <p className="mt-0.5 text-caption text-text-secondary">{section.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
