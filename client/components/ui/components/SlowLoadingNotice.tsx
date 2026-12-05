"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/components/Icon";

export const SLOW_LOADING_MESSAGE =
  "Waking up the server, this can take up to a minute...";

/**
 * Renders nothing for the first 3 seconds, then a quiet status line. Mount it
 * only while a request is in flight so the timer resets on every attempt.
 */
export function SlowLoadingNotice({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <p
      role="status"
      aria-live="polite"
      className={`flex items-center gap-2 text-caption text-steel ${className}`}
    >
      <Icon size="sm" className="animate-spin">
        progress_activity
      </Icon>
      {SLOW_LOADING_MESSAGE}
    </p>
  );
}
