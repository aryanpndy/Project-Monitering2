import { z } from 'zod';
import { Types } from 'mongoose';

const objectIdSchema = z.string().refine((val: string) => Types.ObjectId.isValid(val), {
  message: 'Invalid MongoDB ObjectId',
}).optional();

export const createEmployeeSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    department: z.string().min(1, 'Department is required'),
    designation: z.string().min(1, 'Designation is required'),
    mobile: z.string().min(10, 'Mobile number must be at least 10 characters long'),
    role: z.enum(['EPIL Employee', 'Concius Employee'], {
      required_error: 'Role is required',
    }),
    status: z.enum(['active', 'inactive']).optional(),
    user: objectIdSchema,
  }),
});

export const updateEmployeeSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    department: z.string().optional(),
    designation: z.string().optional(),
    mobile: z.string().min(10).optional(),
    role: z.enum(['EPIL Employee', 'Concius Employee']).optional(),
    status: z.enum(['active', 'inactive']).optional(),
    user: objectIdSchema,
  }),
});
