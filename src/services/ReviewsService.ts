import { getSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";
import {
  Review,
  ReviewDetailsResponse,
  ReviewMutationResult,
  ReviewPayload,
  ReviewsResponse,
} from "@/interfaces/Review";

class ReviewsService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async #resolveToken(token?: string): Promise<string> {
    if (token) return token;
    if (typeof window !== "undefined") {
      const session = await getSession();
      return session?.user?.token ?? "";
    }
    return "";
  }

  getUserIdFromToken(token?: string): string | null {
    if (!token) return null;
    try {
      const user = jwtDecode<{ id?: string }>(token);
      return user?.id ?? null;
    } catch {
      return null;
    }
  }

  // 1. Create Review For Product (nested)
  async createReviewForProduct(
    productId: string,
    payload: ReviewPayload,
    token?: string,
  ): Promise<ReviewMutationResult> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(
      `${this.#baseURL}/api/v1/products/${productId}/reviews`,
      {
        method: "POST",
        headers: {
          token: authToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    const json = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        message:
          json?.errors?.[0]?.msg ||
          json?.message ||
          "Could not submit your review.",
      };
    }

    return { ok: true, data: json.data };
  }

  // 2. Get Reviews For Product (nested)
  async getReviewsForProduct(
    productId: string,
    page = 1,
    limit = 10,
  ): Promise<ReviewsResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/products/${productId}/reviews?page=${page}&limit=${limit}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return {
        results: 0,
        metadata: { currentPage: 1, numberOfPages: 0, limit },
        data: [],
      };
    }

    return response.json();
  }

  // 3. Get All Reviews
  async getAllReviews(page = 1, limit = 20): Promise<ReviewsResponse> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/reviews?page=${page}&limit=${limit}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch reviews: ${response.status}`);
    }

    return response.json();
  }

  // 4. Get Review By Id
  async getReviewById(reviewId: string): Promise<Review | null> {
    const response = await fetch(`${this.#baseURL}/api/v1/reviews/${reviewId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch review: ${response.status}`);
    }

    const result: ReviewDetailsResponse = await response.json();
    return result.data;
  }

  // 5. Update Review (owner only)
  async updateReview(
    reviewId: string,
    payload: ReviewPayload,
    token?: string,
  ): Promise<ReviewMutationResult> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(`${this.#baseURL}/api/v1/reviews/${reviewId}`, {
      method: "PUT",
      headers: {
        token: authToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const json = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        message:
          json?.errors?.[0]?.msg ||
          json?.message ||
          "Could not update your review.",
      };
    }

    return { ok: true, data: json.data };
  }

  // 6. Delete Review (owner/admin)
  async deleteReview(
    reviewId: string,
    token?: string,
  ): Promise<{ ok: boolean; message?: string }> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(`${this.#baseURL}/api/v1/reviews/${reviewId}`, {
      method: "DELETE",
      headers: {
        token: authToken,
      },
    });

    if (response.status === 204 || response.ok) {
      return { ok: true };
    }

    let message = "Could not delete this review.";
    try {
      const json = await response.json();
      message = json?.message || message;
    } catch {
      // ignore empty body
    }
    return { ok: false, message };
  }
}

export const reviewsService = new ReviewsService();
