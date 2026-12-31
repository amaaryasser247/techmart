import {
  CategoriesResponse,
  Category,
  CategoryDetailsResponse,
} from "@/interfaces/Category";
import { Product } from "@/interfaces/Product";
import {
  SubcategoriesResponse,
  Subcategory,
  SubcategoryDetailsResponse,
} from "@/interfaces/Subcategory";

class CategoriesService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  // 1. Get All Categories
  async getCategories(page = 1, limit = 40): Promise<CategoriesResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/categories?page=${page}&limit=${limit}`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.status}`);
    }

    return response.json();
  }

  async getAllCategories(): Promise<Category[]> {
    const firstPage = await this.getCategories(1, 40);
    const totalPages = firstPage.metadata?.numberOfPages ?? 1;

    if (totalPages <= 1) {
      return firstPage.data;
    }

    const remainingRequests = [];
    for (let page = 2; page <= totalPages; page++) {
      remainingRequests.push(this.getCategories(page, 40));
    }

    const remainingPages = await Promise.all(remainingRequests);
    return [
      ...firstPage.data,
      ...remainingPages.flatMap((res) => res.data),
    ];
  }

  // 2. Get Specific Category
  async getCategoryDetails(categoryId: string): Promise<Category | null> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/categories/${categoryId}`,
    );

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch category details: ${response.status}`);
    }

    const result: CategoryDetailsResponse = await response.json();
    return result.data;
  }

  // 3. Get All SubCategories
  async getSubCategories(page = 1, limit = 40): Promise<SubcategoriesResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/subcategories?page=${page}&limit=${limit}`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch subcategories: ${response.status}`);
    }

    return response.json();
  }

  async getAllSubCategories(): Promise<Subcategory[]> {
    const firstPage = await this.getSubCategories(1, 40);
    const totalPages = firstPage.metadata?.numberOfPages ?? 1;

    if (totalPages <= 1) {
      return firstPage.data ?? [];
    }

    const remainingRequests = [];
    for (let page = 2; page <= totalPages; page++) {
      remainingRequests.push(this.getSubCategories(page, 40));
    }

    const remainingPages = await Promise.all(remainingRequests);
    return [
      ...(firstPage.data ?? []),
      ...remainingPages.flatMap((res) => res.data ?? []),
    ];
  }

  // 4. Get Specific SubCategory
  async getSubCategoryDetails(
    subCategoryId: string,
  ): Promise<Subcategory | null> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/subcategories/${subCategoryId}`,
    );

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return null;
      }
      throw new Error(
        `Failed to fetch subcategory details: ${response.status}`,
      );
    }

    const result: SubcategoryDetailsResponse = await response.json();
    return result.data;
  }

  // 5. Get All SubCategories On Category
  async getSubCategoriesOnCategory(
    categoryId: string,
  ): Promise<Subcategory[]> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/categories/${categoryId}/subcategories`,
    );

    if (!response.ok) {
      return [];
    }

    const result: SubcategoriesResponse = await response.json();
    return result.data ?? [];
  }

  // Helper: Products by Category
  async getCategoryProducts(categoryId: string): Promise<Product[]> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products?category[in]=${categoryId}`,
    );

    if (!response.ok) {
      return [];
    }

    const result = await response.json();
    return result.data ?? [];
  }

  // Helper: Products by SubCategory
  async getSubCategoryProducts(subCategoryId: string): Promise<Product[]> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products?subcategory[in]=${subCategoryId}`,
    );

    if (!response.ok) {
      return [];
    }

    const result = await response.json();
    return result.data ?? [];
  }
}

export const categoriesService = new CategoriesService();
