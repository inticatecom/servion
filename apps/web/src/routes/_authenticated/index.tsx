// Resources
import { createFileRoute } from "@tanstack/react-router";
import { Route as AuthRoute } from "../_authenticated";

/** The home page of the panel. */
const Home = () => {
  // Hooks
  const { user } = AuthRoute.useRouteContext();

  console.log(user);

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
});
