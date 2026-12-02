// Resources
import { m } from "@/paraglide/messages";

// Components
import { BadgeWithDot } from "../untitled/base/badges/badges";
import Card from "./card";

// Icons
import { Server } from "lucide-react";

/** The properties required for the server-card component. */
export interface ServerCardProperties {
  id: string;
  name: string;
  description: string;
  serverType: string;
  address: string;
  state: "online" | "offline";
}

/** An informational card used to display brief information about a server. */
const ServerCard = ({
  name,
  state,
  description,
  serverType,
  address,
  id,
}: ServerCardProperties) => (
  <a href={`/servers/${id}`} className={"no-underline!"}>
    <Card
      className={
        "not-prose flex w-full min-w-0 flex-col gap-4 rounded-xl border-secondary bg-black p-4 shadow-xs sm:p-5"
      }
    >
      <div className={"flex flex-wrap items-start gap-3"}>
        <div
          className={
            "flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-solid text-primary_on-brand"
          }
        >
          <Server aria-hidden className={"size-5"} />
        </div>
        <div className={"min-w-0 flex-1"}>
          <h2 className={"text-md font-semibold wrap-break-word text-primary"}>{name}</h2>
          <p className={"text-sm wrap-break-word text-tertiary"}>{description}</p>
        </div>
        <BadgeWithDot size={"sm"} color={state === "online" ? "success" : "gray"}>
          {state === "online" ? m["common.online"]() : m["common.offline"]()}
        </BadgeWithDot>
      </div>
      <dl className={"flex flex-wrap gap-x-8 gap-y-3 border-t border-secondary pt-3"}>
        <div className={"min-w-0"}>
          <dt className={"text-xs font-medium text-tertiary"}>{m["components.server.type"]()}</dt>
          <dd className={"mt-0.5 text-sm wrap-break-word text-secondary"}>{serverType}</dd>
        </div>
        <div className={"min-w-0"}>
          <dt className={"text-xs font-medium text-tertiary"}>
            {m["components.server.address"]()}
          </dt>
          <dd className={"mt-0.5 font-mono text-sm wrap-break-word text-secondary"}>{address}</dd>
        </div>
      </dl>
    </Card>
  </a>
);

export default ServerCard;
