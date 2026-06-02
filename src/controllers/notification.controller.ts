import { Response, NextFunction } from 'express';
import { NotificationService } from '../services/notification.service';
import { sendSuccess } from '../utils/response';
import { getPaginationOptions, getPaginationMetadata } from '../utils/pagination';
import { AuthenticatedRequest } from '../types/index';

export class NotificationController {
  private notificationService = new NotificationService();

  getAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        const error: any = new Error('Unauthorized');
        error.status = 401;
        throw error;
      }

      const { page, limit, skip } = getPaginationOptions(req.query);
      const { data, total } = await this.notificationService.getNotifications(userId, skip, limit);
      const meta = getPaginationMetadata(page, limit, total);

      sendSuccess(res, 'Notifications retrieved successfully', data, 200, meta);
    } catch (error) {
      next(error);
    }
  };

  read = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { id } = req.params;

      if (!userId) {
        const error: any = new Error('Unauthorized');
        error.status = 401;
        throw error;
      }

      const notification = await this.notificationService.markAsRead(id, userId);
      sendSuccess(res, 'Notification marked as read successfully', notification);
    } catch (error) {
      next(error);
    }
  };
}
