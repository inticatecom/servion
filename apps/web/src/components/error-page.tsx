// Resources
import { m } from "@/paraglide/messages";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { ForbiddenError } from "@servion/utility/errors";

// Components
import { Button } from "./untitled/base/buttons/button";

/** The structure of the public data of a known error. */
export interface KnownError {
  title: string;
  description: string;
}

/** Known error public data. */
export const KNOWN_ERRORS = {
  [new ForbiddenError().message]: {
    description: "You do not have access to this resource.",
    title: "Access Forbidden",
  },
  default: {
    description: "The provided error does not have a description, please try again.",
    title: "Unknown Error",
  },
} satisfies Record<string, KnownError>;

/** A page representing an error state. */
const ErrorPage = ({ error }: ErrorComponentProps) => {
  /* Extract public data based on error. */
  const { title, description } =
    (error instanceof Error ? KNOWN_ERRORS[error.message] : undefined) ?? KNOWN_ERRORS.default;

  return (
    <div className={"w-full h-screen flex justify-center items-center"}>
      <div className={"prose text-center"}>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className={"flex justify-center items-center gap-2"}>
          <Button href={"/"}>{m["common.home"]()}</Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
