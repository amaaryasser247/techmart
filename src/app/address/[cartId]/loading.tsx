import { Skeleton } from "@/components/ui/skeleton";

export default function AddressLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading shipping address"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-6 pb-12 sm:px-8 sm:pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-12 xl:gap-24"
    >
      <section className="mx-auto w-full min-w-0 max-w-xl">
        {/* Progress Steps */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-px w-8 sm:w-12" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-px w-8 sm:w-12" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>

        {/* Heading & Subtitle */}
        <div className="mt-7 mb-6 space-y-3">
          <Skeleton className="h-10 w-64 rounded-xl sm:h-12 sm:w-80" />
          <Skeleton className="h-4 w-56 rounded-md" />
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div className="space-y-2">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-16 rounded-md" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-28 rounded-md" />
          <Skeleton className="h-12 w-40 rounded-full" />
        </div>
      </section>

      {/* Route Map Panel */}
      <Skeleton className="hidden min-h-130 self-stretch rounded-3xl bg-[#e9efdf] lg:block" />
      <span className="sr-only">Loading shipping address form...</span>
    </main>
  );
}
