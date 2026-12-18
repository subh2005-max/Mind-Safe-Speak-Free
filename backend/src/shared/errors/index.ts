export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, code = 'INTERNAL_SERVER_ERROR', isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource conflict', code = 'CONFLICT') {
    super(message, 409, code);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'AUTH_REQUIRED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Access forbidden', code = 'FORBIDDEN') {
    super(message, 403, code);
  }
}

export class MutedError extends AppError {
  public readonly muteUntil: string | null;

  constructor(muteUntil: string | null = null) {
    super(
      muteUntil
        ? `Your account is temporarily muted until ${muteUntil} due to community safety review.`
        : 'Your account is temporarily muted due to community safety review.',
      403,
      'MUTED'
    );
    this.muteUntil = muteUntil;
  }
}

export class ValidationError extends AppError {
  public readonly details: any;

  constructor(message = 'Validation failed', details: any = null) {
    super(message, 422, 'VALIDATION_FAILED');
    this.details = details;
  }
}

export class MessageBlockedError extends AppError {
  public readonly details: any;

  constructor(message = 'Message blocked by safety shield', details: any = null) {
    super(message, 422, 'MESSAGE_BLOCKED');
    this.details = details;
  }
}

export class CrisisDetectedError extends AppError {
  public readonly resources: any;

  constructor(resources: any) {
    super('Immediate crisis intervention active', 422, 'CRISIS_INTERVENTION_ACTIVE');
    this.resources = resources;
  }
}

export class RateLimitedError extends AppError {
  constructor(message = 'Rate limit exceeded. Please slow down.') {
    super(message, 429, 'RATE_LIMITED');
  }
}

export class AIUnavailableError extends AppError {
  constructor(message = 'AI companion is temporarily unavailable. Please try the canned resources.') {
    super(message, 503, 'AI_UNAVAILABLE');
  }
}
