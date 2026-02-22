import { ZodError, z } from 'zod';
import { logger } from './logger.middleware.js';

export class AppError extends Error {
    constructor(statusCode, message, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, AppError.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}

export const errorHandler = (err, req, res, next) => {
    // Default error values
    let statusCode = 500;
    let message = 'Internal Server Error';
    let errors = undefined;

    // Handle Zod validation errors
    if (err instanceof ZodError) {
        statusCode = 400;
        message = 'Validation Error';
        errors = z.treeifyError(err);
    }
    // Handle custom application errors
    else if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    // Handle database errors (PostgreSQL)
    else if (err.code) {
        switch (err.code) {
            case '23505': // Unique violation
                statusCode = 409;
                message = 'Resource already exists';
                break;
            case '23503': // Foreign key violation
                statusCode = 400;
                message = 'Invalid reference';
                break;
            case '23502': // Not null violation
                statusCode = 400;
                message = 'Required field missing';
                break;
            default:
                statusCode = 500;
                message = 'Database error';
        }
    }
    // Handle generic errors
    else if (err instanceof Error) {
        message = err.message;
    }

    // Log the error
    logger.error('Error occurred', {
        statusCode,
        message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
    });

    // Send error response
    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
        // Include stack trace only in development
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
};

/**
 * 404 Not Found handler
 * Use this before the error handler to catch undefined routes
 */
export const notFoundHandler = (req, res, next) => {
    const error = new AppError(404, `Route ${req.originalUrl} not found`);
    next(error);
};
