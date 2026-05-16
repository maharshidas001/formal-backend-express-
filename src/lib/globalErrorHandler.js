import { AppError } from "../utils/appError.js";
import { ENV_CONF } from "./env.js";

export const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (!err instanceof AppError) {
    err = new AppError(err.message, err.statusCode);
  }

  return res.status(err.statusCode).json({
    success: false,
    statusCode: err.statusCode,
    status: err.status,
    message: err.message,
    stack: ENV_CONF.nodeEnv === "development" ? err.stack : undefined,
  });
};