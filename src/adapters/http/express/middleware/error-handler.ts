import { ErrorRequestHandler } from "express";
import { z } from "zod";

import { handleError } from "@/src/adapters/errors/api-errors";
import { serverLogger } from "@/src/adapters/logging";
import { LstNotFoundError } from "@/src/core/usecases/fetch-apr-from-sentio";

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  serverLogger.error("Global error handler caught:", error);

  if (error instanceof z.ZodError) {
    res.status(400).json({
      error: "Invalid request parameters",
      details: error.errors,
    });
    return;
  }

  if (error instanceof LstNotFoundError) {
    res.status(404).json({
      error: "Lst not found",
      details: error.message,
    });
  }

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
