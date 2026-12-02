// Resources
import { createFileRoute } from "@tanstack/react-router";
import { Route as AuthRoute } from "../_authenticated";
import { getUsersServers } from "@/lib/user";
import { m } from "@/paraglide/messages";

// Components
import ServerCard from "@/components/ui/server-card";
import StatisticBox from "@/components/ui/statistic-box";

/** The home page of the panel. */
const Home = () => {
  // Hooks
  const { user } = AuthRoute.useRouteContext();
  // oxlint-disable-next-line no-use-before-define
  const { servers } = Route.useLoaderData();

  return (
    <div className={"flex flex-col gap-3 prose"}>
      <div className={"prose mb-4"}>
        <h1>{m["headings.welcome"]({ username: user.username })}</h1>
        <p>{m["pages.dashboard.description"]()}</p>
      </div>
      <StatisticBox
        label={m["components.statistics.total_servers"]()}
        value={m["components.statistics.server_count"]({ count: servers.length })}
      />
      <ServerCard
        id={"abcd-1234"}
        name={"Test Server"}
        description={"My first server!"}
        serverType={"Minecraft Vanilla"}
        address={"ca1.inticate.com:25565"}
        state={"online"}
      />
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
