import { Schema, model } from 'mongoose';
import { IAssignment } from '../types/index';

const AssignmentSchema = new Schema<IAssignment>(
  {
    inspection: {
      type: Schema.Types.ObjectId,
      ref: 'Inspection',
      required: [true, 'Inspection ID is required'],
      unique: true, // An inspection can have only one active assignment
    },
    epilEmployee: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'EPIL Employee assignment is required'],
    },
    conciusEmployee: {
      type: Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'Concius Employee assignment is required'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    approvedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    rejectionReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
AssignmentSchema.index({ status: 1 });
AssignmentSchema.index({ epilEmployee: 1 });
AssignmentSchema.index({ conciusEmployee: 1 });

export const Assignment = model<IAssignment>('Assignment', AssignmentSchema);
