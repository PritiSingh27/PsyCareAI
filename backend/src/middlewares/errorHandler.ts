import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { logger } from "../utils/logger.js";
import { env } from "../config/env.js";

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let errorCode = "INTERNAL_SERVER_ERROR";
  let message = "An unexpected error occurred on the server.";
  let details: any = null;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    errorCode = err.errorCode;
    message = err.message;
    details = err.details;
  } else {
    // Unhandled system or library error
    logger.error("Unhandled Error Details:", err);
    
    // In production, keep internal message private, otherwise print stack
    if (env.NODE_ENV !== "production") {
      message = err.message;
      details = { stack: err.stack };
    }
  }

  res.status(statusCode).json({
    success: false,
    message,
    code: errorCode,
    ...(details && { details }),
  });
};
