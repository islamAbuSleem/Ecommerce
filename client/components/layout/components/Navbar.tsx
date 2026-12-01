"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/AuthContext";
import { useCart } from "@/components/cart/CartContext";
import { Container } from "@/components/layout/components/Container";
import { QuickSearchBar } from "@/components/layout/components/QuickSearchBar";
import { Icon } from "@/components/ui/components/Icon";

type NavItem = {
  href: string;
  label: string;
  auth?: boolean;
  roles?: string[];
};

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders", auth: true },
  { href: "/seller/dashboard", label: "Dashboard", roles: ["seller", "admin"] },
  { href: "/profile", label: "Profile", auth: true },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleItems = navItems.filter((item) => {
    if (item.roles) {
      return !!user && item.roles.includes(user.role);
    }
    return item.auth ? !!user : true;
  });

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="border-b border-line bg-paper-bright">
      <Container className="flex h-16 items-center gap-4">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-accent text-paper-bright">
            <Icon size="sm">local_mall</Icon>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Marketplace
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {visibleItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-medium whitespace-nowrap transition-colors ${
                isActive(item.href)
                  ? "text-accent"
                  : "text-text-secondary hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-0 flex-1 justify-end lg:flex">
          <QuickSearchBar className="max-w-[13rem] xl:max-w-xs" />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-0">
          <Link
            href="/checkout"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:bg-surface-secondary"
          >
            <Icon size="md">shopping_bag</Icon>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-paper-bright">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>

          {user ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="hidden min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-ink sm:inline-flex"
            >
              Sign out
            </button>
          ) : (
            !loading && (
              <Link
                href="/login"
                className="hidden min-h-11 items-center rounded-md bg-ink px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent sm:inline-flex"
              >
                Sign in
              </Link>
            )
          )}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink lg:hidden"
          >
            <Icon size="md">{menuOpen ? "close" : "menu"}</Icon>
          </button>
        </div>
      </Container>

      <div className="border-t border-line lg:hidden">
        <Container className="py-2.5">
          <QuickSearchBar />
        </Container>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper-bright lg:hidden"
        >
          <Container className="flex flex-col py-3">
            {visibleItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-11 items-center border-b border-line-soft py-3 text-sm font-medium last:border-0 ${
                  isActive(item.href) ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void logout();
                }}
                className="min-h-11 py-3 text-left text-sm font-medium text-ink"
              >
                Sign out
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center py-3 text-sm font-medium text-accent"
              >
                Sign in
              </Link>
            )}
          </Container>
        </nav>
      )}
    </header>
  );
}
