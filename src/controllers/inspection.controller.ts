import { Response, NextFunction } from 'express';
import { InspectionService } from '../services/inspection.service';
import { sendSuccess } from '../utils/response';
import { getPaginationOptions, getPaginationMetadata } from '../utils/pagination';
import { AuthenticatedRequest } from '../types/index';

export class InspectionController {
  private inspectionService = new InspectionService();

  create = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        const error: any = new Error('Unauthorized');
        error.status = 401;
        throw error;
      }
      const inspection = await this.inspectionService.createInspection(req.body, userId);
      sendSuccess(res, 'Inspection request created successfully', inspection, 201);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const inspection = await this.inspectionService.getInspectionById(id);
      sendSuccess(res, 'Inspection request retrieved successfully', inspection);
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit, skip } = getPaginationOptions(req.query);

      const filter: Record<string, any> = { ...req.query };
      if (req.user?.role === 'Requester') {
        filter.requester = req.user.id;
      }

      const { data, total } = await this.inspectionService.getAllInspections(filter, skip, limit);
      const meta = getPaginationMetadata(page, limit, total);
      sendSuccess(res, 'Inspections retrieved successfully', data, 200, meta);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const role = req.user?.role || 'Requester';
      const userId = req.user?.id || '';
      const updated = await this.inspectionService.updateInspection(id, req.body, role, userId);
      sendSuccess(res, 'Inspection updated successfully', updated);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const role = req.user?.role || 'Requester';
      const userId = req.user?.id || '';
      await this.inspectionService.deleteInspection(id, role, userId);
      sendSuccess(res, 'Inspection request deleted successfully');
    } catch (error) {
      next(error);
    }
  };

  review = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { status, remarks } = req.body;
      if (!['Approved', 'Rejected'].includes(status)) {
        const error: any = new Error("Status must be 'Approved' or 'Rejected'");
        error.status = 400;
        throw error;
      }
      const updated = await this.inspectionService.reviewInspection(id, status, remarks);
      sendSuccess(res, `Inspection request successfully ${status.toLowerCase()}`, updated);
    } catch (error) {
      next(error);
    }
  };

  stats = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stats = await this.inspectionService.getStats();
      sendSuccess(res, 'Inspection stats retrieved successfully', stats);
    } catch (error) {
      next(error);
    }
  };
}
