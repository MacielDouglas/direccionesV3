"use client";

import { LanguageSelector } from "@/components/LanguageSelector";
import LogoutButton from "@/components/LogoutButton";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { DeleteAccountButton } from "@/features/user/ui/components/DeleteAccountButton";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { I18nDictionary } from "@/lib/i18n/types";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowRight, KeyRound, Loader2, Lock, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { redeemWelcomeTokenAction } from "../../applications/inviteToken.action";

interface WelcomeScreenProps {
  userEmail: string;
}

type SuccessOrg = { name: string; slug: string };

const ERROR_TOAST = {
  invalid: "tokenInvalid",
  used: "tokenUsed",
  expired: "tokenExpired",
  already_in_org: "alreadyInOrg",
  unauthorized: "tokenError",
  rate_limited: "tooManyAttempts",
  other: "tokenError",
} as const;

function Header() {
  return (
    <header className="mt-2 flex items-center justify-between gap-3">
      <span className="entrance-logo grid size-[52px] shrink-0 place-items-center overflow-hidden rounded-[10.5px] shadow-[0_10px_22px_-16px_rgba(0,0,0,0.5)] ring-1 ring-border">
        <svg
          className="size-full text-primary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path d="M21 13.25V21a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3.9M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12" />
        </svg>
      </span>
      <LanguageSelector compact />
    </header>
  );
}

function Hero() {
  const { t } = useI18n();
  return (
    <div className="mt-10">
      <h1 className="entrance-fade-up text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-muted-foreground">
        {t.invitations.welcomeCardTitle}
        <strong className="mt-0.5 block text-[42px] font-extrabold leading-[1.02] tracking-[-0.045em] text-foreground">
          Direcciones
        </strong>
      </h1>
      <p className="entrance-fade-up delay-1 mt-3.5 max-w-[27ch] text-base font-medium leading-[1.5] text-muted-foreground text-wrap-pretty">
        {t.invitations.notInOrg}
      </p>
    </div>
  );
}

function TokenInputPanel({
  token,
  setToken,
  error,
  handleSubmit,
  loading,
  t,
}: {
  token: string;
  setToken: (v: string) => void;
  error: string | null;
  handleSubmit: () => void;
  loading: boolean;
  t: I18nDictionary;
}) {
  return (
    <section
      aria-label={t.invitations.tokenLabel}
      className="panel-rise mt-auto mb-auto rounded-3xl bg-foreground p-[22px] text-background shadow-[0_24px_60px_-38px_rgba(18,18,20,0.55)] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="entrance-fade delay-2 mb-[18px] flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-background/85">
          {t.invitations.tokenLabel}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-background/85">
          <Lock className="size-3" aria-hidden="true" />
          {t.login.secureLabel}
        </span>
      </div>

      <div className="entrance-fade-up delay-3 relative">
        <div className="press flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3">
          <InputOTP
            id="welcome-token"
            maxLength={6}
            value={token}
            onChange={(value) => setToken(value.replace(/\D/g, ""))}
            inputMode="numeric"
            pattern={REGEXP_ONLY_DIGITS}
            autoComplete="one-time-code"
            autoFocus
            className="press flex-1"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          {error && (
            <p className="absolute bottom-[-20px] left-0 text-xs text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
        <p className="text-xs text-muted-foreground">{t.invitations.tokenHint}</p>
      </div>

      <Button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        aria-busy={loading}
        className="press entrance-fade-up delay-4 mt-1.5 flex min-h-[60px] w-full items-center gap-3 rounded-full bg-primary px-4 text-left text-[16px] font-bold tracking-[-0.015em] text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-background disabled:opacity-80"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-foreground/10">
          {loading ? (
            <Loader2 className="size-5 animate-spin text-primary-foreground" aria-hidden="true" />
          ) : (
            <KeyRound className="size-[22px] text-primary-foreground" aria-hidden="true" />
          )}
        </span>
        <span className="min-w-0 flex-1 truncate text-center">
          {loading ? t.invitations.entering : t.invitations.enterWithToken}
        </span>
        <ArrowRight className="size-[18px] shrink-0 opacity-60" aria-hidden="true" />
      </Button>

      <Link
        href="/demo"
        className="entrance-fade-up delay-5 press mt-1.5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold text-background hover:bg-background/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
      >
        <Sparkles className="size-4" aria-hidden="true" />
        {t.login.demoButton}
      </Link>

      <div aria-hidden="true" className="entrance-fade delay-5 my-4 h-px bg-background/15" />

      <p className="entrance-fade delay-6 text-[12px] font-medium leading-[1.5] text-background/75">
        <b className="font-bold text-background">{t.login.panelFootLead}</b> {t.login.panelFootText}
      </p>
    </section>
  );
}

function OrgNamePanel({
  orgName,
  setOrgName,
  handleOrgNameSubmit,
  loading,
  t,
}: {
  orgName: string;
  setOrgName: (v: string) => void;
  handleOrgNameSubmit: (e: React.FormEvent) => Promise<void>;
  loading: boolean;
  t: I18nDictionary;
}) {
  return (
    <section
      aria-label={t.invitations.orgNameLabel}
      className="panel-rise mt-auto mb-auto rounded-3xl bg-foreground p-[22px] text-background shadow-[0_24px_60px_-38px_rgba(18,18,20,0.55)] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="entrance-fade delay-2 mb-[18px] flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-background/85">
          {t.invitations.orgNameLabel}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-background/85">
          <Lock className="size-3" aria-hidden="true" />
          {t.login.secureLabel}
        </span>
      </div>

      <div className="entrance-fade-up delay-3 relative">
        <label htmlFor="welcome-org-name" className="text-sm font-medium mb-2 block">
          {t.invitations.orgNameLabel}{" "}
          <span className="font-normal text-muted-foreground">
            {t.invitations.orgNameHint ?? "(obrigatório para novos administradores)"}
          </span>
        </label>
        <input
          id="welcome-org-name"
          type="text"
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
          placeholder={t.invitations.orgNamePlaceholder ?? "Minha Congregação"}
          maxLength={50}
          inputMode="text"
          enterKeyHint="done"
          autoCapitalize="words"
          autoCorrect="on"
          autoComplete="organization"
          className="press w-full rounded-xl border border-border bg-card px-4 py-3 text-base"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleOrgNameSubmit(e);
          }}
        />
      </div>

      <form onSubmit={handleOrgNameSubmit}>
        <Button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="press entrance-fade-up delay-4 mt-1.5 flex min-h-[60px] w-full items-center gap-3 rounded-full bg-primary px-4 text-left text-[16px] font-bold tracking-[-0.015em] text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-background disabled:opacity-80"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-foreground/10">
            {loading ? (
              <Loader2 className="size-5 animate-spin text-primary-foreground" aria-hidden="true" />
            ) : (
              <KeyRound className="size-[22px] text-primary-foreground" aria-hidden="true" />
            )}
          </span>
          <span className="min-w-0 flex-1 truncate text-center">
            {loading ? "Criando..." : "Criar organização e entrar"}
          </span>
          <ArrowRight className="size-[18px] shrink-0 opacity-60" aria-hidden="true" />
        </Button>
      </form>

      <Link
        href="/demo"
        className="entrance-fade-up delay-5 press mt-1.5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold text-background hover:bg-background/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
      >
        <Sparkles className="size-4" aria-hidden="true" />
        {t.login.demoButton}
      </Link>

      <div aria-hidden="true" className="entrance-fade delay-5 my-4 h-px bg-background/15" />

      <p className="entrance-fade delay-6 text-[12px] font-medium leading-[1.5] text-background/75">
        <b className="font-bold text-background">{t.login.panelFootLead}</b> {t.login.panelFootText}
      </p>
    </section>
  );
}

function SuccessPanel({
  successOrg,
  goToOrg,
  t,
}: { successOrg: { name: string; slug: string }; goToOrg: () => void; t: I18nDictionary }) {
  return (
    <section
      aria-label={t.invitations.welcomeCardTitle}
      className="panel-rise mt-auto mb-auto rounded-3xl bg-foreground p-[22px] text-background shadow-[0_24px_60px_-38px_rgba(18,18,20,0.55)] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="entrance-fade-up flex flex-col items-center gap-5 text-foreground">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="press flex size-12 items-center justify-center rounded-full bg-primary/10">
            <svg
              className="size-6 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2 className="entrance-fade-up delay-1 text-lg font-semibold tracking-tight">
            {t.invitations.welcomeCardTitle}
          </h2>
          <p className="entrance-fade-up delay-2 text-sm text-muted-foreground">
            {t.invitations.goToOrgHint}
          </p>
        </div>

        <Button
          type="button"
          onClick={goToOrg}
          className="press entrance-fade-up delay-3 w-full gap-2 rounded-full"
          autoFocus
        >
          <ArrowRight className="size-4" aria-hidden="true" />
          {t.invitations.goToOrg.replace("{orgName}", successOrg.name)}
        </Button>
      </div>
    </section>
  );
}

function OfflineNote() {
  const { t } = useI18n();
  return (
    <p className="entrance-fade-up delay-7 mt-4 flex items-center justify-center gap-[7px] text-[12px] font-semibold text-muted-foreground">
      <Smartphone className="size-3.5" aria-hidden="true" />
      {t.login.offlineNote ?? "Instale e use em campo, mesmo offline"}
    </p>
  );
}

const footer = (
  <div className="flex w-full flex-col gap-3 border-t border-border pt-4">
    <LogoutButton />
    <DeleteAccountButton userEmail="" />
  </div>
);

export function WelcomeScreen({ userEmail: _userEmail }: WelcomeScreenProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [token, setToken] = useState("");
  const [needsOrgName, setNeedsOrgName] = useState(false);
  const [orgName, setOrgName] = useState("");
  const [loading, setLoading] = useState(false);
  const [successOrg, setSuccessOrg] = useState<SuccessOrg | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    const clean = token.trim();
    if (!/^\d{6}$/.test(clean)) {
      toast.error(t.invitations.tokenInvalidFormat);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await redeemWelcomeTokenAction({
        token: clean,
        name: needsOrgName ? orgName : undefined,
      });
      if (result.kind === "owner_needs_name") {
        setNeedsOrgName(true);
        setLoading(false);
        return;
      }
      if (result.kind === "error") {
        toast.error(t.invitations[ERROR_TOAST[result.code]]);
        setLoading(false);
        return;
      }
      setSuccessOrg(result.org);
      setLoading(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.invitations.tokenError);
      setLoading(false);
    }
  }

  const handleOrgNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) return;
    await handleSubmit();
  };

  const goToOrg = () => {
    if (!successOrg) return;
    router.push(`/org/${successOrg.slug}`);
    router.refresh();
  };

  return (
    <main className="flex min-h-dvh w-full flex-col bg-background px-5 pt-[max(0.875rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-foreground">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col">
        <Header />
        <Hero />
        <div className="mt-auto mb-auto flex flex-col">
          {successOrg ? (
            <>
              <SuccessPanel successOrg={successOrg} goToOrg={goToOrg} t={t} />
              {footer}
            </>
          ) : needsOrgName ? (
            <>
              <OrgNamePanel
                orgName={orgName}
                setOrgName={setOrgName}
                handleOrgNameSubmit={handleOrgNameSubmit}
                loading={loading}
                t={t}
              />
              {footer}
            </>
          ) : (
            <>
              <TokenInputPanel
                token={token}
                setToken={setToken}
                error={error}
                handleSubmit={handleSubmit}
                loading={loading}
                t={t}
              />
              {footer}
            </>
          )}
        </div>
        <OfflineNote />
      </div>
    </main>
  );
}
