import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { categoriesService } from "@/services/CategoriesService";

export const metadata = {
  title: "Categories | TechMart",
  description: "Explore all product categories and subcategories on TechMart.",
};

export default async function Categories() {
  const [categories, subcategories] = await Promise.all([
    categoriesService.getAllCategories(),
    categoriesService.getAllSubCategories(),
  ]);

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
            Browse by department
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
            Categories<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            Explore curated collections designed around the way you work, listen,
            and unwind.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-white px-4 py-1.5 text-xs font-semibold text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98]">
            {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"}
          </span>
          <Link
            href="/products"
            className="inline-flex h-10.5 items-center gap-2 rounded-full bg-[#1d2c26] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            View all products
            <ArrowRight className="size-3.5 text-[#d0ed98] dark:text-[#14201b]" />
          </Link>
        </div>
      </header>

      {/* Categories Grid */}
      {categories.length === 0 ? (
        <div className="rounded-3xl border border-[#e2e5dc] bg-white px-6 py-16 text-center dark:border-[#2a3a32] dark:bg-[#192420]">
          <p className="text-base font-semibold text-[#192321] dark:text-[#eef2ea]">
            No categories found
          </p>
          <p className="mt-1.5 text-sm text-[#596154] dark:text-[#a5b2a6]">
            Please check back later for our updated category directory.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/categories/${category._id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white shadow-[0_6px_22px_-16px_rgba(29,44,38,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c6ad] hover:shadow-[0_18px_36px_-22px_rgba(29,44,38,0.24)] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46]"
            >
              <div className="aspect-4/3 overflow-hidden bg-[#f3f6ee] dark:bg-[#1e2b25]">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2 p-4">
                <span className="truncate text-sm font-semibold text-[#192321] transition-colors group-hover:text-[#577941] dark:text-[#eef2ea] dark:group-hover:text-[#d0ed98]">
                  {category.name}
                </span>
                <ArrowRight className="size-3.5 shrink-0 text-[#74796f] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1d2c26] dark:group-hover:text-[#d0ed98]" />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* SubCategories Section */}
      {subcategories.length > 0 && (
        <section
          aria-labelledby="subcategories-heading"
          className="mt-14 border-t border-[#e2e5dc] pt-10 dark:border-[#2a3a32]"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf2e5] text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
              <Layers className="size-5" />
            </span>
            <div>
              <h2
                id="subcategories-heading"
                className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]"
              >
                SubCategories
              </h2>
              <p className="text-xs text-[#596154] dark:text-[#a5b2a6]">
                Jump directly into specific collections
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {subcategories.map((sub) => (
              <Link
                key={sub._id}
                href={`/subcategories/${sub._id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d9dfd3] bg-white px-4 py-2 text-xs font-semibold text-[#192321] transition-colors hover:border-[#577941] hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#24352d] dark:hover:text-[#d0ed98]"
              >
                {sub.name}
                <ArrowRight className="size-3 text-[#74796f]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
