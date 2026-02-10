import { NODE_ENV } from "../../../../config/config.service.js";

export function globalErrorHandling(error, req, res, next) {
  const status = error.cause?.status ?? 500;
  return res.status(status).json({
    error_message:
      status == 500
        ? "something went wrong"
        : (error.message ?? "something went wrong"),
    stack: NODE_ENV == "development" ? error.stack : undefined,
  });
}

export function notFoundException(msg) {
  throw new Error(msg, 404);
}

export function conflictException(msg) {
  throw new Error(msg, 409);
}
