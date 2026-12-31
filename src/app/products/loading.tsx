import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading products"
      className="min-h-screen bg-[#fafaf8] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Page Header Skeleton */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 sm:mb-10">
          <div className="space-y-3">
            <Skeleton className="h-3 w-32 rounded-full" />
            <Skeleton className="h-9 w-56 rounded-xl sm:h-10 sm:w-72" />
            <Skeleton className="h-4 w-64 max-w-full rounded-md sm:w-80" />
          </div>
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>

        {/* Product Grid Skeleton (mirrors ProductCard) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white"
            >
              {/* Image area */}
              <div className="relative aspect-3/4 w-full bg-[#f3f6ee]">
                <Skeleton className="h-full w-full rounded-none bg-[#e9eee2]" />
                <Skeleton className="absolute top-3 right-3 size-9 rounded-full bg-white/80" />
              </div>

              {/* Card Content */}
              <div className="space-y-3 p-4 sm:p-5">
                <Skeleton className="h-4.5 w-4/5 rounded-md" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-14 rounded-full" />
                  <Skeleton className="h-3.5 w-20 rounded-md" />
                </div>
                <div className="flex items-baseline gap-2 pt-1">
                  <Skeleton className="h-6 w-24 rounded-md" />
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                </div>
              </div>

              {/* Footer Button */}
              <div className="p-4 pt-0 sm:p-5 sm:pt-0">
                <Skeleton className="h-11 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading products...</span>
    </main>
  );
}
