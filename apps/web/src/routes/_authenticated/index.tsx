// Resources
import { createFileRoute } from "@tanstack/react-router";
import { Route as AuthRoute } from "../_authenticated";
import { getUsersServers } from "@/lib/user";

/** The home page of the panel. */
const Home = () => {
  // Hooks
  const { user } = AuthRoute.useRouteContext();
  // oxlint-disable-next-line no-use-before-define
  const { servers } = Route.useLoaderData();

  console.log(servers);

  return (
    <div className={"prose"}>
      <h1>{`Welcome, ${user.username}`}</h1>
      <p>{user.email}</p>
    </div>
  );
};

/** The home page route. */
export const Route = createFileRoute("/_authenticated/")({
  component: Home,
  loader: async () => {
    const servers = await getUsersServers();
    return { servers };
  },
});
