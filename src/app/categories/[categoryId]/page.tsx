import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Layers, PackageOpen } from "lucide-react";
import { categoriesService } from "@/services/CategoriesService";
import { ProductCard } from "@/components/product/ProductCard";

type CategoryDetailsProps = {
  params: Promise<{
    categoryId: string;
  }>;
};

export async function generateMetadata({
  params,
}: CategoryDetailsProps): Promise<Metadata> {
  const { categoryId } = await params;
  const category = await categoriesService.getCategoryDetails(categoryId);

  if (!category) {
    return { title: "Category Not Found | TechMart" };
  }

  return {
    title: `${category.name} | Categories | TechMart`,
    description: `Browse curated ${category.name} products on TechMart.`,
  };
}

export default async function CategoryDetails({
  params,
}: CategoryDetailsProps) {
  const { categoryId } = await params;

  const [category, subcategories, products] = await Promise.all([
    categoriesService.getCategoryDetails(categoryId),
    categoriesService.getSubCategoriesOnCategory(categoryId),
    categoriesService.getCategoryProducts(categoryId),
  ]);

  if (!category) {
    notFound();
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#fafaf8] px-5 py-10 dark:bg-[#111916] sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Back link */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#596154] transition-colors hover:text-[#1d2c26] dark:text-[#a5b2a6] dark:hover:text-[#d0ed98]"
          >
            <ArrowLeft className="size-4" />
            Back to all categories
          </Link>
        </nav>

        {/* Category Header */}
        <section className="animate-fade-up mb-10 flex flex-col items-start gap-6 rounded-[28px] border border-[#e2e5dc] bg-white p-6 shadow-[0_18px_48px_-28px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:flex-row sm:items-center sm:p-8 lg:p-10">
          <div className="size-28 shrink-0 overflow-hidden rounded-2xl border border-[#e2e5dc] bg-[#f3f6ee] shadow-xs sm:size-32 dark:border-[#2a3a32] dark:bg-[#1e2b25]">
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-2">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              Category
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
              {category.name}
              <span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-[#fafaf8] px-3.5 py-1 text-xs font-medium text-[#596154] dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#b4c0b5]">
                @{category.slug}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#edf2e5] px-3.5 py-1 text-xs font-semibold text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                {products.length}{" "}
                {products.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>
        </section>

        {/* SubCategories on this Category */}
        {subcategories.length > 0 && (
          <section className="mb-10">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#5c754b] dark:text-[#a8d46f]">
              <Layers className="size-4" />
              SubCategories in {category.name}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {subcategories.map((sub) => (
                <Link
                  key={sub._id}
                  href={`/subcategories/${sub._id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d9dfd3] bg-white px-4 py-2 text-xs font-semibold text-[#192321] transition-colors hover:border-[#577941] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#24352d] dark:hover:text-[#d0ed98]"
                >
                  {sub.name}
                  <ArrowRight className="size-3 text-[#74796f]" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Category Products */}
        <section aria-labelledby="category-products-heading">
          <div className="mb-6 border-b border-[#e2e5dc] pb-4 dark:border-[#2a3a32]">
            <h2
              id="category-products-heading"
              className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea] sm:text-2xl"
            >
              Products in {category.name}
            </h2>
          </div>

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center dark:border-[#2a3a32] dark:bg-[#192420]">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
                <PackageOpen className="size-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                No products in {category.name} right now
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
                Explore the full catalog to discover more everyday essentials.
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
