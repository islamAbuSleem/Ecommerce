import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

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
  // answers) keeps every page on its skeleton forever. Render cold starts can
  // take close to a minute, so allow 60s before surfacing the error + Retry.
  timeout: 60_000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

const NETWORK_RETRY_DELAY_MS = 1000;
const retriedRequests = new WeakSet<InternalAxiosRequestConfig>();

function shouldRetryOnce(err: AxiosError): boolean {
  if (err.response || !err.config) return false;
  if (axios.isCancel(err)) return false;
  if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") return false;
  const method = err.config.method?.toLowerCase();
  if (method !== "get" && method !== "head") return false;
  return !retriedRequests.has(err.config);
}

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
  async (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<{ message?: string | string[] }>;
      if (shouldRetryOnce(err) && err.config) {
        retriedRequests.add(err.config);
        await new Promise((resolve) => setTimeout(resolve, NETWORK_RETRY_DELAY_MS));
        return api.request(err.config);
      }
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
