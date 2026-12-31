import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading orders"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:px-12"
    >
      {/* Header Skeleton */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6">
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-2xl bg-[#dce3d3]" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="h-8 w-40 rounded-xl" />
            <Skeleton className="h-3.5 w-48 rounded-md" />
          </div>
        </div>
        <Skeleton className="h-7 w-28 rounded-full" />
      </div>

      {/* Orders Cards Skeleton */}
      <div className="space-y-6">
        {Array.from({ length: 2 }).map((_, orderIdx) => (
          <div
            key={orderIdx}
            className="overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white"
          >
            {/* Order Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#e9ece4] bg-[#f3f6ee] px-6 py-5 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <Skeleton className="h-5 w-28 rounded-md bg-[#dde4d4]" />
                <Skeleton className="h-3.5 w-36 rounded-md bg-[#e2e8da]" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16 rounded-full bg-[#dde4d4]" />
                <Skeleton className="h-6 w-24 rounded-full bg-[#dde4d4]" />
              </div>
            </div>

            {/* Order Body */}
            <div className="space-y-6 p-6">
              {/* Items */}
              <div className="space-y-3">
                <Skeleton className="h-3 w-28 rounded-full" />
                {Array.from({ length: 2 }).map((_, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex items-center gap-4 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-3"
                  >
                    <Skeleton className="size-20 shrink-0 rounded-xl bg-[#e9eee2]" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/5 rounded-md" />
                      <Skeleton className="h-3.5 w-20 rounded-md" />
                    </div>
                    <Skeleton className="h-4 w-16 shrink-0 rounded-md" />
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-[#e9ece4]" />

              {/* Shipping & Payment */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2.5 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4">
                  <Skeleton className="h-4 w-32 rounded-md" />
                  <Skeleton className="h-3.5 w-4/5 rounded-md" />
                  <Skeleton className="h-3.5 w-1/3 rounded-md" />
                  <Skeleton className="h-3.5 w-1/2 rounded-md" />
                </div>
                <div className="space-y-2.5 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4">
                  <Skeleton className="h-4 w-36 rounded-md" />
                  <Skeleton className="h-3.5 w-1/2 rounded-md" />
                  <Skeleton className="h-3.5 w-2/5 rounded-md" />
                </div>
              </div>

              <div className="h-px w-full bg-[#e9ece4]" />

              {/* Totals */}
              <div className="ml-auto max-w-sm space-y-2.5">
                <div className="flex justify-between">
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                  <Skeleton className="h-3.5 w-20 rounded-md" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                </div>
                <div className="flex justify-between pt-2">
                  <Skeleton className="h-5 w-14 rounded-md" />
                  <Skeleton className="h-7 w-28 rounded-lg" />
                </div>
              </div>

              {/* Status Footer */}
              <Skeleton className="h-12 w-full rounded-2xl bg-[#f3f6ee]" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading your orders...</span>
    </main>
  );
}
