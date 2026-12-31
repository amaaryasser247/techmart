import { Product } from "@/interfaces/Product";

interface ProductsResponse {
  results: number;
  metadata?: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: Product[];
}

class ProductsService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async getProductsPage(page = 1, limit = 40): Promise<ProductsResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products?page=${page}&limit=${limit}`,
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    return response.json();
  }

  async getProducts(): Promise<Product[]> {
    
    const firstPage = await this.getProductsPage(1, 40);
    const totalPages = firstPage.metadata?.numberOfPages ?? 1;

   

    if (totalPages <= 1) {
      return firstPage.data ?? [];
    }

    const remainingRequests = [];
    for (let page = 2; page <= totalPages; page++) {
      remainingRequests.push(this.getProductsPage(page, 40));
    }

    const remainingPages = await Promise.all(remainingRequests);
    return [
      ...(firstPage.data ?? []),
      ...remainingPages.flatMap((res) => res.data ?? []),
    ];
  }

  async getProductDetails(productId: string): Promise<Product | null> {
    const response = await fetch(
      this.#baseURL + "/api/v1/products/" + productId,
    );
    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch product details: ${response.status}`);
    }
    const productDetailsResponse = await response.json();

    return productDetailsResponse.data ?? null;
  }

  async getRelatedProducts(
    categoryId: string,
    excludeProductId: string,
    limit = 4,
  ): Promise<Product[]> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products?category[in]=${categoryId}&limit=${limit + 2}`,
    );
    if (!response.ok) return [];
    const json: ProductsResponse = await response.json();
    return (json.data ?? [])
      .filter((p) => (p._id || p.id) !== excludeProductId)
      .slice(0, limit);
  }
}

export const productsService = new ProductsService();
