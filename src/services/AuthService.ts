import { getSession } from "next-auth/react";

interface SignInResponse {
  message: string;
  user: {
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface SignUpResponse {
  message?: string;
  statusMsg?: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
  token?: string;
  errors?: {
    msg?: string;
  };
}

export interface ApiResult<T = Record<string, unknown>> {
  ok: boolean;
  data: T;
  message?: string;
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
  phone: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  password: string;
  rePassword: string;
}

class AuthService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async #resolveToken(token?: string): Promise<string> {
    if (token) return token;
    if (typeof window !== "undefined") {
      const session = await getSession();
      return session?.user?.token ?? "";
    }
    return "";
  }

  async signIn(email: string, password: string): Promise<SignInResponse> {
    const response = await fetch(this.#baseURL + "/api/v1/auth/signin", {
      body: JSON.stringify({
        email,
        password,
      }),
      headers: {
        "content-type": "application/json",
      },
      method: "post",
    });

    const signInResponse = await response.json();
    return signInResponse;
  }

  async signUp(
    payload: SignUpPayload,
  ): Promise<{ ok: boolean; data: SignUpResponse }> {
    const response = await fetch(this.#baseURL + "/api/v1/auth/signup", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data: SignUpResponse = await response.json();
    return { ok: response.ok, data };
  }

  // Step 1: Forgot Password — sends reset code to email
  async forgotPassword(email: string): Promise<ApiResult> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/auth/forgotPasswords`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      },
    );
    const data = await response.json();
    return {
      ok: response.ok,
      data,
      message: data?.message || data?.errors?.msg,
    };
  }

  // Step 2: Verify Reset Code
  async verifyResetCode(resetCode: string): Promise<ApiResult> {
    const response = await fetch(
      `${this.#baseURL}/api/v1/auth/verifyResetCode`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ resetCode }),
      },
    );
    const data = await response.json();
    return {
      ok: response.ok && data?.status === "Success",
      data,
      message: data?.message || data?.status,
    };
  }

  // Step 3: Reset Password
  async resetPassword(
    email: string,
    newPassword: string,
  ): Promise<ApiResult<{ token?: string; message?: string }>> {
    const response = await fetch(`${this.#baseURL}/api/v1/auth/resetPassword`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, newPassword }),
    });
    const data = await response.json();
    return {
      ok: response.ok && Boolean(data?.token),
      data,
      message: data?.message || data?.errors?.msg,
    };
  }

  // Update Logged User Profile Data
  async updateLoggedUserData(
    payload: UpdateProfilePayload,
    token?: string,
  ): Promise<
    ApiResult<{
      message?: string;
      user?: { name: string; email: string; role: string };
    }>
  > {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(`${this.#baseURL}/api/v1/users/updateMe/`, {
      method: "PUT",
      headers: {
        token: authToken,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return {
      ok: response.ok && data?.message === "success",
      data,
      message: data?.errors?.msg || data?.message,
    };
  }

  // Change Logged User Password
  async changeMyPassword(
    payload: ChangePasswordPayload,
    token?: string,
  ): Promise<
    ApiResult<{
      message?: string;
      token?: string;
      user?: { name: string; email: string; role: string };
    }>
  > {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(
      `${this.#baseURL}/api/v1/users/changeMyPassword`,
      {
        method: "PUT",
        headers: {
          token: authToken,
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );
    const data = await response.json();
    return {
      ok: response.ok && data?.message === "success",
      data,
      message: data?.errors?.msg || data?.message,
    };
  }
}

export const authService = new AuthService();
