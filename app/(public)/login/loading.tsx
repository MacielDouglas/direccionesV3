import { Skeleton } from "@/components/ui/skeleton";
import { getServerDictionary } from "@/lib/i18n/server";

// Espelha o layout da tela de login (coluna à esquerda, sem imagem) para não
// piscar conteúdo diferente sob a status bar.
export default async function LoginLoading() {
  const t = await getServerDictionary();
  return (
    <div
      aria-label={t.common.loadingLabels.login}
      role="status"
      aria-busy="true"
      className="flex min-h-dvh w-full flex-col justify-center bg-background px-6 pt-[max(2rem,env(safe-area-inset-top,0px))] pb-[max(2rem,env(safe-area-inset-bottom,0px))] sm:px-10"
    >
      <div aria-hidden="true" className="mx-auto w-full max-w-md">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-12 w-full" />
        </div>
        <Skeleton className="mt-3 h-5 w-64 max-w-full" />

        <div className="mt-10 flex flex-col gap-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>

        <Skeleton className="mt-10 h-11 w-32" />
      </div>
    </div>
  );
}
