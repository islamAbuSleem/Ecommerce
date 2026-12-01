"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { ApiError } from "@/services/api";
import {
  adminService,
  type AdminApplicationFilter,
  type SellerApplicationList,
} from "@/services/admin.service";
import { APPLICATION_FILTERS, formatCount, listError } from "./adminConfig";
import { AdminVendorsHeader } from "./AdminVendorsHeader";
import { ApplicationRow } from "./ApplicationRow";
import { ApplicationStatusFilter } from "./ApplicationStatusFilter";
import { ApplicationTable } from "./ApplicationTable";
import { VendorsSkeleton } from "./VendorsSkeleton";

const EMPTY_LIST: SellerApplicationList = { items: [], total: 0 };

export function AdminVendorsView() {
  const [filter, setFilter] = useState<AdminApplicationFilter>("pending");
  const [list, setList] = useState<SellerApplicationList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    adminService
      .sellerApplications(filter)
      .then((next) => {
        if (cancelled) return;
        setList(next);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[admin/vendors]", err);
        setList(null);
        setError(listError(err instanceof ApiError ? err.status : undefined));
      });

    return () => {
      cancelled = true;
    };
  }, [filter, retryKey]);

  const changeFilter = (next: AdminApplicationFilter) => {
    setError(null);
    // Drop the previous filter's rows so we never show one filter's data under
    // another filter's active pill, and so a re-click of the active pill while
    // the request is in error can retry instead of wedging on the skeleton.
    setList(null);
    if (next !== filter) setFilter(next);
    else setRetryKey((key) => key + 1);
  };

  if (!list && !error) {
    return (
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <AdminVendorsHeader total={0} filterLabel="Loading" />
        <div className="mt-6">
          <VendorsSkeleton />
        </div>
      </div>
    );
  }

  const data = list ?? EMPTY_LIST;
  const filterLabel = APPLICATION_FILTERS.find((entry) => entry.id === filter)?.label ?? "All";

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
      <AdminVendorsHeader total={data.total} filterLabel={filterLabel} />

      <section
        className="mt-6 overflow-hidden rounded-xl border border-line bg-surface"
        aria-label="Seller application queue"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
          <h2 className="text-headline-sm text-ink">Review queue</h2>
          <span className="text-caption text-steel">
            {formatCount(data.total, "application", "applications")} in this view
          </span>
        </div>

        <div className="border-b border-line px-5 py-4">
          <p className="max-w-3xl text-body-sm text-text-secondary">
            Applications come from the register form. Every decision is written to the
            applicant&apos;s account and opens or closes their seller dashboard.
          </p>
          <div className="mt-4">
            <ApplicationStatusFilter
              value={filter}
              onChange={changeFilter}
              disabled={!list}
            />
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 px-5 py-12 text-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
              <Icon size="lg">error</Icon>
            </span>
            <p className="text-headline-sm text-ink">Queue unavailable</p>
            <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
            <Button
              type="button"
              variant="primary"
              className="mt-1"
              onClick={() => setRetryKey((key) => key + 1)}
            >
              Try again
            </Button>
          </div>
        ) : data.items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
              <Icon size="lg">task_alt</Icon>
            </span>
            <p className="text-headline-sm text-ink">Nothing to review</p>
            <p className="max-w-sm text-body-sm text-text-secondary">
              {filter === "pending"
                ? "No applications are waiting on a decision right now."
                : "No applications in this status. Try another filter."}
            </p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line-soft lg:hidden">
              {data.items.map((application) => (
                <ApplicationRow key={application.id} application={application} />
              ))}
            </ul>
            <div className="hidden lg:block">
              <ApplicationTable applications={data.items} />
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper-warm/50 px-5 py-3">
          <span className="text-caption text-steel">
            {error
              ? "Showing nothing"
              : formatCount(data.total, "application", "applications")}
          </span>
          <span className="text-caption text-steel">
            Outreach email is not sent from Marketplace yet
          </span>
        </div>
      </section>
    </div>
  );
}
