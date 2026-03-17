import { HTTP_STATUS } from "../../../constants/httpStatus";

export class AppError extends Error {
  constructor(
    public message: string,
    public code: string,
    public statusCode: number
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string) {
    super(message, "AUTH_ERROR", HTTP_STATUS.UNAUTHORIZED);
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string) {
    super(message, "FORBIDDEN", HTTP_STATUS.FORBIDDEN);
  }
}

export class ServiceError extends AppError {
    constructor(
        message: string,
        code: string,
        statusCode: number
    ) {
        super(message, code, statusCode);
    }
}