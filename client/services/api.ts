import axios, { AxiosError } from "axios";

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
  // Without this a hung connection (e.g. a sleeping Render instance that never
  // answers) keeps every page on its skeleton forever. 20s is long enough for a
  // normal cold start and short enough that the error state + Retry is reachable.
  timeout: 20_000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

function getMessage(payload: unknown): string | null {
  if (payload && typeof payload === "object") {
    const record = payload as { message?: unknown };
    if (Array.isArray(record.message)) return record.message.join(", ");
    if (typeof record.message === "string" && record.message.length > 0) {
      return record.message;
    }
  }
  return null;
}

api.interceptors.response.use(
  (response) => {
    const payload = response.data as { success?: unknown } | null;
    if (payload && typeof payload === "object" && "success" in payload && payload.success === false) {
      throw new ApiError(getMessage(payload) ?? "Request failed", response.status);
    }
    return response;
  },
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<{ message?: string | string[] }>;
      if (!err.response) {
        if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
          return Promise.reject(
            new ApiError("The server took too long to respond. Try again."),
          );
        }
        return Promise.reject(new ApiError("Something went wrong. Try again."));
      }
      if (err.response.status === 401) {
        return Promise.reject(
          new ApiError(
            getMessage(err.response.data) ?? "Session expired. Please sign in again.",
            err.response.status,
          ),
        );
      }
      return Promise.reject(
        new ApiError(
          getMessage(err.response.data) ?? "Something went wrong. Try again.",
          err.response.status,
        ),
      );
    }
    return Promise.reject(error instanceof Error ? error : new Error("Something went wrong. Try again."));
  },
);
