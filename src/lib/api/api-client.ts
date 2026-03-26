import { env } from "@/lib/env";

export type ApiSuccessResponse<T> = {
  success: true;
  message: string;
  data: T;
};

type ApiErrorResponse = {
  success?: false;
  message?: string;
  details?: unknown;
  issues?: {
    formErrors?: string[];
    fieldErrors?: Record<string, string[]>;
  };
};

export class ApiClientError extends Error {
  readonly statusCode: number;
  readonly details?: unknown;
  readonly fieldErrors?: Record<string, string[]>;
  readonly formErrors?: string[];

  constructor(
    message: string,
    statusCode: number,
    options?: {
      details?: unknown;
      fieldErrors?: Record<string, string[]>;
      formErrors?: string[];
    },
  ) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
    this.details = options?.details;
    this.fieldErrors = options?.fieldErrors;
    this.formErrors = options?.formErrors;
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

class ApiClient {
  private getAccessToken: (() => string | null) | null = null;

  setAccessTokenGetter(getter: () => string | null) {
    this.getAccessToken = getter;
  }

  async get<T>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  async post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: "POST", body });
  }

  async patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: "PATCH", body });
  }

  async delete<T>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: "DELETE" });
  }

  private async request<T>(path: string, options: RequestOptions = {}) {
    const headers = new Headers(options.headers);
    const token = this.getAccessToken?.();

    if (options.body !== undefined) {
      headers.set("Content-Type", "application/json");
    }

    headers.set("Accept", "application/json");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      ...options,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });

    const payload = (await response.json().catch(() => null)) as
      | ApiSuccessResponse<T>
      | ApiErrorResponse
      | null;
    const errorPayload = payload as ApiErrorResponse | null;

    if (!response.ok) {
      throw new ApiClientError(
        errorPayload?.message || "Unexpected API error",
        response.status,
        {
          details: errorPayload?.details,
          fieldErrors: errorPayload?.issues?.fieldErrors,
          formErrors: errorPayload?.issues?.formErrors,
        },
      );
    }

    if (!payload || payload.success !== true) {
      throw new ApiClientError("Invalid API response", response.status);
    }

    return payload;
  }
}

export const apiClient = new ApiClient();
