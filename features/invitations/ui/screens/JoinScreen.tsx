"use client";

import { CheckCircle, Loader2, Users, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { resolveActionError } from "@/lib/action-error";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { applyInviteTokenAction } from "../../applications/inviteToken.action";

export function JoinScreen({ token }: { token: string }) {
  const router = useRouter();
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [orgName, setOrgName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleJoin() {
    setStatus("loading");
    try {
      // Server Action: vincula a Pessoa, marca token como usado
      const org = await applyInviteTokenAction(token);

      setOrgName(org.name);
      setStatus("success");
      toast.success(t.invitations.joiningSuccess.replace("{orgName}", org.name));

      // Redireciona para a página da organização após 1.5s
      setTimeout(() => {
        router.push(`/org/${org.slug}`);
        router.refresh();
      }, 1500);
    } catch (e) {
      const isRateLimited = e instanceof Error && e.message === "rate_limited";
      // Mensagens localizadas do servidor passam; técnicas viram genérica
      const msg = isRateLimited ? t.invitations.tooManyAttempts : resolveActionError(e, t);
      setErrorMsg(msg);
      setStatus("error");
    }
  }

  return (
    <main
      id="main-content"
      className="flex min-h-svh flex-col items-center justify-center bg-background px-6 py-10"
      style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom, 0px))" }}
    >
      <article className="flex w-full max-w-sm flex-col gap-6">
        {status === "success" ? (
          <>
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center bg-foreground text-background"
            >
              <CheckCircle className="size-7" />
            </span>
            <div className="flex flex-col gap-2">
              <h1 className="text-balance text-3xl font-light leading-tight tracking-tight">
                {t.invitations.welcomeTitle.replace("{orgName}", orgName ?? "")}
              </h1>
              <p className="text-sm text-muted-foreground">{t.invitations.redirecting}</p>
            </div>
          </>
        ) : status === "error" ? (
          <>
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center bg-destructive text-white"
            >
              <XCircle className="size-7" />
            </span>
            <div className="flex flex-col gap-2">
              <h1 className="text-balance text-3xl font-light leading-tight tracking-tight">
                {t.invitations.invalidLink}
              </h1>
              <p className="break-words text-sm text-muted-foreground">{errorMsg}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => router.push("/")}
              className="min-h-12 w-full text-sm font-semibold"
            >
              {t.invitations.backToHome}
            </Button>
          </>
        ) : (
          <>
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center bg-brand text-brand-foreground"
            >
              <Users className="size-7" />
            </span>
            <div className="flex flex-col gap-2">
              <h1 className="text-balance text-3xl font-light leading-tight tracking-tight">
                {t.invitations.joinTitle}
              </h1>
              <p className="text-sm text-muted-foreground">{t.invitations.joinDescription}</p>
            </div>

            <Button
              onClick={handleJoin}
              disabled={status === "loading"}
              className="min-h-12 w-full gap-2 text-sm font-semibold"
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Users className="h-4 w-4" aria-hidden />
              )}
              {t.invitations.acceptAndJoin}
            </Button>
          </>
        )}
      </article>
    </main>
  );
}
