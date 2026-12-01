// Resources
import type { Possible } from "@servion/utility";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combine conditional classes and resolve conflicting Tailwind utilities.
 *
 * @param inputs The class names to combine.
 *
 * @returns The resolved class names.
 */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));

/**
 * An HTTP client that automatically parses the backend data into JSON.
 *
 * @param url The URL to query.
 * @param options The request options.
 *
 * @returns The HTTP client.
 */
export const httpClient = async <TResponse>(
  url: string,
  options?: RequestInit,
): Promise<TResponse> => {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  const body = await response.text();
  const data = (body ? JSON.parse(body) : undefined) as Possible<unknown>;

  if (!response.ok) {
    throw Object.assign(new Error(response.statusText || `HTTP ${response.status}`), {
      info: data,
      status: response.status,
    });
  }

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return {
    data,
    headers: response.headers,
    status: response.status,
  } as TResponse;
};
