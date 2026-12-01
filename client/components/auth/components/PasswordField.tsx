"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/components/Icon";

type Props = {
  id?: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
  autoComplete?: string;
  labelAction?: React.ReactNode;
};

export function PasswordField({
  id = "password",
  label = "Password",
  placeholder = "At least 8 characters",
  value,
  onChange,
  minLength,
  autoComplete,
  labelAction,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-ink" htmlFor={id}>
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          className="h-11 w-full rounded-lg border border-line bg-surface px-3.5 pr-11 text-body-md text-ink placeholder:text-text-muted transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20"
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-surface-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
        >
          <Icon size="md">{showPassword ? "visibility_off" : "visibility"}</Icon>
        </button>
      </div>
    </div>
  );
}
