import { Notification } from '../models/Notification';
import { INotification } from '../types/index';

export class NotificationService {
  async createNotification(userId: string, title: string, message: string): Promise<INotification> {
    const notification = new Notification({
      user: userId,
      title,
      message,
    });
    return await notification.save();
  }

  async getNotifications(userId: string, skip: number, limit: number): Promise<{ data: INotification[]; total: number }> {
    const [data, total] = await Promise.all([
      Notification.find({ user: userId })
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Notification.countDocuments({ user: userId }),
    ]);
    return { data, total };
  }

  async markAsRead(notificationId: string, userId: string): Promise<INotification | null> {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { read: true },
      { new: true }
    );
    if (!notification) {
      const error: any = new Error('Notification not found or unauthorized');
      error.status = 404;
      throw error;
    }
    return notification;
  }
}
