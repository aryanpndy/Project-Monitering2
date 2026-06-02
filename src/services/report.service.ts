import { ReportRepository } from '../repositories/report.repository';
import { InspectionRepository } from '../repositories/inspection.repository';
import { IReport } from '../types/index';
import { NotificationService } from './notification.service';

export class ReportService {
  private reportRepository = new ReportRepository();
  private inspectionRepository = new InspectionRepository();
  private notificationService = new NotificationService();

  async createReport(data: Partial<IReport>): Promise<IReport> {
    const inspection = await this.inspectionRepository.findById(data.inspection as any as string);
    if (!inspection) {
      const error: any = new Error('Inspection not found');
      error.status = 404;
      throw error;
    }

    const report = await this.reportRepository.create(data);

    if (data.status === 'Submitted') {
      await this.inspectionRepository.update(inspection._id.toString(), { status: 'Report_Uploaded' });

      const requesterId = typeof inspection.requester === 'object' ? (inspection.requester as any)._id.toString() : (inspection.requester as any).toString();
      await this.notificationService.createNotification(
        requesterId,
        'Inspection Report Uploaded',
        `An inspection report has been uploaded for your work order '${inspection.workName}'.`
      );
    }

    return report;
  }

  async getReportById(id: string): Promise<IReport> {
    const report = await this.reportRepository.findById(id);
    if (!report) {
      const error: any = new Error('Report not found');
      error.status = 404;
      throw error;
    }
    return report;
  }

  async updateReport(id: string, data: Partial<IReport>): Promise<IReport> {
    const report = await this.getReportById(id);
    if (report.status === 'Submitted') {
      const error: any = new Error('Submitted reports cannot be modified');
      error.status = 400;
      throw error;
    }

    const updated = await this.reportRepository.update(id, data);
    if (!updated) {
      const error: any = new Error('Report not found');
      error.status = 404;
      throw error;
    }

    if (data.status === 'Submitted') {
      const inspectionId = (typeof updated.inspection === 'object' ? updated.inspection._id : updated.inspection).toString();
      const inspection = await this.inspectionRepository.update(inspectionId, { status: 'Report_Uploaded' });

      if (inspection) {
        const requesterId = typeof inspection.requester === 'object' ? (inspection.requester as any)._id.toString() : (inspection.requester as any).toString();
        await this.notificationService.createNotification(
          requesterId,
          'Inspection Report Uploaded',
          `An inspection report has been uploaded for your work order '${inspection.workName}'.`
        );
      }
    }

    return updated;
  }

  async getAllReports(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IReport[]; total: number }> {
    return await this.reportRepository.findAll(filter, skip, limit);
  }
}
