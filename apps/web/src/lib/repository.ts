// Resources
import type { GithubRepositoryResponse } from "@servion/utility";
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

/**
 * Determines whether or not the provided data is a GitHub repository API response.
 *
 * @param data The data.
 *
 * @returns A boolean representing whether the data meets the requirements.
 */
export const isRepositoryStatistics = (data: unknown): data is GithubRepositoryResponse =>
  data !== null && typeof data === "object" && "owner" in data;

/** Gets repository statistics from the official repository. */
export const getRepositoryStatistics = createServerFn({ method: "GET" }).handler(async () => {
  const response = await fetch("https://api.github.com/repos/inticatecom/servion");
  const repository = (await response.json()) as unknown;

  if (!isRepositoryStatistics(repository)) {
    throw new Error("Invalid repository data in response. Check GitHub status.");
  }

  setResponseHeader(
    "Cache-Control",
    "public, max-age=900, s-maxage=900, stale-while-revalidate=300",
  );

  return {
    name: repository.full_name,
    stars: repository.stargazers_count,
  };
});
