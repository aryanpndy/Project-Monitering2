import { Response, NextFunction } from 'express';
import { sendError } from '../utils/response';
import { AuthenticatedRequest, UserRole } from '../types/index';

export const authorize = (allowedRoles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, 'User not authenticated', 401);
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      sendError(res, `Forbidden: role '${req.user.role}' is not authorized to access this resource`, 403);
      return;
    }

    next();
  };
};
