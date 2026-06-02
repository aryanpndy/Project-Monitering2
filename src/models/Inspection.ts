import { Schema, model } from 'mongoose';
import { IInspection } from '../types/index';

const InspectionSchema = new Schema<IInspection>(
  {
    requestId: {
      type: String,
      unique: true,
    },
    workName: {
      type: String,
      required: [true, 'Work Name is required'],
      trim: true,
    },
    workOrder: {
      type: String,
      required: [true, 'Work Order is required'],
      trim: true,
    },
    division: {
      type: String,
      required: [true, 'Division is required'],
      trim: true,
    },
    subDivision: {
      type: String,
      required: [true, 'Sub-division is required'],
      trim: true,
    },
    constituency: {
      type: String,
      required: [true, 'Constituency is required'],
      trim: true,
    },
    jeName: {
      type: String,
      required: [true, 'JE Name is required'],
      trim: true,
    },
    siteLocation: {
      type: String,
      required: [true, 'Site Location is required'],
      trim: true,
    },
    contractorName: {
      type: String,
      required: [true, 'Contractor Name is required'],
      trim: true,
    },
    workType: {
      type: String,
      required: [true, 'Work Type is required'],
      trim: true,
    },
    inspectionDate: {
      type: Date,
      required: [true, 'Inspection Date is required'],
    },
    fromTime: {
      type: String,
      required: [true, 'From Time is required'],
      match: [/^([01]\d|2[0-3]):?([0-5]\d)$/, 'Please provide a valid time in HH:MM format'],
    },
    toTime: {
      type: String,
      required: [true, 'To Time is required'],
      match: [/^([01]\d|2[0-3]):?([0-5]\d)$/, 'Please provide a valid time in HH:MM format'],
    },
    remarks: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Assigned', 'In_Progress', 'Report_Uploaded', 'Completed'],
      default: 'Pending',
    },
    requester: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Requester user ID is required'],
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook to generate unique requestId
InspectionSchema.pre<IInspection>('save', async function (this: any, next: any) {
  if (!this.requestId) {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000); // 4 digit random number
    this.requestId = `INSP-${dateStr}-${randomSuffix}`;
  }
  next();
});

// Indexes
InspectionSchema.index({ status: 1 });
InspectionSchema.index({ inspectionDate: 1 });
InspectionSchema.index({ requester: 1 });
InspectionSchema.index({ workName: 'text', contractorName: 'text' });

export const Inspection = model<IInspection>('Inspection', InspectionSchema);
