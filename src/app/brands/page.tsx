import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { brandsService } from "@/services/BrandsService";

export const metadata = {
  title: "Brands | TechMart",
  description: "Explore all partner brands available on TechMart.",
};

export default async function Brands() {
  const brands = await brandsService.getAllBrands();

  return (
    <main
      id="main-content"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      {/* Header */}
      <header className="animate-fade-up mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
            <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
            Trusted makers
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
            Brands<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            Discover familiar favorites from names that keep pushing everyday
            technology forward.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex h-10.5 items-center gap-2 rounded-full bg-[#1d2c26] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
        >
          Browse all products
          <ArrowRight className="size-3.5 text-[#d0ed98] dark:text-[#14201b]" />
        </Link>
      </header>

      {/* Featured Highlight Banner */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#1d2c26] px-6 py-7 text-white sm:px-8 dark:bg-[#192420] dark:ring-1 dark:ring-[#2a3a32]">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d0ed98]">
            <Award className="size-3.5" />
            Curated partners
          </p>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Original products from makers you trust.
          </h2>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#d0ed98]">
          {brands.length} {brands.length === 1 ? "brand" : "brands"}
        </span>
      </div>

      {/* Brands Grid */}
      {brands.length === 0 ? (
        <div className="rounded-3xl border border-[#e2e5dc] bg-white px-6 py-16 text-center dark:border-[#2a3a32] dark:bg-[#192420]">
          <p className="text-base font-semibold text-[#192321] dark:text-[#eef2ea]">
            No brands found
          </p>
          <p className="mt-1.5 text-sm text-[#596154] dark:text-[#a5b2a6]">
            Please check back later for our updated brand directory.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              href={`/brands/${brand._id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white p-4 shadow-[0_6px_22px_-16px_rgba(29,44,38,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c6ad] hover:shadow-[0_18px_36px_-22px_rgba(29,44,38,0.22)] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46]"
            >
              <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-xl bg-white p-3 dark:bg-[#f6f8f4]">
                <img
                  src={brand.image}
                  alt={brand.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#e9ece4] pt-3 dark:border-[#2a3a32]">
                <span className="truncate text-sm font-semibold text-[#192321] transition-colors group-hover:text-[#577941] dark:text-[#eef2ea] dark:group-hover:text-[#d0ed98]">
                  {brand.name}
                </span>
                <ArrowRight className="size-3.5 shrink-0 text-[#74796f] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1d2c26] dark:group-hover:text-[#d0ed98]" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
