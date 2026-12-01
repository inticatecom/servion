// Resources
import { createMiddleware } from "@tanstack/react-start";
import { isUser, type User } from "@/lib/auth";
import { environment } from "@servion/config";
import type { Possible } from "@servion/utility";

/** The context attached to each request for authentication information. */
export interface AuthenticationContext {
  user: Possible<User>;
}

/** Forward the incoming cookie to the API to verify authentication. */
const authenticatedMiddleware = createMiddleware().server(async ({ next, request }) => {
  /** The user's data if found. */
  const response = await fetch(`http://localhost:${environment.SERVER_PORT}/api/users`, {
    cache: "no-store",
    headers: {
      Cookie: request.headers.get("cookie") ?? "",
    },
    method: "GET",
  });

  /* Ensure the user is authorized. */
  if (response.status === 401) {
    return next<AuthenticationContext>({ context: { user: undefined } });
  }

  /* Ensure no other errors occurred. */
  if (!response.ok) {
    throw new Error("Unable to verify authentication");
  }

  /* Parse the JSON body. */
  const data: unknown = await response.json();

  /* Validate the user structure. */
  if (!isUser(data)) {
    throw new Error("Invalid user response");
  }

  /* Provide the user data in the request's context. */
  return next<AuthenticationContext>({
    context: {
      user: data,
    },
  });
});

export default authenticatedMiddleware;
