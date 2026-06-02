import { Response, NextFunction } from 'express';
import { EmployeeService } from '../services/employee.service';
import { sendSuccess } from '../utils/response';
import { getPaginationOptions, getPaginationMetadata } from '../utils/pagination';
import { AuthenticatedRequest } from '../types/index';

export class EmployeeController {
  private employeeService = new EmployeeService();

  create = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const employee = await this.employeeService.createEmployee(req.body);
      sendSuccess(res, 'Employee created successfully', employee, 201);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const employee = await this.employeeService.getEmployeeById(id);
      sendSuccess(res, 'Employee retrieved successfully', employee);
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit, skip } = getPaginationOptions(req.query);
      const filter = { ...req.query };

      const { data, total } = await this.employeeService.getAllEmployees(filter, skip, limit);
      const meta = getPaginationMetadata(page, limit, total);
      sendSuccess(res, 'Employees retrieved successfully', data, 200, meta);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const updated = await this.employeeService.updateEmployee(id, req.body);
      sendSuccess(res, 'Employee updated successfully', updated);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      await this.employeeService.deleteEmployee(id);
      sendSuccess(res, 'Employee deleted successfully');
    } catch (error) {
      next(error);
    }
  };
}
