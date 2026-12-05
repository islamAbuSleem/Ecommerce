import Link from "next/link";
import { Navbar } from "@/components/layout/components/Navbar";
import { Footer } from "@/components/layout/components/Footer";
import { Container } from "@/components/layout/components/Container";
import { Icon } from "@/components/ui/components/Icon";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center">
        <Container className="flex flex-col items-center py-20 text-center lg:py-28">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="xl">storefront</Icon>
          </span>
          <p className="mt-6 text-label-sm uppercase tracking-[0.12em] text-steel">404</p>
          <h1 className="mt-3 max-w-xl text-display-lg-mobile text-ink sm:text-display-lg">
            This aisle doesn&apos;t exist.
          </h1>
          <p className="mt-4 max-w-md text-body-md text-text-secondary">
            The page you&apos;re looking for may have moved, or the link was mistyped. Head back to
            the directory and keep browsing.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Icon size="sm">arrow_back</Icon>
              Back to home
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Browse the catalog
              <Icon size="sm">arrow_forward</Icon>
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
