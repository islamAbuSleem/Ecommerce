import Link from "next/link";
import { useAuth } from "@/components/auth/AuthContext";
import { Icon } from "@/components/ui/components/Icon";

const COPY: Record<string, { title: string; body: string }> = {
  admin: {
    title: "This area is for sellers",
    body: "You are signed in as a marketplace admin, so the seller workspace is hidden. Use the admin dashboard to review sellers and marketplace activity.",
  },
  buyer: {
    title: "This area is for sellers",
    body: "You are signed in as a buyer, so the seller workspace stays hidden. Register as a seller to list products and manage orders.",
  },
};

const FALLBACK = {
  title: "This area is for sellers",
  body: "Your account does not have seller access, so the seller workspace stays hidden. Register as a seller to list products and manage orders.",
};

export function SellerOnlyState() {
  const { user } = useAuth();
  const copy = (user?.role && COPY[user.role]) || FALLBACK;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-line bg-surface px-6 py-12 text-center sm:px-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-accent">
          <Icon size="lg">storefront</Icon>
        </span>
        <h1 className="font-display text-headline-md text-ink">{copy.title}</h1>
        <p className="max-w-md text-body-md text-text-secondary">{copy.body}</p>
        <Link
          href="/register"
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark"
        >
          <Icon size="sm">add_business</Icon>
          Register as a seller
        </Link>
        <Link
          href="/products"
          className="text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-accent-dark hover:underline"
        >
          Back to the marketplace
        </Link>
      </div>
    </div>
  );
}
