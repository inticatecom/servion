// Resources
import { createFileRoute } from "@tanstack/react-router";
import { ForbiddenError } from "@servion/utility/errors";

/** The admin layout. */
export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: ({ context }) => {
    const {
      user: { roles },
    } = context;

    if (!roles.includes("Admin") || !roles.includes("SuperAdmin")) {
      throw new ForbiddenError();
    }
  },
});
