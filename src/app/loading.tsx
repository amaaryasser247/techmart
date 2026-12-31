import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12"
    >
      {/* Generic Page Header Skeleton */}
      <div className="mb-8 space-y-3 border-b border-[#e2e5dc] pb-6">
        <Skeleton className="h-3 w-28 rounded-full" />
        <Skeleton className="h-9 w-60 rounded-xl" />
        <Skeleton className="h-4 w-80 max-w-full rounded-md" />
      </div>

      {/* Content Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-[#e2e5dc] bg-white p-5"
          >
            <Skeleton className="h-40 w-full rounded-xl bg-[#edf2e5]" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>
            <Skeleton className="h-10 w-full rounded-full" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading content...</span>
    </main>
  );
}
