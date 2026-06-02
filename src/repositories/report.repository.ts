import { Report } from '../models/Report';
import { IReport } from '../types/index';

export class ReportRepository {
  async create(data: Partial<IReport>): Promise<IReport> {
    const report = new Report(data);
    return await report.save();
  }

  async findById(id: string): Promise<IReport | null> {
    return await Report.findById(id).populate({
      path: 'inspection',
      populate: { path: 'requester', select: '-password' },
    });
  }

  async findOne(filter: Record<string, any>): Promise<IReport | null> {
    return await Report.findOne(filter).populate({
      path: 'inspection',
      populate: { path: 'requester', select: '-password' },
    });
  }

  async update(id: string, data: Partial<IReport>): Promise<IReport | null> {
    return await Report.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate({
      path: 'inspection',
      populate: { path: 'requester', select: '-password' },
    });
  }

  async delete(id: string): Promise<IReport | null> {
    return await Report.findByIdAndDelete(id);
  }

  async findAll(
    filter: Record<string, any>,
    skip: number,
    limit: number
  ): Promise<{ data: IReport[]; total: number }> {
    const query: Record<string, any> = {};

    if (filter.status) {
      query.status = filter.status;
    }
    if (filter.inspection) {
      query.inspection = filter.inspection;
    }

    const [data, total] = await Promise.all([
      Report.find(query)
        .populate({
          path: 'inspection',
          populate: { path: 'requester', select: '-password' },
        })
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Report.countDocuments(query),
    ]);

    return { data, total };
  }
}
