import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading profile"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white dark:border-[#2a3a32] dark:bg-[#192420]">
        <Skeleton className="h-32 w-full rounded-none sm:h-36" />
        <div className="px-6 pb-8 sm:px-10">
          <div className="-mt-12 flex flex-col justify-between gap-4 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex items-end gap-4">
              <Skeleton className="size-24 rounded-3xl border-4 border-white dark:border-[#192420] sm:size-28" />
              <div className="space-y-2 pb-1">
                <Skeleton className="h-7 w-44 rounded-lg" />
                <Skeleton className="h-4 w-52 rounded-md" />
              </div>
            </div>
            <Skeleton className="h-10 w-28 rounded-full" />
          </div>

          <div className="mt-8 grid gap-4 border-t border-[#e9ece4] pt-6 dark:border-[#2a3a32] sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <Skeleton key={idx} className="h-20 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
      <span className="sr-only">Loading profile...</span>
    </main>
  );
}
