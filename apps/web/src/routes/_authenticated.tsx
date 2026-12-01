// Resources
import { getUser } from "@/lib/user";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import type { Children } from "@servion/utility";

// Components
import Header from "@/components/ui/layout/header";

/** The actual layout to render authenticated pages under. */
const AuthenticatedLayout = ({ children }: Children) => {
  // oxlint-disable-next-line no-use-before-define
  const { user } = Route.useRouteContext();

  return (
    <div>
      <Header user={user} />
      <main className={"p-7"}>{children}</main>
    </div>
  );
};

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
