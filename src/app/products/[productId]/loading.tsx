import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading product details"
      className="min-h-screen bg-[#fafaf8] px-4 py-8 sm:px-6 sm:py-10 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Skeleton */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Skeleton className="h-4 w-16 rounded-md" />
          <Skeleton className="h-3 w-2 rounded-sm" />
          <Skeleton className="h-4 w-24 rounded-md" />
          <Skeleton className="h-3 w-2 rounded-sm" />
          <Skeleton className="h-4 w-40 rounded-md" />
        </div>

        {/* Main Card Skeleton */}
        <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#e2e5dc] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Gallery Column */}
          <div className="lg:col-span-5">
            <Skeleton className="mb-4 aspect-square w-full rounded-2xl bg-[#edf2e5]" />
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="aspect-square w-full rounded-xl bg-[#f0f4ea]"
                />
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Category & Brand Pills */}
              <div className="mb-4 flex gap-2">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              {/* Title & Wishlist */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2.5">
                  <Skeleton className="h-9 w-4/5 rounded-xl" />
                  <Skeleton className="h-9 w-3/5 rounded-xl" />
                  <div className="flex items-center gap-2 pt-2">
                    <Skeleton className="h-4 w-24 rounded-md" />
                    <Skeleton className="h-4 w-20 rounded-md" />
                  </div>
                </div>
                <Skeleton className="size-11 shrink-0 rounded-full" />
              </div>

              {/* Price Box */}
              <div className="mt-6 mb-7 flex items-center gap-3 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] px-5 py-4">
                <Skeleton className="h-8 w-32 rounded-lg" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              {/* Tabs */}
              <div className="mb-5 flex gap-8 border-b border-[#e2e5dc] pb-3.5">
                <Skeleton className="h-4 w-20 rounded-md" />
                <Skeleton className="h-4 w-16 rounded-md" />
                <Skeleton className="h-4 w-16 rounded-md" />
              </div>

              {/* Description Lines */}
              <div className="mb-8 space-y-2.5">
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-11/12 rounded-md" />
                <Skeleton className="h-4 w-4/5 rounded-md" />
                <Skeleton className="h-4 w-2/3 rounded-md" />
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="border-t border-[#e9ece4] pt-6">
              <Skeleton className="h-11 w-full max-w-sm rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading product details...</span>
    </main>
  );
}
