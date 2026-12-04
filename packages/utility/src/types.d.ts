// Resources
import type { ReactNode } from "react";

/** The structure of a components children. */
export type Children<TType = ReactNode, TOptional extends boolean = false> = TOptional extends true
  ? {
      children?: TType;
    }
  : {
      children: TType;
    };

/** The class name attribute of a component. */
export type ClassName<TOptional extends boolean = true> = TOptional extends true
  ? { className?: string }
  : { className: string };

/** The structure of a Node.js package. */
export interface Package {
  name: string;
  version: string;
}

/** A possibly 'undefined' value. */
export type Possible<TType> = TType | undefined;

/** .NET problem details response. */
export interface ProblemDetails {
  title: string;
  status: number;
  detail: string;
}

/** An API error response. */
export interface APIError {
  info?: ProblemDetails;
  status?: number;
}

/** The levels a user's role can hold. */
export type UserRole = "Client" | "Admin" | "SuperAdmin";

/** The data returned by the GitHub API for a specific repository's information. */
export interface GithubRepositoryResponse {
  full_name: string;
  stargazers_count: number;
}
