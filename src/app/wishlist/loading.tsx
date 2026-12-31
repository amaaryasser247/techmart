import { Skeleton } from "@/components/ui/skeleton";

export default function WishlistLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading wishlist"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      {/* Header Skeleton */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-2xl bg-[#dce3d3] dark:bg-[#24352d]" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="h-8 w-40 rounded-xl" />
            <Skeleton className="h-3.5 w-48 rounded-md" />
          </div>
        </div>
        <Skeleton className="h-7 w-20 rounded-full" />
      </div>

      {/* Wishlist Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white dark:border-[#2a3a32] dark:bg-[#192420]"
          >
            <div className="relative aspect-3/4 w-full bg-[#f3f6ee] dark:bg-[#1e2b25]">
              <Skeleton className="h-full w-full rounded-none" />
              <Skeleton className="absolute top-3 right-3 size-9 rounded-full bg-white/80 dark:bg-[#192420]/80" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              <Skeleton className="h-4.5 w-4/5 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
              <Skeleton className="h-6 w-24 rounded-md" />
            </div>
            <div className="p-4 pt-0 sm:p-5 sm:pt-0">
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading wishlist...</span>
    </main>
  );
}
