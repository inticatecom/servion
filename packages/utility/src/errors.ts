/** A base app error. */
abstract class ApplicationError extends Error {
  /** The code of the error. */
  public abstract readonly code: string;

  /**
   * @param message The message of the error.
   */
  protected constructor(message: string) {
    super(message);
    this.name = "ApplicationError";
  }
}

/** An error representing something that went wrong internally, something that wasn't expected. */
export class InternalError extends ApplicationError {
  public readonly code = "INTERNAL_ERROR";

  /**
   * @param note A note for the error.
   */
  public constructor(note?: string) {
    super(`Something went wrong internally: ${note ?? "N/A"}`);
    this.name = "InternalError";
  }
}

/** An error representing an insufficient permissions issue. */
export class ForbiddenError extends ApplicationError {
  public readonly code = "FORBIDDEN_ERROR";

  public constructor() {
    super("You do not have access to this resource.");
    this.name = "ForbiddenError";
  }
}
