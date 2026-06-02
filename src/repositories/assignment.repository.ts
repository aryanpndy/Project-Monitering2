import { Assignment } from '../models/Assignment';
import { IAssignment } from '../types/index';

export class AssignmentRepository {
  async create(data: Partial<IAssignment>): Promise<IAssignment> {
    const assignment = new Assignment(data);
    return await assignment.save();
  }

  async findById(id: string): Promise<IAssignment | null> {
    return await Assignment.findById(id)
      .populate({
        path: 'inspection',
        populate: { path: 'requester', select: '-password' },
      })
      .populate({
        path: 'epilEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate({
        path: 'conciusEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate('approvedBy', '-password');
  }

  async findOne(filter: Record<string, any>): Promise<IAssignment | null> {
    return await Assignment.findOne(filter)
      .populate({
        path: 'inspection',
        populate: { path: 'requester', select: '-password' },
      })
      .populate({
        path: 'epilEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate({
        path: 'conciusEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate('approvedBy', '-password');
  }

  async update(id: string, data: Partial<IAssignment>): Promise<IAssignment | null> {
    return await Assignment.findByIdAndUpdate(id, data, { new: true, runValidators: true })
      .populate({
        path: 'inspection',
        populate: { path: 'requester', select: '-password' },
      })
      .populate({
        path: 'epilEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate({
        path: 'conciusEmployee',
        populate: { path: 'user', select: '-password' },
      })
      .populate('approvedBy', '-password');
  }

  async delete(id: string): Promise<IAssignment | null> {
    return await Assignment.findByIdAndDelete(id);
  }

  async findAll(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IAssignment[]; total: number }> {
    const query: Record<string, any> = {};

    if (filter.status) {
      query.status = filter.status;
    }
    if (filter.inspection) {
      query.inspection = filter.inspection;
    }
    if (filter.epilEmployee) {
      query.epilEmployee = filter.epilEmployee;
    }
    if (filter.conciusEmployee) {
      query.conciusEmployee = filter.conciusEmployee;
    }
    if (filter.employee) {
      query.$or = [
        { epilEmployee: filter.employee },
        { conciusEmployee: filter.employee },
      ];
    }

    const [data, total] = await Promise.all([
      Assignment.find(query)
        .populate({
          path: 'inspection',
          populate: { path: 'requester', select: '-password' },
        })
        .populate({
          path: 'epilEmployee',
          populate: { path: 'user', select: '-password' },
        })
        .populate({
          path: 'conciusEmployee',
          populate: { path: 'user', select: '-password' },
        })
        .populate('approvedBy', '-password')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Assignment.countDocuments(query),
    ]);

    return { data, total };
  }
}
