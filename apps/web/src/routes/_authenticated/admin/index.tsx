// Resources
import { createFileRoute } from "@tanstack/react-router";

/** The root admin dashboard. */
const AdminHome = () => <div>{"Hello admin!"}</div>;

/** The admin dashboard route. */
export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminHome,
});
