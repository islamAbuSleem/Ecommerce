import { Icon } from "@/components/ui/components/Icon";

type Props = {
  id: string;
  icon: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

export function FormSection({ id, icon, title, description, aside, children }: Props) {
  return (
    <section id={id} className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-headline-sm text-ink">
            <Icon size="sm" className="text-accent">
              {icon}
            </Icon>
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-body-sm text-text-secondary">{description}</p>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
