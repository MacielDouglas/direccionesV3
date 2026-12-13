import { Skeleton } from "@/components/ui/skeleton";

export default function MeetingLoading() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-6 md:py-10"
    >
      <header className="flex items-start gap-3">
        <Skeleton className="size-12 shrink-0 rounded-xl" />
        <span className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-4 w-56" />
        </span>
      </header>

      <Skeleton className="mt-3 h-12 w-full rounded-full" />
      <Skeleton className="h-12 w-full rounded-full" />
      <Skeleton className="mx-auto h-11 w-52 rounded-xl" />
    </div>
  );
}
