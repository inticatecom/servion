// Resources
import { defineConfig } from "orval";
import { environment } from "@servion/config";

/** The Orval configuration for generating backend API query types. */
const configuration = defineConfig({
  api: {
    input: {
      target: `http://localhost:${environment.SERVER_PORT}/openapi/v1.json`,
    },
    output: {
      baseUrl: `http://localhost:${environment.SERVER_PORT}`,
      clean: true,
      client: "react-query",
      httpClient: "fetch",
      mode: "tags-split",
      override: {
        fetch: {
          forceSuccessResponse: true,
        },
        mutator: {
          name: "httpClient",
          path: "./src/lib/utils.ts",
        },
        query: {
          options: {
            staleTime: 10_000,
          },
          signal: true,
          usePrefetch: true,
        },
      },
      schemas: "./src/generated/api/models",
      target: "./src/generated/api/endpoints.ts",
    },
  },
});

export default configuration;
