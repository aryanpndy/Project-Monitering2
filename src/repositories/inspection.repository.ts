import { Inspection } from '../models/Inspection';
import { IInspection } from '../types/index';

export class InspectionRepository {
  async create(data: Partial<IInspection>): Promise<IInspection> {
    const inspection = new Inspection(data);
    return await inspection.save();
  }

  async findById(id: string): Promise<IInspection | null> {
    return await Inspection.findById(id).populate('requester', '-password');
  }

  async findOne(filter: Record<string, any>): Promise<IInspection | null> {
    return await Inspection.findOne(filter).populate('requester', '-password');
  }

  async update(id: string, data: Partial<IInspection>): Promise<IInspection | null> {
    return await Inspection.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('requester', '-password');
  }

  async delete(id: string): Promise<IInspection | null> {
    return await Inspection.findByIdAndDelete(id);
  }

  async findAll(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IInspection[]; total: number }> {
    const query: Record<string, any> = {};

    if (filter.search) {
      query.$text = { $search: filter.search };
    }
    if (filter.status) {
      query.status = filter.status;
    }
    if (filter.requester) {
      query.requester = filter.requester;
    }
    if (filter.division) {
      query.division = filter.division;
    }
    if (filter.subDivision) {
      query.subDivision = filter.subDivision;
    }
    if (filter.constituency) {
      query.constituency = filter.constituency;
    }

    if (filter.startDate || filter.endDate) {
      query.inspectionDate = {};
      if (filter.startDate) {
        query.inspectionDate.$gte = new Date(filter.startDate);
      }
      if (filter.endDate) {
        query.inspectionDate.$lte = new Date(filter.endDate);
      }
    }

    const [data, total] = await Promise.all([
      Inspection.find(query)
        .populate('requester', '-password')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Inspection.countDocuments(query),
    ]);

    return { data, total };
  }

  async getInspectionStats(): Promise<any[]> {
    return await Inspection.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          status: '$_id',
          count: 1,
          _id: 0,
        },
      },
    ]);
  }
}
