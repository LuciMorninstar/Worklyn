import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";
import { ZodError } from "zod";
import jwt from "jsonwebtoken";
import { Prisma } from "../generated/prisma/client";

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  let status = 500;
  let message = "Internal Server Error";

  if (err instanceof AppError) {
    status = err.statusCode;
    message = err.message;
  } else if (err instanceof ZodError) {
    status = 400;
    message = err.issues.map((i) => i.message).join(",");
  } else if (err instanceof jwt.JsonWebTokenError) {
    status = 401;
    message = "Invalid or expired token";
  } else if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2002"
  ) {
    status = 409;
    message = "Record already exists";
  } else {
    console.error(err);
  }
  return res.status(status).json({ success: false, message });
};
