import { Response, NextFunction } from 'express';
import { ReportService } from '../services/report.service';
import { sendSuccess } from '../utils/response';
import { getPaginationOptions, getPaginationMetadata } from '../utils/pagination';
import { AuthenticatedRequest } from '../types/index';

export class ReportController {
  private reportService = new ReportService();

  create = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = { ...req.body };

      if (req.files) {
        const filesMap = req.files as { [fieldname: string]: Express.Multer.File[] };
        if (filesMap.images) {
          body.images = filesMap.images.map((file) => `/uploads/${file.filename}`);
        }
        if (filesMap.documents) {
          body.documents = filesMap.documents.map((file) => `/uploads/${file.filename}`);
        }
      }

      const report = await this.reportService.createReport(body);
      sendSuccess(res, 'Report created successfully', report, 201);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const report = await this.reportService.getReportById(id);
      sendSuccess(res, 'Report retrieved successfully', report);
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit, skip } = getPaginationOptions(req.query);
      const filter = { ...req.query };

      const { data, total } = await this.reportService.getAllReports(filter, skip, limit);
      const meta = getPaginationMetadata(page, limit, total);
      sendSuccess(res, 'Reports retrieved successfully', data, 200, meta);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const body = { ...req.body };

      if (req.files) {
        const filesMap = req.files as { [fieldname: string]: Express.Multer.File[] };
        if (filesMap.images) {
          body.images = filesMap.images.map((file) => `/uploads/${file.filename}`);
        }
        if (filesMap.documents) {
          body.documents = filesMap.documents.map((file) => `/uploads/${file.filename}`);
        }
      }

      const updated = await this.reportService.updateReport(id, body);
      sendSuccess(res, 'Report updated successfully', updated);
    } catch (error) {
      next(error);
    }
  };
}
