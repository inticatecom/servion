// Resources
import { createFileRoute } from "@tanstack/react-router";
import { Route as AuthRoute } from "../_authenticated";

/** The home page of the panel. */
const Home = () => {
  // Hooks
  const { user } = AuthRoute.useRouteContext();

  return (
    <div className={"prose p-5"}>
      <h1>{`Welcome, ${user.userName}`}</h1>
      <p>{user.email}</p>
    </div>
  );
};

/** The home page route. */
export const Route = createFileRoute("/_authenticated/")({
  component: Home,
});
