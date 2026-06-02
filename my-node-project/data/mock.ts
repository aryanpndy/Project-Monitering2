import { InspectionRequest, Employee, Notification, Activity, RequestHistory, InspectionReport, RescheduleRequest, Assignment } from '@/types';
import { generateId } from '@/lib/utils';

const inspectionNames = ['Highway Construction Phase 1', 'Municipal Building Renovation', 'Water Supply Pipeline', 'Bridge Reinforcement', 'School Building Construction'] as const;
const inspectionDivisions = ['North', 'South', 'East', 'West', 'Central'] as const;
const inspectionSubdivisions = ['Sub-1', 'Sub-2', 'Sub-3', 'Sub-4', 'Sub-5'] as const;
const inspectionConstituencies = ['Constituency A', 'Constituency B', 'Constituency C', 'Constituency D'] as const;
const inspectionJetas = ['John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 'Robert Wilson'] as const;
const inspectionContractors = ['ABC Construction', 'XYZ Builders', 'Prime Engineering', 'Global Contractors', 'Metro Builders'] as const;
const inspectionStatuses = ['Draft', 'Pending', 'Approved', 'Rejected', 'Completed'] as const;
const inspectionTypes = ['Road', 'Building', 'DDW'] as const;
const inspectionStages = ['planning', 'execution', 'testing', 'completion'] as const;

export const mockInspectionRequests = Array.from({ length: 50 }, (_, i) => ({
  id: `REQ-${String(i + 1).padStart(5, '0')}`,
  nameOfWork: inspectionNames[i % inspectionNames.length],
  workOrder: `WO-${String(i + 1).padStart(5, '0')}`,
  workDivision: inspectionDivisions[i % inspectionDivisions.length],
  subDivision: inspectionSubdivisions[i % inspectionSubdivisions.length],
  constituency: inspectionConstituencies[i % inspectionConstituencies.length],
  nameOfJETA: inspectionJetas[i % inspectionJetas.length],
  siteLocation: `Location ${i + 1}, District ${(i % 3) + 1}`,
  contractorName: inspectionContractors[i % inspectionContractors.length],
  dateOfInspection: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
  timeFrom: `${Math.floor(Math.random() * 8) + 8}:00`,
  timeTo: `${Math.floor(Math.random() * 8) + 14}:00`,
  remarks: `Project in ${inspectionStages[i % inspectionStages.length]} stage`,
  workType: inspectionTypes[i % inspectionTypes.length],
  status: inspectionStatuses[i % inspectionStatuses.length],
  createdBy: `USER-${String((i % 10) + 1).padStart(3, '0')}`,
  assignedTo: i % 3 !== 0 ? `EMP-${String((i % 10) + 1).padStart(3, '0')}` : undefined,
  createdAt: new Date(2024, 0, Math.floor(Math.random() * 28) + 1),
  updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
  workDetails: i % 3 === 0 ? 'Detailed water supply specifications' : undefined,
  plantDetails: i % 3 === 1 ? 'Plant location: Industrial Area 5' : undefined,
  buildingName: i % 3 === 2 ? 'New Administrative Complex' : undefined,
})) as InspectionRequest[];

export const mockEmployees = Array.from({ length: 20 }, (_, i) => ({
  id: `EMP-${String(i + 1).padStart(5, '0')}`,
  name: ['Rajesh Kumar', 'Priya Singh', 'Amit Patel', 'Neha Sharma', 'Vikram Reddy', 'Anjali Nair', 'Arjun Kapoor', 'Zara Khan', 'Sanjay Gupta', 'Meera Desai'][i % 10] || `Employee ${i + 1}`,
  role: ['Admin', 'Requester', 'EPILEmployee', 'ConciusEmployee'][(i % 4) as any] as any,
  department: ['Administration', 'Planning', 'Execution', 'Quality'][i % 4],
  mobileNumber: `+91${String(Math.floor(Math.random() * 9000000000) + 1000000000).slice(0, 10)}`,
  status: i % 5 === 0 ? 'Inactive' : 'Active',
  email: `employee${i + 1}@company.com`,
  designation: ['Manager', 'Executive', 'Assistant', 'Coordinator'][i % 4],
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=employee${i + 1}`,
  createdAt: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
})) as Employee[];

export const mockNotifications = Array.from({ length: 15 }, (_, i) => ({
  id: generateId(),
  userId: `USER-1`,
  type: ['RequestApproved', 'RequestRejected', 'AssignmentCreated', 'InspectionCompleted'][i % 4] as any,
  title: ['Request Approved', 'Request Rejected', 'New Assignment', 'Inspection Completed'][i % 4],
  message: [
    'Your inspection request has been approved',
    'Your inspection request was rejected',
    'You have been assigned a new inspection',
    'Inspection has been completed successfully',
  ][i % 4],
  read: i > 5,
  relatedId: `REQ-${String((i % 20) + 1).padStart(5, '0')}`,
  createdAt: new Date(Date.now() - i * 3600000),
})) as Notification[];

export const mockActivities = Array.from({ length: 20 }, (_, i) => ({
  id: generateId(),
  type: ['Request', 'Assignment', 'Inspection', 'Report'][i % 4] as any,
  action: [
    'Created inspection request',
    'Updated request details',
    'Assigned employee',
    'Inspection completed',
    'Report submitted',
    'Request approved',
  ][i % 6],
  userName: ['Rajesh Kumar', 'Priya Singh', 'Amit Patel', 'Neha Sharma', 'Vikram Reddy'][i % 5],
  timestamp: new Date(Date.now() - i * 3600000),
  details: `Activity details for action ${i + 1}`,
})) as Activity[];

export const mockRequestHistory = Array.from({ length: 10 }, (_, i) => ({
  id: generateId(),
  requestId: `REQ-${String((i % 20) + 1).padStart(5, '0')}`,
  action: ['Created', 'Submitted', 'Reviewed', 'Approved', 'Assigned'][i % 5],
  status: ['Draft', 'Pending', 'Approved', 'Completed', 'Rejected'][i % 5] as any,
  changedBy: ['Rajesh Kumar', 'Priya Singh', 'Amit Patel'][i % 3],
  changedAt: new Date(Date.now() - i * 86400000),
  remarks: i % 2 === 0 ? 'Additional details required' : undefined,
})) as RequestHistory[];

export const mockReports = Array.from({ length: 20 }, (_, i) => ({
  id: `RPT-${String(i + 1).padStart(5, '0')}`,
  requestId: `REQ-${String((i % 20) + 1).padStart(5, '0')}`,
  inspectionNotes: `Detailed inspection notes for report ${i + 1}. The site conditions are satisfactory.`,
  findings: `Key findings from inspection: ${['No defects found', 'Minor issues identified', 'Major defects found', 'Satisfactory condition'][i % 4]}`,
  observations: `Site observation: All required materials are in place and workers are properly trained.`,
  recommendations: `Recommendations: ${['Continue with current schedule', 'Address minor issues', 'Halt work for corrections', 'Proceed to next phase'][i % 4]}`,
  images: Array.from({ length: 3 }, (_, j) => `/images/inspection-${i}-${j}.jpg`),
  documents: Array.from({ length: 2 }, (_, j) => `/documents/report-${i}-${j}.pdf`),
  createdAt: new Date(Date.now() - i * 86400000),
  updatedAt: new Date(Date.now() - i * 86400000),
})) as InspectionReport[];

export const mockRescheduleRequests = Array.from({ length: 8 }, (_, i) => ({
  id: `RESCHED-${String(i + 1).padStart(5, '0')}`,
  originalRequestId: `REQ-${String((i % 20) + 1).padStart(5, '0')}`,
  newDate: new Date(Date.now() + (i + 1) * 86400000),
  newTime: `${Math.floor(Math.random() * 8) + 8}:00`,
  reason: ['Weather conditions', 'Equipment delay', 'Labor availability', 'Site preparation'][i % 4],
  status: ['Pending', 'Approved', 'Rejected'][i % 3] as any,
  createdAt: new Date(Date.now() - i * 86400000),
  updatedAt: new Date(Date.now() - i * 86400000),
})) as RescheduleRequest[];

export const mockAssignments = Array.from({ length: 15 }, (_, i) => ({
  id: `ASS-${String(i + 1).padStart(5, '0')}`,
  requestId: `REQ-${String((i % 20) + 1).padStart(5, '0')}`,
  epilEmployee: i % 2 === 0 ? `EMP-${String((i % 10) + 1).padStart(5, '0')}` : undefined,
  conciusEmployee: i % 2 === 1 ? `EMP-${String((i % 10) + 11).padStart(5, '0')}` : undefined,
  status: ['Pending', 'Approved', 'Rejected', 'Completed'][(i % 4) as any] as any,
  rejectionReason: i % 4 === 2 ? 'Employee on leave' : undefined,
  createdAt: new Date(Date.now() - i * 86400000),
  updatedAt: new Date(Date.now() - i * 86400000),
})) as Assignment[];
