import { Skeleton } from "@/components/ui/skeleton";

export default function ReviewsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading reviews"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-2xl" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-28 rounded-full" />
            <Skeleton className="h-9 w-44 rounded-xl" />
          </div>
        </div>
        <Skeleton className="h-7 w-28 rounded-full" />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-[#e2e5dc] bg-white p-5 dark:border-[#2a3a32] dark:bg-[#192420]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Skeleton className="size-9 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-24 rounded-md" />
                  <Skeleton className="h-3 w-16 rounded-md" />
                </div>
              </div>
              <Skeleton className="h-6 w-12 rounded-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>
            <Skeleton className="h-4 w-24 rounded-md" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading reviews...</span>
    </main>
  );
}
