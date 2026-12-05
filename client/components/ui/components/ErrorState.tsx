"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/components/Icon";
import { Button } from "@/components/ui/components/Button";
import { SLOW_LOADING_MESSAGE } from "@/components/ui/components/SlowLoadingNotice";

export const SERVER_WAKING_UP_MESSAGE = SLOW_LOADING_MESSAGE;

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function ErrorState({
  title = "We couldn't load this content",
  message,
  onRetry,
  retryLabel = "Try again",
}: ErrorStateProps) {
  const [wakingUp, setWakingUp] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setWakingUp(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-paper-bright p-10 text-center">
      <Icon size="xl" className="text-steel">
        error
      </Icon>
      <p className="text-headline-sm text-ink">{wakingUp ? "This is taking longer than usual" : title}</p>
      <p className="text-body-sm text-text-secondary">
        {wakingUp ? SERVER_WAKING_UP_MESSAGE : message ?? "Please try again in a moment."}
      </p>
      {onRetry ? (
        <Button variant="primary" icon="refresh" onClick={onRetry} className="mt-1">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}
