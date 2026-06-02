import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';
import { sendError } from '../utils/response';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = error.status || error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  logger.error(`[${req.method}] ${req.path} - Status: ${statusCode} - Error: ${message} - Stack: ${error.stack}`);

  const errors = process.env.NODE_ENV === 'development' ? { stack: error.stack } : undefined;

  sendError(res, message, statusCode, errors);
};
