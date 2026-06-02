import { InspectionRepository } from '../repositories/inspection.repository';
import { IInspection } from '../types/index';
import { NotificationService } from './notification.service';

export class InspectionService {
  private inspectionRepository = new InspectionRepository();
  private notificationService = new NotificationService();

  async createInspection(data: Partial<IInspection>, userId: string): Promise<IInspection> {
    data.requester = userId as any;
    data.status = 'Pending';
    const inspection = await this.inspectionRepository.create(data);

    await this.notificationService.createNotification(
      userId,
      'Inspection Request Created',
      `Your inspection request for '${inspection.workName}' (ID: ${inspection.requestId}) has been created and is pending review.`
    );

    return inspection;
  }

  async getInspectionById(id: string): Promise<IInspection> {
    const inspection = await this.inspectionRepository.findById(id);
    if (!inspection) {
      const error: any = new Error('Inspection not found');
      error.status = 404;
      throw error;
    }
    return inspection;
  }

  async updateInspection(id: string, data: Partial<IInspection>, userRole: string, userId: string): Promise<IInspection> {
    const inspection = await this.getInspectionById(id);

    if (userRole === 'Requester') {
      if (inspection.requester._id.toString() !== userId) {
        const error: any = new Error('Unauthorized to modify this inspection request');
        error.status = 403;
        throw error;
      }
      if (inspection.status !== 'Pending') {
        const error: any = new Error('Cannot modify inspection request once reviewed');
        error.status = 400;
        throw error;
      }
      delete data.status;
    }

    const updated = await this.inspectionRepository.update(id, data);
    if (!updated) {
      const error: any = new Error('Inspection not found');
      error.status = 404;
      throw error;
    }

    return updated;
  }

  async deleteInspection(id: string, userRole: string, userId: string): Promise<void> {
    const inspection = await this.getInspectionById(id);

    if (userRole === 'Requester') {
      if (inspection.requester._id.toString() !== userId) {
        const error: any = new Error('Unauthorized to delete this inspection request');
        error.status = 403;
        throw error;
      }
      if (inspection.status !== 'Pending') {
        const error: any = new Error('Cannot delete inspection request once reviewed');
        error.status = 400;
        throw error;
      }
    }

    await this.inspectionRepository.delete(id);
  }

  async getAllInspections(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IInspection[]; total: number }> {
    return await this.inspectionRepository.findAll(filter, skip, limit);
  }

  async reviewInspection(id: string, status: 'Approved' | 'Rejected', remarks?: string): Promise<IInspection> {
    const inspection = await this.getInspectionById(id);
    if (inspection.status !== 'Pending') {
      const error: any = new Error('Inspection request has already been reviewed');
      error.status = 400;
      throw error;
    }

    const updated = await this.inspectionRepository.update(id, { status, remarks });
    if (!updated) {
      const error: any = new Error('Inspection not found');
      error.status = 404;
      throw error;
    }

    const requesterId = updated.requester._id.toString();
    await this.notificationService.createNotification(
      requesterId,
      `Inspection Request ${status}`,
      `Your request for '${updated.workName}' has been ${status.toLowerCase()}.${remarks ? ' Remarks: ' + remarks : ''}`
    );

    return updated;
  }

  async getStats(): Promise<any> {
    return await this.inspectionRepository.getInspectionStats();
  }
}
