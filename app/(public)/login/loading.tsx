import { Skeleton } from "@/components/ui/skeleton";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function LoginLoading() {
  const t = await getServerDictionary();

  return (
    <div
      aria-label={t.common.loadingLabels.login}
      aria-busy="true"
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
    >
      <div className="flex justify-end">
        <Skeleton className="size-11 rounded-xl" />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6">
        <Skeleton className="size-32 rounded-[24%] sm:size-36" />

        <div className="flex flex-col items-center gap-2">
          <Skeleton className="h-9 w-44" />
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-5 w-64 max-w-full" />
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="mx-auto h-3.5 w-52 max-w-full" />
      </div>
    </div>
  );
}
