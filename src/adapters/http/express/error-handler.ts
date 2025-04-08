import { NextFunction, Request, Response } from "express";

import { handleError } from "@/src/adapters/errors/api-errors";

import { serverLogger } from "../../logging";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const apiError = handleError(error);

  serverLogger.error(`[API Error] ${req.method} ${req.path}:`, {
    name: apiError.name,
    message: apiError.message,
    statusCode: apiError.statusCode,
    code: apiError.code,
    details: apiError.details,
    stack: process.env.NODE_ENV !== "production" ? apiError.stack : undefined,
  });

  const errorResponse = apiError.toJSON();

  if (process.env.NODE_ENV !== "production") {
    errorResponse.details = {
      ...errorResponse.details,
      stack: apiError.stack,
    };
  }

  res.status(apiError.statusCode).json(errorResponse);
};
