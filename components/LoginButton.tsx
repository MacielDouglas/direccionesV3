"use client";

import { signIn } from "@/lib/auth-client";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

function GoogleIconWhite({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
      <path
        fill="currentColor"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="currentColor"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="currentColor"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
      />
      <path
        fill="currentColor"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

export default function LoginButton() {
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") ?? "/";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const { t } = useI18n();

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    setError(false);
    try {
      await signIn(next);
    } catch {
      setError(true);
      setLoading(false);
      toast.error(t.login.loginError);
    }
  };

  const handleRetry = () => {
    setError(false);
    handleClick();
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        aria-busy={loading}
        className="press flex h-[60px] w-full items-center gap-3 rounded-full bg-primary px-4 text-left text-[16px] font-bold tracking-[-0.015em] text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-background disabled:opacity-80"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-foreground/10">
          {loading ? (
            <Loader2 className="size-5 animate-spin text-primary-foreground" aria-hidden="true" />
          ) : (
            <GoogleIconWhite className="size-[22px] text-primary-foreground" />
          )}
        </span>

        <span className="min-w-0 flex-1 truncate text-center">
          {loading ? t.login.signingIn : t.login.loginWithGoogle}
        </span>
      </button>

      {error && (
        <button
          type="button"
          onClick={handleRetry}
          className="press mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Loader2 className="size-4" aria-hidden="true" />
          {t.common.retry}
        </button>
      )}
    </div>
  );
}
