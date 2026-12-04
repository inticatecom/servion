// Resources
import { getUser } from "@/lib/user";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import type { Children } from "@servion/utility";
import { getRepositoryStatistics } from "@/lib/repository";

// Components
import Header from "@/components/ui/layout/header";

/** The actual layout to render authenticated pages under. */
const AuthenticatedLayout = ({ children }: Children) => {
  // oxlint-disable-next-line no-use-before-define
  const { user } = Route.useRouteContext();
  // oxlint-disable-next-line no-use-before-define
  const { repository } = Route.useLoaderData();

  return (
    <div>
      <Header user={user} repository={{ path: repository.name, stars: repository.stars }} />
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
  loader: async () => {
    const repository = await getRepositoryStatistics();
    return { repository };
  },
});
