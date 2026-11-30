// Resources
import { getUser } from "@/lib/user";
import { createFileRoute, redirect } from "@tanstack/react-router";

/** A layout for making sure the page can only be visited by unauthenticated user's. */
export const Route = createFileRoute("/_unauthenticated")({
  beforeLoad: async () => {
    const user = await getUser();

    /* If the user's session already exists, bring them to the dashboard. */
    if (user) {
      throw redirect({
        to: "/",
      });
    }
  },
});
