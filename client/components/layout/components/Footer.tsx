import Link from "next/link";
import { Container } from "@/components/layout/components/Container";
import { Icon } from "@/components/ui/components/Icon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-bright">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-paper-bright">
            <Icon size="sm">local_mall</Icon>
          </span>
          <span className="font-display text-lg font-semibold text-ink">
            Marketplace
          </span>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-5">
          <Link
            href="/"
            className="text-body-sm font-medium text-text-secondary transition-colors hover:text-ink"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-body-sm font-medium text-text-secondary transition-colors hover:text-ink"
          >
            Products
          </Link>
        </nav>
        <div className="flex flex-col gap-1 sm:items-end">
          <p className="text-body-sm text-text-secondary">
            Multi-vendor commerce, clearly presented.
          </p>
          <p className="text-caption text-text-muted">
            © {new Date().getFullYear()} Marketplace. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
