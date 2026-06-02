import { Response, NextFunction } from 'express';
import { AssignmentService } from '../services/assignment.service';
import { sendSuccess } from '../utils/response';
import { getPaginationOptions, getPaginationMetadata } from '../utils/pagination';
import { AuthenticatedRequest } from '../types/index';

export class AssignmentController {
  private assignmentService = new AssignmentService();

  create = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const assignment = await this.assignmentService.createAssignment(req.body);
      sendSuccess(res, 'Employee assignment created/updated successfully', assignment, 201);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const assignment = await this.assignmentService.getAssignmentById(id);
      sendSuccess(res, 'Assignment details retrieved successfully', assignment);
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit, skip } = getPaginationOptions(req.query);

      const filter: Record<string, any> = { ...req.query };

      const { data, total } = await this.assignmentService.getAllAssignments(filter, skip, limit);
      const meta = getPaginationMetadata(page, limit, total);
      sendSuccess(res, 'Assignments retrieved successfully', data, 200, meta);
    } catch (error) {
      next(error);
    }
  };

  review = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { status, rejectionReason } = req.body;
      const adminId = req.user?.id || '';

      if (!['Approved', 'Rejected'].includes(status)) {
        const error: any = new Error("Assignment status must be 'Approved' or 'Rejected'");
        error.status = 400;
        throw error;
      }

      const updated = await this.assignmentService.reviewAssignment(id, status, adminId, rejectionReason);
      sendSuccess(res, `Assignment successfully ${status.toLowerCase()}`, updated);
    } catch (error) {
      next(error);
    }
  };
}
