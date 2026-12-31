import {
  Brand,
  BrandDetailsResponse,
  BrandsResponse,
} from "@/interfaces/Brand";
import { Product } from "@/interfaces/Product";

class BrandsService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async getBrands(page = 1, limit = 40): Promise<BrandsResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/brands?page=${page}&limit=${limit}`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch brands: ${response.status}`);
    }

    return response.json();
  }

  async getAllBrands(): Promise<Brand[]> {
    const firstPage = await this.getBrands(1, 40);
    const totalPages = firstPage.metadata?.numberOfPages ?? 1;

    if (totalPages <= 1) {
      return firstPage.data;
    }

    const remainingRequests = [];
    for (let page = 2; page <= totalPages; page++) {
      remainingRequests.push(this.getBrands(page, 40));
    }

    const remainingPages = await Promise.all(remainingRequests);
    return [
      ...firstPage.data,
      ...remainingPages.flatMap((res) => res.data),
    ];
  }

  async getBrandDetails(brandId: string): Promise<Brand | null> {
    const response = await fetch(`${this.#baseURL}/api/v1/brands/${brandId}`);

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch brand details: ${response.status}`);
    }

    const brandDetailsResponse: BrandDetailsResponse = await response.json();
    return brandDetailsResponse.data;
  }

  async getBrandProducts(brandId: string): Promise<Product[]> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products?brand=${brandId}`,
    );

    if (!response.ok) {
      return [];
    }

    const productsResponse = await response.json();
    return productsResponse.data ?? [];
  }
}

export const brandsService = new BrandsService();
