import { Skeleton } from "@/components/ui/skeleton";

export default function CartLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading shopping cart"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12"
    >
      {/* Header Skeleton */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6">
        <div className="space-y-2.5">
          <Skeleton className="h-3 w-20 rounded-full" />
          <Skeleton className="h-9 w-52 rounded-xl sm:h-10 sm:w-64" />
          <Skeleton className="h-4 w-32 rounded-md" />
        </div>
        <Skeleton className="h-10 w-28 rounded-full" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items Skeleton */}
        <div className="space-y-4 lg:col-span-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-2xl border border-[#e2e5dc] bg-white p-4 sm:flex-row sm:p-5"
            >
              <Skeleton className="aspect-square w-24 shrink-0 rounded-xl bg-[#edf2e5] sm:w-28" />

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-3/4 rounded-md" />
                  <Skeleton className="h-4 w-1/2 rounded-md" />
                </div>
                <Skeleton className="h-10 w-28 rounded-full" />
              </div>

              <div className="flex flex-row items-center justify-between gap-3 border-t border-[#e9ece4] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                <div className="space-y-1.5 sm:text-right">
                  <Skeleton className="h-5 w-24 rounded-md" />
                  <Skeleton className="h-3.5 w-16 rounded-md sm:ml-auto" />
                </div>
                <Skeleton className="h-8 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Skeleton */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white">
            <div className="border-b border-[#e9ece4] px-6 py-5">
              <Skeleton className="h-6 w-36 rounded-lg" />
            </div>

            <div className="space-y-5 p-6">
              <div className="flex gap-2">
                <Skeleton className="h-11 flex-1 rounded-xl" />
                <Skeleton className="h-11 w-20 rounded-xl" />
              </div>

              <div className="h-px w-full bg-[#e9ece4]" />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-16 rounded-md" />
                  <Skeleton className="h-4 w-24 rounded-md" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-16 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                </div>
              </div>

              <div className="h-px w-full bg-[#e9ece4]" />

              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-14 rounded-md" />
                <Skeleton className="h-7 w-28 rounded-lg" />
              </div>
            </div>

            <div className="space-y-3 border-t border-[#e9ece4] bg-[#fafaf8] p-6">
              <Skeleton className="h-12 w-full rounded-full" />
              <Skeleton className="mx-auto h-3 w-48 rounded-md" />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading shopping cart...</span>
    </main>
  );
}
