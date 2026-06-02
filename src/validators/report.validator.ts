import { z } from 'zod';
import { Types } from 'mongoose';

const objectIdSchema = z.string().refine((val: string) => Types.ObjectId.isValid(val), {
  message: 'Invalid MongoDB ObjectId',
});

export const createReportSchema = z.object({
  body: z.object({
    inspection: objectIdSchema,
    notes: z.string().optional(),
    findings: z.string().min(1, 'Findings are required'),
    observations: z.string().min(1, 'Observations are required'),
    recommendations: z.string().min(1, 'Recommendations are required'),
    images: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    status: z.enum(['Draft', 'Submitted']).optional(),
  }),
});

export const updateReportSchema = z.object({
  body: z.object({
    notes: z.string().optional(),
    findings: z.string().optional(),
    observations: z.string().optional(),
    recommendations: z.string().optional(),
    images: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    status: z.enum(['Draft', 'Submitted']).optional(),
  }),
});
