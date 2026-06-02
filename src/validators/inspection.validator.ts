import { z } from 'zod';
import { Types } from 'mongoose';

const objectIdSchema = z.string().refine((val: string) => Types.ObjectId.isValid(val), {
  message: 'Invalid MongoDB ObjectId',
});

export const createInspectionSchema = z.object({
  body: z.object({
    workName: z.string().min(1, 'Work name is required'),
    workOrder: z.string().min(1, 'Work order is required'),
    division: z.string().min(1, 'Division is required'),
    subDivision: z.string().min(1, 'Sub-division is required'),
    constituency: z.string().min(1, 'Constituency is required'),
    jeName: z.string().min(1, 'JE name is required'),
    siteLocation: z.string().min(1, 'Site location is required'),
    contractorName: z.string().min(1, 'Contractor name is required'),
    workType: z.string().min(1, 'Work type is required'),
    inspectionDate: z.string().refine((val: string) => !isNaN(Date.parse(val)), {
      message: 'Invalid inspection date format',
    }).transform((val: string) => new Date(val)),
    fromTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/, 'From time must be in HH:MM format'),
    toTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/, 'To time must be in HH:MM format'),
    remarks: z.string().optional(),
    status: z.enum(['Pending', 'Approved', 'Rejected', 'Assigned', 'In_Progress', 'Report_Uploaded', 'Completed']).optional(),
  }),
});

export const updateInspectionSchema = z.object({
  body: z.object({
    workName: z.string().optional(),
    workOrder: z.string().optional(),
    division: z.string().optional(),
    subDivision: z.string().optional(),
    constituency: z.string().optional(),
    jeName: z.string().optional(),
    siteLocation: z.string().optional(),
    contractorName: z.string().optional(),
    workType: z.string().optional(),
    inspectionDate: z.string().refine((val: string) => !isNaN(Date.parse(val)), {
      message: 'Invalid inspection date format',
    }).transform((val: string) => new Date(val)).optional(),
    fromTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/, 'From time must be in HH:MM format').optional(),
    toTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/, 'To time must be in HH:MM format').optional(),
    remarks: z.string().optional(),
    status: z.enum(['Pending', 'Approved', 'Rejected', 'Assigned', 'In_Progress', 'Report_Uploaded', 'Completed']).optional(),
  }),
});

export const createAssignmentSchema = z.object({
  body: z.object({
    inspection: objectIdSchema,
    epilEmployee: objectIdSchema,
    conciusEmployee: objectIdSchema,
  }),
});

export const reviewAssignmentSchema = z.object({
  body: z.object({
    status: z.enum(['Approved', 'Rejected']),
    rejectionReason: z.string().optional(),
  }),
});
