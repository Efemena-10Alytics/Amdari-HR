/**
 * Thin fetch client for the Amdari API.
 *
 * The HR portal talks to the dedicated `/hr/...` section described in the
 * HR Portal Auth & Staff Roles guide. Those routes sit behind `hr.only`, which
 * requires both the `hr-personnel` staff slug and a token minted by
 * `POST /hr/auth/login` — a wildcard token from the main portal is rejected
 * with 403, so the HR session is kept in its own storage key.
 */

/** Stays empty when unconfigured; callers gate their requests on `!!apiBaseURL`. */
export const apiBaseURL = process.env.NEXT_PUBLIC_API_URL ?? "";

/** The API's envelope: every response carries success, message and data. */
export type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
};

export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function messageFrom(body: unknown, fallback: string): string {
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    if (typeof record.message === "string" && record.message) return record.message;

    // 422 bodies put the field errors under `errors`.
    const errors = record.errors;
    if (errors && typeof errors === "object") {
      const first = Object.values(errors as Record<string, unknown>)[0];
      if (Array.isArray(first) && typeof first[0] === "string") return first[0];
      if (typeof first === "string") return first;
    }
  }
  return fallback;
}

export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string | null;
  signal?: AbortSignal;
};

/** Performs one API call and unwraps the envelope, throwing ApiError on failure. */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!apiBaseURL) {
    throw new ApiError(
      "The API base URL is not configured. Set NEXT_PUBLIC_API_URL.",
      0,
      null,
    );
  }

  const { method = "GET", body, token, signal } = options;

  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${apiBaseURL}/${path.replace(/^\//, "")}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("Network error. Check your connection and try again.", 0, null);
  }

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    throw new ApiError(
      messageFrom(parsed, `Request failed with status ${response.status}.`),
      response.status,
      parsed,
    );
  }

  const envelope = parsed as ApiEnvelope<T> | null;
  if (envelope && envelope.success === false) {
    throw new ApiError(messageFrom(parsed, "Request failed."), response.status, parsed);
  }

  return (envelope?.data ?? null) as T;
}

export function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

/**
 * Laravel's 422 body, flattened to one message per field, so a form can show
 * the API's own validation next to the input that caused it.
 */
export function fieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError) || error.status !== 422) return {};

  const body = error.data;
  if (!body || typeof body !== "object") return {};

  const errors = (body as Record<string, unknown>).errors;
  if (!errors || typeof errors !== "object") return {};

  const flattened: Record<string, string> = {};
  for (const [field, messages] of Object.entries(errors as Record<string, unknown>)) {
    if (Array.isArray(messages) && typeof messages[0] === "string") {
      flattened[field] = messages[0];
    } else if (typeof messages === "string") {
      flattened[field] = messages;
    }
  }
  return flattened;
}
