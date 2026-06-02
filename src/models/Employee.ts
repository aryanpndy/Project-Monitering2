import { Schema, model } from 'mongoose';
import { IEmployee } from '../types/index';

const EmployeeSchema = new Schema<IEmployee>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    role: {
      type: String,
      enum: ['EPIL Employee', 'Concius Employee'],
      required: [true, 'Role is required'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
EmployeeSchema.index({ name: 'text', department: 1 });
EmployeeSchema.index({ mobile: 1 });

export const Employee = model<IEmployee>('Employee', EmployeeSchema);
