import { Schema, model } from 'mongoose';
import { IReport } from '../types/index';

const ReportSchema = new Schema<IReport>(
  {
    inspection: {
      type: Schema.Types.ObjectId,
      ref: 'Inspection',
      required: [true, 'Inspection ID is required'],
      unique: true, // One report per inspection
    },
    notes: {
      type: String,
      trim: true,
    },
    findings: {
      type: String,
      required: [true, 'Findings are required'],
      trim: true,
    },
    observations: {
      type: String,
      required: [true, 'Observations are required'],
      trim: true,
    },
    recommendations: {
      type: String,
      required: [true, 'Recommendations are required'],
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    documents: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['Draft', 'Submitted'],
      default: 'Draft',
    },
  },
  {
    timestamps: true,
  }
);

ReportSchema.index({ inspection: 1 });
ReportSchema.index({ status: 1 });

export const Report = model<IReport>('Report', ReportSchema);
