// Resources
import { createServerFn } from "@tanstack/react-start";
import authenticatedMiddleware from "@/middlewares/authenticated-middleware";
import { getApiUsersServers } from "@/generated/api";
import { getRequestHeader } from "@tanstack/react-start/server";

/** Resolve the authenticated user on the server before a protected route loads. */
export const getUser = createServerFn({ method: "GET" })
  .middleware([authenticatedMiddleware])
  .handler(({ context }) => context.user);

/** Server function for querying a user's servers. */
export const getUsersServers = createServerFn({ method: "GET", strict: false })
  .middleware([authenticatedMiddleware])
  .handler(async () => {
    const response = await getApiUsersServers({
      headers: {
        Cookie: getRequestHeader("cookie") ?? "",
      },
    });

    return response.data;
  });
