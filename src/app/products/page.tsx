import ProductsExplorer from "@/components/product/ProductsExplorer";
import { productsService } from "@/services/ProductsService";

export default async function Products() {
  const products = await productsService.getProducts();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#fafaf8] py-10 dark:bg-[#111916] sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <header className="animate-fade-up mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              The TechMart catalog
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
              Explore products
              <span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
              Thoughtfully curated essentials ready for your everyday upgrade.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-white px-4 py-1.5 text-xs font-semibold text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98]">
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </header>

        {/* Interactive Search, Category Filters, Sort & Product Grid */}
        <ProductsExplorer products={products} />
      </div>
    </main>
  );
}
