export type UserRole = 'Admin' | 'Requester' | 'EPILEmployee' | 'ConciusEmployee';

export type WorkType = 'Road' | 'Building' | 'DDW';

export type RequestStatus = 'Draft' | 'Pending' | 'Approved' | 'Rejected' | 'Completed';

export type InspectionStatus = 'Scheduled' | 'InProgress' | 'Completed' | 'Cancelled';

export type NotificationType = 'RequestApproved' | 'RequestRejected' | 'AssignmentCreated' | 'InspectionCompleted';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  designation: string;
  department: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  createdAt: Date;
}

export interface InspectionRequest {
  id: string;
  nameOfWork: string;
  workOrder: string;
  workDivision: string;
  subDivision: string;
  constituency: string;
  nameOfJETA: string;
  siteLocation: string;
  contractorName: string;
  dateOfInspection: Date;
  timeFrom: string;
  timeTo: string;
  remarks: string;
  workType: WorkType;
  status: RequestStatus;
  createdBy: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  workDetails?: string;
  plantDetails?: string;
  buildingName?: string;
}

export interface Assignment {
  id: string;
  requestId: string;
  epilEmployee?: string;
  conciusEmployee?: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InspectionReport {
  id: string;
  requestId: string;
  inspectionNotes: string;
  findings: string;
  observations: string;
  recommendations: string;
  images: string[];
  documents: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RescheduleRequest {
  id: string;
  originalRequestId: string;
  newDate: Date;
  newTime: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  relatedId?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalRequests: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  completedRequests: number;
}

export interface RequestHistory {
  id: string;
  requestId: string;
  action: string;
  status: RequestStatus;
  changedBy: string;
  changedAt: Date;
  remarks?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: UserRole;
  department: string;
  mobileNumber: string;
  status: 'Active' | 'Inactive';
  email: string;
  designation: string;
  avatar?: string;
  createdAt: Date;
}

export interface Activity {
  id: string;
  type: 'Request' | 'Assignment' | 'Inspection' | 'Report';
  action: string;
  userName: string;
  timestamp: Date;
  details?: string;
}
