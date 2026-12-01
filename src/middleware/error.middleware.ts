import type { NextFunction, Request, Response } from "express";
import type { IErrorResponse } from "../interfaces/error.interface";
import AppError from "../utils/appError";

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const appError = err instanceof AppError;

  const response: IErrorResponse = {
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors,
  };

  res.status(err.statusCode).json(response);
};

export default globalErrorHandler;
