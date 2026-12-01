import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import { AuthCard } from "./AuthCard";
import { BrandPanel } from "./BrandPanel";
import { AuthTabs } from "./AuthTabs";
import { SocialButtons } from "./SocialButtons";
import { AuthDivider } from "./AuthDivider";
import { ArtisanBanner } from "./ArtisanBanner";
import { EncryptionNote } from "./EncryptionNote";

export type AuthMode = "login" | "register";

export type BrandCopy = {
  headline: string;
  subcopy: string;
  quote?: string;
  name?: string;
  shop?: string;
};

export type ModeCopy = {
  title: string;
  subtitle: string;
};

type AuthShellProps = {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  brand: BrandCopy;
  titles: Record<AuthMode, ModeCopy>;
  helper: React.ReactNode;
  apiUrl: string;
  children: React.ReactNode;
};

export function AuthShell({ mode, onModeChange, brand, titles, helper, apiUrl, children }: AuthShellProps) {
  const copy = titles[mode];

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-line bg-paper-bright">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-h-11 items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-accent text-paper-bright">
              <Icon size="sm">local_mall</Icon>
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              Marketplace
            </span>
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-ink"
          >
            Browse the catalog
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <AuthCard layout="split" brandPanel={<BrandPanel brand={brand} />}>
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-headline-lg text-ink">{copy.title}</h1>
            <p className="text-body-md text-text-secondary">{copy.subtitle}</p>
          </div>

          <div className="mt-6">
            <AuthTabs mode={mode} onModeChange={onModeChange} />
          </div>

          <div className="mt-6">
            <SocialButtons apiUrl={apiUrl} />
          </div>

          <div className="my-6">
            <AuthDivider />
          </div>

          {children}

          <p className="mt-6 text-center text-body-sm text-text-secondary">{helper}</p>

          <div className="mt-6">
            <ArtisanBanner />
          </div>
          <EncryptionNote />
        </AuthCard>
      </main>

      <footer className="border-t border-line bg-paper-bright">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-1 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-body-sm text-text-secondary">
            Multi-vendor commerce, clearly presented.
          </p>
          <p className="text-caption text-text-muted">
            © {new Date().getFullYear()} Marketplace. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
