import { ZodError } from "zod";

import { serverLogger } from "@/src/adapters/logging";

export interface ErrorDetails {
  [key: string]: unknown;
}

export interface ApiErrorResponse {
  error: string;
  message: string;
  code: string;
  details?: ErrorDetails;
}

export class BaseError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number = 500,
    public readonly code: string = "INTERNAL_SERVER_ERROR",
    public readonly details?: ErrorDetails,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON(): ApiErrorResponse {
    const response: ApiErrorResponse = {
      error: this.name,
      message: this.message,
      code: this.code,
    };

    if (this.details) {
      response.details = this.details;
    }

    return response;
  }
}

export class ValidationError extends BaseError {
  constructor(message: string, details?: ErrorDetails) {
    super(message, 400, "VALIDATION_ERROR", details);
  }
}

export class NotFoundError extends BaseError {
  constructor(resource: string) {
    super(`${resource} not found`, 404, "NOT_FOUND_ERROR");
  }
}

export class DatabaseError extends BaseError {
  constructor(message: string, details?: ErrorDetails) {
    super(message, 500, "DATABASE_ERROR", details);
  }
}

export class UnauthorizedError extends BaseError {
  constructor(message: string = "Unauthorized access") {
    super(message, 401, "UNAUTHORIZED_ERROR");
  }
}

export function handleZodError(error: ZodError): ValidationError {
  const details = error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));

  return new ValidationError("Validation failed", { issues: details });
}

export class LstNotFoundError extends Error {
  constructor() {
    super();
    this.name = "LstNotFoundError";
  }
}

export function handleError(error: unknown): BaseError {
  serverLogger.error("Error caught:", {
    error: error instanceof Error ? error.message : "Unknown error",
    stack: error instanceof Error ? error.stack : undefined,
  });

  if (error instanceof ZodError) {
    return handleZodError(error);
  }

  if (error instanceof BaseError) {
    return error;
  }

  return new BaseError(
    error instanceof Error ? error.message : "An unexpected error occurred",
  );
}
