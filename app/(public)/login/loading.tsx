import { Skeleton } from "@/components/ui/skeleton";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function LoginLoading() {
  const t = await getServerDictionary();

  return (
    <div
      aria-label={t.common.loadingLabels.login}
      aria-busy="true"
      className="flex min-h-dvh w-full flex-col bg-background px-5 pt-[max(0.875rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
    >
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col">
        <header className="mt-2 flex items-center justify-between gap-3">
          <Skeleton className="size-[52px] rounded-2xl" />
          <Skeleton className="h-[50px] w-[108px] rounded-full" />
        </header>

        <div className="mt-10">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="mt-3 h-[34px] w-52" />
          <Skeleton className="mt-1 h-[42px] w-64 max-w-full" />
          <Skeleton className="mt-4 h-4 w-56 max-w-full" />
        </div>

        <div className="mt-auto mb-auto rounded-3xl bg-foreground p-[22px]">
          <div className="mb-[18px] flex items-center justify-between gap-3">
            <Skeleton className="h-3 w-16 bg-background/15" />
            <Skeleton className="h-3 w-14 bg-background/15" />
          </div>

          <Skeleton className="h-[60px] w-full rounded-full bg-background/15" />
          <Skeleton className="mt-1.5 h-[50px] w-full rounded-full bg-background/10" />

          <div aria-hidden="true" className="my-4 h-px bg-background/15" />

          <Skeleton className="h-3 w-full bg-background/15" />
          <Skeleton className="mt-1.5 h-3 w-2/3 bg-background/15" />
        </div>

        <Skeleton className="mx-auto mt-4 h-3 w-52 max-w-full" />
      </div>
    </div>
  );
}
