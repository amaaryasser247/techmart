export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubcategoriesMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
}

export interface SubcategoriesResponse {
  results: number;
  metadata: SubcategoriesMetadata;
  data: Subcategory[];
}

export interface SubcategoryDetailsResponse {
  data: Subcategory;
}
