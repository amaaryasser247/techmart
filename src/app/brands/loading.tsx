import { Skeleton } from "@/components/ui/skeleton";

export default function BrandsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading brands"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      {/* Header Skeleton */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="space-y-3">
          <Skeleton className="h-3 w-28 rounded-full" />
          <Skeleton className="h-9 w-44 rounded-xl sm:h-10 sm:w-52" />
          <Skeleton className="h-4 w-72 max-w-full rounded-md" />
        </div>
        <Skeleton className="h-10.5 w-40 rounded-full" />
      </div>

      {/* Banner Skeleton */}
      <Skeleton className="mb-8 h-28 w-full rounded-3xl bg-[#e3ead8] dark:bg-[#1e2b25]" />

      {/* Brands Grid Skeleton */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 15 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col justify-between rounded-2xl border border-[#e2e5dc] bg-white p-4 dark:border-[#2a3a32] dark:bg-[#192420]"
          >
            <Skeleton className="aspect-4/3 w-full rounded-xl" />
            <div className="mt-3 flex items-center justify-between border-t border-[#e9ece4] pt-3 dark:border-[#2a3a32]">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="size-3.5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading brands...</span>
    </main>
  );
}
