// Resources
import { getUser } from "@/lib/user";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import type { Children } from "@servion/utility";

// TODO: Attach header here since it's only available to authenticated user's.
/** The actual layout to render authenticated pages under. */
const AuthenticatedLayout = ({ children }: Children) => <div>{children}</div>;

/** A layout for protecting pages to authenticated user's. */
export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async () => {
    const user = await getUser();

    /* If user session does not exist, redirect to login page. */
    if (!user) {
      throw redirect({ to: "/auth/login" });
    }

    return { user };
  },
  component: () => (
    <AuthenticatedLayout>
      <Outlet />
    </AuthenticatedLayout>
  ),
});
