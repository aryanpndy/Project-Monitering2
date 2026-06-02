import { Employee } from '../models/Employee';
import { IEmployee } from '../types/index';

export class EmployeeRepository {
  async create(data: Partial<IEmployee>): Promise<IEmployee> {
    const employee = new Employee(data);
    return await employee.save();
  }

  async findById(id: string): Promise<IEmployee | null> {
    return await Employee.findById(id).populate('user', '-password');
  }

  async findOne(filter: Record<string, any>): Promise<IEmployee | null> {
    return await Employee.findOne(filter).populate('user', '-password');
  }

  async update(id: string, data: Partial<IEmployee>): Promise<IEmployee | null> {
    return await Employee.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('user', '-password');
  }

  async delete(id: string): Promise<IEmployee | null> {
    return await Employee.findByIdAndDelete(id);
  }

  async findAll(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IEmployee[]; total: number }> {
    const query: Record<string, any> = {};

    if (filter.search) {
      query.$text = { $search: filter.search };
    }
    if (filter.department) {
      query.department = filter.department;
    }
    if (filter.role) {
      query.role = filter.role;
    }
    if (filter.status) {
      query.status = filter.status;
    }

    const [data, total] = await Promise.all([
      Employee.find(query)
        .populate('user', '-password')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Employee.countDocuments(query),
    ]);

    return { data, total };
  }
}
