import type { IValidationFieldsError } from "../interfaces/error.interface";

class AppError extends Error {
  public readonly statusCode: number;
  public readonly errors?: IValidationFieldsError[];
  constructor(
    message: string,
    statusCode: number,
    errors?: IValidationFieldsError[],
  ) {
    super(message);
    this.statusCode = statusCode;
    if (errors !== undefined) {
      this.errors = errors;
    }

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
