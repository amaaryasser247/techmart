"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, SearchX } from "lucide-react";
import { Product } from "@/interfaces/Product";
import { ProductCard } from "./ProductCard";
import ProductsToolbar, { type ProductSortOption } from "./ProductsToolbar";

const ITEMS_PER_PAGE = 12;

export default function ProductsExplorer({
  products,
}: {
  products: Product[];
}) {
  const topRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<ProductSortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);

  // Extract real categories, brands, and catalog price bounds from products
  const { categories, brands, catalogMinPrice, catalogMaxPrice } =
    useMemo(() => {
      const catSet = new Set<string>();
      const brandSet = new Set<string>();
      let min = Number.POSITIVE_INFINITY;
      let max = 0;

      for (const product of products) {
        if (product.category?.name) catSet.add(product.category.name);
        if (product.brand?.name) brandSet.add(product.brand.name);
        if (product.price < min) min = product.price;
        if (product.price > max) max = product.price;
      }

      return {
        categories: ["All", ...Array.from(catSet)],
        brands: ["All", ...Array.from(brandSet).sort()],
        catalogMinPrice: Number.isFinite(min) ? min : 0,
        catalogMaxPrice: max,
      };
    }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const minVal = minPrice.trim() === "" ? null : Number(minPrice);
    const maxVal = maxPrice.trim() === "" ? null : Number(maxPrice);

    const matched = products.filter((product) => {
      if (
        activeCategory !== "All" &&
        product.category?.name !== activeCategory
      ) {
        return false;
      }

      if (activeBrand !== "All" && product.brand?.name !== activeBrand) {
        return false;
      }

      if (minVal !== null && !Number.isNaN(minVal) && product.price < minVal) {
        return false;
      }

      if (maxVal !== null && !Number.isNaN(maxVal) && product.price > maxVal) {
        return false;
      }

      if (minRating > 0 && (product.ratingsAverage ?? 0) < minRating) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        product.title,
        product.description,
        product.category?.name,
        product.brand?.name,
        ...(product.subcategory?.map((sub) => sub.name) ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortBy === "featured") return matched;

    return [...matched].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return (b.ratingsAverage ?? 0) - (a.ratingsAverage ?? 0);
        case "reviews":
          return (b.ratingsQuantity ?? 0) - (a.ratingsQuantity ?? 0);
        case "bestselling":
          return (b.sold ?? 0) - (a.sold ?? 0);
        default:
          return 0;
      }
    });
  }, [
    products,
    searchQuery,
    activeCategory,
    activeBrand,
    minPrice,
    maxPrice,
    minRating,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const advancedFiltersCount =
    (activeBrand !== "All" ? 1 : 0) +
    (minPrice.trim() !== "" || maxPrice.trim() !== "" ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeCategory !== "All" ||
    sortBy !== "featured" ||
    advancedFiltersCount > 0;

  function goToPage(page: number) {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleResetFilters() {
    setSearchQuery("");
    setActiveCategory("All");
    setActiveBrand("All");
    setMinPrice("");
    setMaxPrice("");
    setMinRating(0);
    setSortBy("featured");
    setCurrentPage(1);
  }

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(
    safePage * ITEMS_PER_PAGE,
    filteredProducts.length,
  );

  return (
    <div ref={topRef} className="scroll-mt-28">
      <ProductsToolbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setCurrentPage(1);
        }}
        brands={brands}
        activeBrand={activeBrand}
        onBrandChange={(brand) => {
          setActiveBrand(brand);
          setCurrentPage(1);
        }}
        minPrice={minPrice}
        maxPrice={maxPrice}
        catalogMinPrice={catalogMinPrice}
        catalogMaxPrice={catalogMaxPrice}
        onMinPriceChange={(val) => {
          setMinPrice(val);
          setCurrentPage(1);
        }}
        onMaxPriceChange={(val) => {
          setMaxPrice(val);
          setCurrentPage(1);
        }}
        minRating={minRating}
        onMinRatingChange={(rating) => {
          setMinRating(rating);
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        onSortChange={(sort) => {
          setSortBy(sort);
          setCurrentPage(1);
        }}
        filteredCount={filteredProducts.length}
        totalCount={products.length}
        hasActiveFilters={hasActiveFilters}
        advancedFiltersCount={advancedFiltersCount}
        onResetFilters={handleResetFilters}
      />

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center shadow-[0_12px_34px_-24px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420]">
          <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
            <SearchX className="size-7" strokeWidth={1.6} />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
            No matching products found
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            Try a different keyword or adjust your brand, price, and rating
            filters to view available items.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#1d2c26] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            <RotateCcw className="size-4 text-[#d0ed98] dark:text-[#14201b]" />
            Reset all filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Products pagination"
              className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e2e5dc] pt-6 dark:border-[#2a3a32] sm:flex-row"
            >
              <p className="text-xs text-[#596154] dark:text-[#a5b2a6]">
                Showing{" "}
                <span className="font-semibold text-[#192321] dark:text-[#eef2ea]">
                  {startIndex}–{endIndex}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#192321] dark:text-[#eef2ea]">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => goToPage(safePage - 1)}
                  aria-label="Previous page"
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-[#d9dfd3] bg-white px-3.5 text-xs font-semibold text-[#192321] transition-colors hover:bg-[#edf2e5] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
                >
                  <ChevronLeft className="size-3.5" />
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const active = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => goToPage(pageNum)}
                        aria-current={active ? "page" : undefined}
                        className={`flex size-9 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-all ${
                          active
                            ? "bg-[#1d2c26] text-[#d0ed98] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]"
                            : "border border-[#e2e5dc] bg-white text-[#596154] hover:border-[#b9c6ad] hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#a5b2a6] dark:hover:bg-[#24352d]"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  },
                )}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => goToPage(safePage + 1)}
                  aria-label="Next page"
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-[#d9dfd3] bg-white px-3.5 text-xs font-semibold text-[#192321] transition-colors hover:bg-[#edf2e5] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
