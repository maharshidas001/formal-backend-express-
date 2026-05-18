import { AppError } from "./appError.js";

export class ValidationError extends AppError {
  constructor(errors = [], message = 'Validation Error!') {
    super(message, 400);

    this.errors = errors;
  }
};

export class NotFoundError extends AppError {
  constructor(message = "Resource Not Found") {
    super(message, 404);
  }
};

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
};

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403);
  }
};

export class ConflictError extends AppError {
  constructor(message = 'Already exists!') {
    super(message, 409);
  }
};

export class InternalServerError extends AppError {
  constructor(message = "Internal Server Error") {
    super(message, 500);
  }
};