import { Request } from 'express';
import { Types } from 'mongoose';

export type UserRole = 'Admin' | 'Requester' | 'EPIL Employee' | 'Concius Employee';

export type UserStatus = 'active' | 'inactive';

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IEmployee {
  _id: Types.ObjectId;
  name: string;
  department: string;
  designation: string;
  mobile: string;
  role: 'EPIL Employee' | 'Concius Employee';
  status: 'active' | 'inactive';
  user?: Types.ObjectId | IUser; // Link to user authentication credentials
}

export type InspectionStatus = 'Pending' | 'Approved' | 'Rejected' | 'Assigned' | 'In_Progress' | 'Report_Uploaded' | 'Completed';

export interface IInspection {
  _id: Types.ObjectId;
  requestId: string; // Auto-generated unique inspection request number
  workName: string;
  workOrder: string;
  division: string;
  subDivision: string;
  constituency: string;
  jeName: string;
  siteLocation: string;
  contractorName: string;
  workType: string;
  inspectionDate: Date;
  fromTime: string;
  toTime: string;
  remarks?: string;
  status: InspectionStatus;
  requester: Types.ObjectId | IUser;
  createdAt: Date;
  updatedAt: Date;
}

export type AssignmentStatus = 'Pending' | 'Approved' | 'Rejected';

export interface IAssignment {
  _id: Types.ObjectId;
  inspection: Types.ObjectId | IInspection;
  epilEmployee: Types.ObjectId | IEmployee;
  conciusEmployee: Types.ObjectId | IEmployee;
  status: AssignmentStatus;
  approvedBy?: Types.ObjectId | IUser;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReport {
  _id: Types.ObjectId;
  inspection: Types.ObjectId | IInspection;
  notes?: string;
  findings: string;
  observations: string;
  recommendations: string;
  images: string[]; // URLs or paths to uploaded photos
  documents: string[]; // URLs or paths to files
  status: 'Draft' | 'Submitted';
  createdAt: Date;
  updatedAt: Date;
}

export interface INotification {
  _id: Types.ObjectId;
  user: Types.ObjectId | IUser;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: UserRole;
    email: string;
  };
}
