import { EmployeeRepository } from '../repositories/employee.repository';
import { IEmployee } from '../types/index';

export class EmployeeService {
  private employeeRepository = new EmployeeRepository();

  async createEmployee(data: Partial<IEmployee>): Promise<IEmployee> {
    const existing = await this.employeeRepository.findOne({ mobile: data.mobile });
    if (existing) {
      const error: any = new Error('Employee with this mobile number already exists');
      error.status = 400;
      throw error;
    }
    return await this.employeeRepository.create(data);
  }

  async getEmployeeById(id: string): Promise<IEmployee> {
    const employee = await this.employeeRepository.findById(id);
    if (!employee) {
      const error: any = new Error('Employee not found');
      error.status = 404;
      throw error;
    }
    return employee;
  }

  async updateEmployee(id: string, data: Partial<IEmployee>): Promise<IEmployee> {
    const employee = await this.employeeRepository.update(id, data);
    if (!employee) {
      const error: any = new Error('Employee not found');
      error.status = 404;
      throw error;
    }
    return employee;
  }

  async deleteEmployee(id: string): Promise<void> {
    const employee = await this.employeeRepository.delete(id);
    if (!employee) {
      const error: any = new Error('Employee not found');
      error.status = 404;
      throw error;
    }
  }

  async getAllEmployees(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IEmployee[]; total: number }> {
    return await this.employeeRepository.findAll(filter, skip, limit);
  }
}
