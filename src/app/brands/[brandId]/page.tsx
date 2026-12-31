import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, PackageOpen } from "lucide-react";
import { brandsService } from "@/services/BrandsService";
import { ProductCard } from "@/components/product/ProductCard";

type BrandDetailsProps = {
  params: Promise<{
    brandId: string;
  }>;
};

export async function generateMetadata({
  params,
}: BrandDetailsProps): Promise<Metadata> {
  const { brandId } = await params;
  const brand = await brandsService.getBrandDetails(brandId);

  if (!brand) {
    return { title: "Brand Not Found | TechMart" };
  }

  return {
    title: `${brand.name} | Brands | TechMart`,
    description: `Shop authentic ${brand.name} products on TechMart.`,
  };
}

export default async function BrandDetails({ params }: BrandDetailsProps) {
  const { brandId } = await params;

  const [brand, products] = await Promise.all([
    brandsService.getBrandDetails(brandId),
    brandsService.getBrandProducts(brandId),
  ]);

  if (!brand) {
    notFound();
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#fafaf8] px-5 py-10 dark:bg-[#111916] sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Back Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#596154] transition-colors hover:text-[#1d2c26] dark:text-[#a5b2a6] dark:hover:text-[#d0ed98]"
          >
            <ArrowLeft className="size-4" />
            Back to all brands
          </Link>
        </nav>

        {/* Brand Showcase Header */}
        <section className="animate-fade-up mb-10 flex flex-col items-start gap-6 rounded-[28px] border border-[#e2e5dc] bg-white p-6 shadow-[0_18px_48px_-28px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:flex-row sm:items-center sm:p-8 lg:p-10">
          <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white p-4 shadow-xs sm:size-32 dark:border-[#2a3a32] dark:bg-[#f6f8f4]">
            <img
              src={brand.image}
              alt={brand.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex-1 space-y-2">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              Featured Brand
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
              {brand.name}
              <span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-[#fafaf8] px-3.5 py-1 text-xs font-medium text-[#596154] dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#b4c0b5]">
                @{brand.slug}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#edf2e5] px-3.5 py-1 text-xs font-semibold text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                {products.length} {products.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>
        </section>

        {/* Brand Products */}
        <section aria-labelledby="brand-products-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#e2e5dc] pb-4 dark:border-[#2a3a32]">
            <h2
              id="brand-products-heading"
              className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea] sm:text-2xl"
            >
              Products by {brand.name}
            </h2>
          </div>

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center dark:border-[#2a3a32] dark:bg-[#192420]">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
                <PackageOpen className="size-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                No products available for {brand.name} right now
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
                Check back soon or browse our full catalog to discover more
                everyday essentials.
              </p>
              <Link
                href="/products"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#1d2c26] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
              >
                Explore all products
                <ArrowRight className="size-4 text-[#d0ed98] dark:text-[#14201b]" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
