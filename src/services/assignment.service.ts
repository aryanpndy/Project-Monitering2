import { AssignmentRepository } from '../repositories/assignment.repository';
import { InspectionRepository } from '../repositories/inspection.repository';
import { EmployeeRepository } from '../repositories/employee.repository';
import { IAssignment } from '../types/index';
import { NotificationService } from './notification.service';

export class AssignmentService {
  private assignmentRepository = new AssignmentRepository();
  private inspectionRepository = new InspectionRepository();
  private employeeRepository = new EmployeeRepository();
  private notificationService = new NotificationService();

  async createAssignment(data: Partial<IAssignment>): Promise<IAssignment> {
    const inspection = await this.inspectionRepository.findById(data.inspection as any as any as string);
    if (!inspection) {
      const error: any = new Error('Inspection not found');
      error.status = 404;
      throw error;
    }
    if (inspection.status !== 'Approved' && inspection.status !== 'Rejected' && inspection.status !== 'Pending') {
      const error: any = new Error('Only approved, rejected or pending inspections can be assigned');
      error.status = 400;
      throw error;
    }

    const epilEmp = await this.employeeRepository.findById(data.epilEmployee as any as any as string);
    if (!epilEmp || epilEmp.role !== 'EPIL Employee' || epilEmp.status !== 'active') {
      const error: any = new Error('Invalid or inactive EPIL employee');
      error.status = 400;
      throw error;
    }

    const conciusEmp = await this.employeeRepository.findById(data.conciusEmployee as any as any as string);
    if (!conciusEmp || conciusEmp.role !== 'Concius Employee' || conciusEmp.status !== 'active') {
      const error: any = new Error('Invalid or inactive Concius employee');
      error.status = 400;
      throw error;
    }

    const existing = await this.assignmentRepository.findOne({ inspection: data.inspection });
    let assignment: IAssignment;

    if (existing) {
      assignment = await this.assignmentRepository.update(existing._id.toString(), {
        epilEmployee: data.epilEmployee,
        conciusEmployee: data.conciusEmployee,
        status: 'Pending',
        rejectionReason: undefined,
        approvedBy: undefined,
      }) as IAssignment;
    } else {
      assignment = await this.assignmentRepository.create(data);
    }

    await this.inspectionRepository.update(inspection._id.toString(), { status: 'Assigned' });

    if (epilEmp.user) {
      const userId = typeof epilEmp.user === 'object' ? (epilEmp.user as any)._id.toString() : (epilEmp.user as any).toString();
      await this.notificationService.createNotification(
        userId,
        'New Inspection Assignment',
        `You have been assigned to inspection '${inspection.workName}' (ID: ${inspection.requestId}).`
      );
    }
    if (conciusEmp.user) {
      const userId = typeof conciusEmp.user === 'object' ? (conciusEmp.user as any)._id.toString() : (conciusEmp.user as any).toString();
      await this.notificationService.createNotification(
        userId,
        'New Inspection Assignment',
        `You have been assigned to inspection '${inspection.workName}' (ID: ${inspection.requestId}).`
      );
    }

    return assignment;
  }

  async getAssignmentById(id: string): Promise<IAssignment> {
    const assignment = await this.assignmentRepository.findById(id);
    if (!assignment) {
      const error: any = new Error('Assignment not found');
      error.status = 404;
      throw error;
    }
    return assignment;
  }

  async reviewAssignment(
    id: string,
    status: 'Approved' | 'Rejected',
    adminId: string,
    rejectionReason?: string
  ): Promise<IAssignment> {
    const assignment = await this.getAssignmentById(id);
    if (assignment.status !== 'Pending') {
      const error: any = new Error('Assignment has already been reviewed');
      error.status = 400;
      throw error;
    }

    const updated = await this.assignmentRepository.update(id, {
      status,
      approvedBy: adminId as any,
      rejectionReason,
    });

    if (!updated) {
      const error: any = new Error('Assignment not found');
      error.status = 404;
      throw error;
    }

    const inspectionId = (typeof updated.inspection === 'object' ? updated.inspection._id : updated.inspection).toString();

    if (status === 'Approved') {
      await this.inspectionRepository.update(inspectionId, { status: 'In_Progress' });
    } else {
      await this.inspectionRepository.update(inspectionId, { status: 'Approved' });
    }

    return updated;
  }

  async getAllAssignments(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IAssignment[]; total: number }> {
    return await this.assignmentRepository.findAll(filter, skip, limit);
  }
}
