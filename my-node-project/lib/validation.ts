import { z } from 'zod';

export const InspectionRequestSchema = z.object({
  nameOfWork: z.string().min(2, 'Name of work is required'),
  workOrder: z.string().min(1, 'Work order is required'),
  workDivision: z.string().min(1, 'Work division is required'),
  subDivision: z.string().min(1, 'Sub division is required'),
  constituency: z.string().min(1, 'Constituency is required'),
  nameOfJETA: z.string().min(2, 'JE/TA name is required'),
  siteLocation: z.string().min(5, 'Site location is required'),
  contractorName: z.string().min(2, 'Contractor name is required'),
  dateOfInspection: z.date({ required_error: 'Inspection date is required' }),
  timeFrom: z.string().min(1, 'Start time is required'),
  timeTo: z.string().min(1, 'End time is required'),
  remarks: z.string().optional(),
  workType: z.enum(['Road', 'Building', 'DDW']),
  workDetails: z.string().optional(),
  plantDetails: z.string().optional(),
  buildingName: z.string().optional(),
}).refine((data) => {
  if (data.workType === 'DDW' && !data.workDetails) {
    return false;
  }
  if (data.workType === 'Road' && !data.plantDetails) {
    return false;
  }
  if (data.workType === 'Building' && !data.buildingName) {
    return false;
  }
  return true;
}, 'Required fields for selected work type are missing');

export type InspectionRequestFormData = z.infer<typeof InspectionRequestSchema>;

export const AssignmentSchema = z.object({
  requestId: z.string().min(1, 'Request is required'),
  epilEmployee: z.string().optional(),
  conciusEmployee: z.string().optional(),
  status: z.enum(['Pending', 'Approved', 'Rejected', 'Completed']),
  rejectionReason: z.string().optional(),
}).refine((data) => {
  return data.epilEmployee || data.conciusEmployee;
}, 'Please select at least one employee');

export type AssignmentFormData = z.infer<typeof AssignmentSchema>;

export const ReportSchema = z.object({
  requestId: z.string().min(1, 'Request is required'),
  inspectionNotes: z.string().min(10, 'Inspection notes must be at least 10 characters'),
  findings: z.string().min(5, 'Findings are required'),
  observations: z.string().min(5, 'Observations are required'),
  recommendations: z.string().min(5, 'Recommendations are required'),
});

export type ReportFormData = z.infer<typeof ReportSchema>;

export const RescheduleSchema = z.object({
  originalRequestId: z.string().min(1, 'Original request is required'),
  newDate: z.date({ required_error: 'New date is required' }),
  newTime: z.string().min(1, 'New time is required'),
  reason: z.string().min(5, 'Reason is required'),
});

export type RescheduleFormData = z.infer<typeof RescheduleSchema>;

export const EmployeeSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  mobileNumber: z.string().min(10, 'Valid phone number is required'),
  designation: z.string().min(1, 'Designation is required'),
  department: z.string().min(1, 'Department is required'),
  role: z.enum(['Admin', 'Requester', 'EPILEmployee', 'ConciusEmployee']),
  status: z.enum(['Active', 'Inactive']),
});

export type EmployeeFormData = z.infer<typeof EmployeeSchema>;
