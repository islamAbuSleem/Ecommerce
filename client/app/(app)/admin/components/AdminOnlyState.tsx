import Link from "next/link";
import { useAuth } from "@/components/auth/AuthContext";
import { Icon } from "@/components/ui/components/Icon";
import {
  ADMIN_SCOPE_COPY,
  NEUTRAL_ADMIN_SCOPE_COPY,
  type AdminScopeCopy,
} from "../vendors/components/adminConfig";

export function AdminOnlyState() {
  const { user } = useAuth();
  const copy: AdminScopeCopy =
    (user?.role ? ADMIN_SCOPE_COPY[user.role] : undefined) ?? NEUTRAL_ADMIN_SCOPE_COPY;

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 pb-20 pt-16 sm:px-6">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-line bg-surface px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-accent-light text-accent">
          <Icon size="lg">shield_person</Icon>
        </span>
        <div>
          <h1 className="text-headline-md text-ink">{copy.title}</h1>
          <p className="mx-auto mt-2 max-w-md text-body-sm text-text-secondary">{copy.body}</p>
        </div>
        <Link
          href={user?.role === "seller" ? "/seller/dashboard" : "/products"}
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Icon size="sm">storefront</Icon>
          {user?.role === "seller" ? "Back to your studio" : "Back to the marketplace"}
        </Link>
      </div>
    </div>
  );
}
