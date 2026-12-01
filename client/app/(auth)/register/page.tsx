"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/components/Button";
import { Input } from "@/components/ui/components/Input";
import { AuthShell, type AuthMode } from "@/components/auth/components/AuthShell";
import { EmailField } from "@/components/auth/components/EmailField";
import { PasswordField } from "@/components/auth/components/PasswordField";
import { useAuth } from "@/components/auth/AuthContext";
import { authService } from "@/services/auth.service";
import { Icon } from "@/components/ui/components/Icon";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

const BRAND = {
  headline: "Open your Marketplace account.",
  subcopy:
    "Choose a buyer or seller account. Sellers are reviewed by an administrator before they can list products.",
};

const TITLES = {
  login: {
    title: "Sign in to Marketplace",
    subtitle: "Use your account to buy from approved sellers and review your orders.",
  },
  register: {
    title: "Create your account",
    subtitle: "Buy from approved sellers, or register as a seller to list products.",
  },
};

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string | string[] }>;
}) {
  const router = useRouter();
  const { refresh } = useAuth();
  const requestedMode = use(searchParams).mode;
  const [mode, setMode] = useState<AuthMode>(requestedMode === "login" ? "login" : "register");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "login") {
        await authService.login(email, password);
      } else {
        await authService.register({ fullName, email, password, role });
      }

      await refresh();
      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const helper =
    mode === "register" ? (
      <>
        Already have an account?{" "}
        <Link href="/login" className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
          Sign in
        </Link>
      </>
    ) : (
      <>
        New to Marketplace?{" "}
        <button
          type="button"
          onClick={() => setMode("register")}
          className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline"
        >
          Create an account
        </button>
      </>
    );

  return (
    <AuthShell mode={mode} onModeChange={setMode} brand={BRAND} titles={TITLES} helper={helper} apiUrl={API_URL}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-error bg-error-container px-3 py-2 text-sm text-error"
          >
            {error}
          </p>
        )}

        {mode === "register" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-ink" htmlFor="fullName">
              Full name
            </label>
            <Input
              id="fullName"
              type="text"
              placeholder="Alex Morgan"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>
        )}

        <EmailField
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
        />

        <PasswordField
          value={password}
          onChange={setPassword}
          placeholder="At least 8 characters"
          minLength={8}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          labelAction={
            <span className="text-caption text-text-secondary">At least 8 characters</span>
          }
        />

        {mode === "register" && (
          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-semibold text-ink">Account type</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                  role === "buyer"
                    ? "border-accent bg-accent-light"
                    : "border-line bg-surface hover:bg-surface-secondary"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="buyer"
                  checked={role === "buyer"}
                  onChange={() => setRole("buyer")}
                  className="mt-0.5 h-4 w-4 accent-accent"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">Buyer</span>
                  <span className="mt-0.5 block text-caption text-text-secondary">
                    Browse and purchase from sellers.
                  </span>
                </span>
              </label>
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                  role === "seller"
                    ? "border-accent bg-accent-light"
                    : "border-line bg-surface hover:bg-surface-secondary"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="seller"
                  checked={role === "seller"}
                  onChange={() => setRole("seller")}
                  className="mt-0.5 h-4 w-4 accent-accent"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">Seller</span>
                  <span className="mt-0.5 block text-caption text-text-secondary">
                    List and sell products after approval.
                  </span>
                </span>
              </label>
            </div>
            <p className="text-caption text-text-secondary">
              Seller accounts are reviewed by an administrator before products can be listed.
            </p>
          </fieldset>
        )}

        <Button
          type="submit"
          className="mt-2 w-full"
          disabled={loading}
          icon={loading ? undefined : "arrow_forward"}
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Icon size="sm" className="animate-spin">
                progress_activity
              </Icon>
              <span>{mode === "register" ? "Creating account..." : "Signing in..."}</span>
            </span>
          ) : (
            <span>{mode === "register" ? "Create account" : "Sign in"}</span>
          )}
        </Button>
      </form>
    </AuthShell>
  );
}
