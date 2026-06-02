'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { InspectionRequestSchema, InspectionRequestFormData } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useInspectionStore } from '@/store/inspectionStore';
import { generateId } from '@/lib/utils';

interface InspectionFormProps {
  onSuccess?: () => void;
}

export function InspectionForm({ onSuccess }: InspectionFormProps) {
  const { addRequest } = useInspectionStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<InspectionRequestFormData>({
    resolver: zodResolver(InspectionRequestSchema),
    defaultValues: {
      workType: 'Road',
    },
  });

  const selectedWorkType = watch('workType');

  const onSubmit = async (data: InspectionRequestFormData) => {
    setIsSubmitting(true);
    try {
      const newRequest = {
        id: generateId(),
        ...data,
        dateOfInspection: new Date(data.dateOfInspection),
        remarks: data.remarks ?? '',
        status: 'Draft' as const,
        createdBy: 'USER-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addRequest(newRequest);
      reset();
      setValue('workType', 'Road');
      onSuccess?.();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="nameOfWork">Name Of Work *</Label>
          <Input
            id="nameOfWork"
            placeholder="Enter name of work"
            {...register('nameOfWork')}
            className={errors.nameOfWork ? 'border-red-500' : ''}
          />
          {errors.nameOfWork && (
            <p className="text-sm text-red-500 mt-1">{errors.nameOfWork.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="workOrder">Work Order *</Label>
          <Input
            id="workOrder"
            placeholder="Enter work order number"
            {...register('workOrder')}
            className={errors.workOrder ? 'border-red-500' : ''}
          />
          {errors.workOrder && (
            <p className="text-sm text-red-500 mt-1">{errors.workOrder.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="workDivision">Work Division *</Label>
          <Input
            id="workDivision"
            placeholder="Enter work division"
            {...register('workDivision')}
            className={errors.workDivision ? 'border-red-500' : ''}
          />
          {errors.workDivision && (
            <p className="text-sm text-red-500 mt-1">{errors.workDivision.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="subDivision">Sub Division *</Label>
          <Input
            id="subDivision"
            placeholder="Enter sub division"
            {...register('subDivision')}
            className={errors.subDivision ? 'border-red-500' : ''}
          />
          {errors.subDivision && (
            <p className="text-sm text-red-500 mt-1">{errors.subDivision.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="constituency">Constituency *</Label>
          <Input
            id="constituency"
            placeholder="Enter constituency"
            {...register('constituency')}
            className={errors.constituency ? 'border-red-500' : ''}
          />
          {errors.constituency && (
            <p className="text-sm text-red-500 mt-1">{errors.constituency.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="nameOfJETA">Name Of JE/TA *</Label>
          <Input
            id="nameOfJETA"
            placeholder="Enter JE/TA name"
            {...register('nameOfJETA')}
            className={errors.nameOfJETA ? 'border-red-500' : ''}
          />
          {errors.nameOfJETA && (
            <p className="text-sm text-red-500 mt-1">{errors.nameOfJETA.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="siteLocation">Site Location / Landmarks *</Label>
          <Textarea
            id="siteLocation"
            placeholder="Enter site location and landmarks"
            {...register('siteLocation')}
            className={errors.siteLocation ? 'border-red-500' : ''}
          />
          {errors.siteLocation && (
            <p className="text-sm text-red-500 mt-1">{errors.siteLocation.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="contractorName">Contractor Name *</Label>
          <Input
            id="contractorName"
            placeholder="Enter contractor name"
            {...register('contractorName')}
            className={errors.contractorName ? 'border-red-500' : ''}
          />
          {errors.contractorName && (
            <p className="text-sm text-red-500 mt-1">{errors.contractorName.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="workType">Work Type *</Label>
          <Select
            value={selectedWorkType}
            onValueChange={(value) => {
              setValue('workType', value as 'Road' | 'Building' | 'DDW');
            }}
          >
            <SelectTrigger id="workType">
              <SelectValue placeholder="Select work type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Road">Road</SelectItem>
              <SelectItem value="Building">Building</SelectItem>
              <SelectItem value="DDW">DDW</SelectItem>
            </SelectContent>
          </Select>
          {errors.workType && (
            <p className="text-sm text-red-500 mt-1">{errors.workType.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="dateOfInspection">Date Of Inspection *</Label>
          <Input
            id="dateOfInspection"
            type="date"
            {...register('dateOfInspection', {
              setValueAs: (value) => new Date(value),
            })}
            className={errors.dateOfInspection ? 'border-red-500' : ''}
          />
          {errors.dateOfInspection && (
            <p className="text-sm text-red-500 mt-1">{errors.dateOfInspection.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="timeFrom">Time From *</Label>
          <Input
            id="timeFrom"
            type="time"
            {...register('timeFrom')}
            className={errors.timeFrom ? 'border-red-500' : ''}
          />
          {errors.timeFrom && (
            <p className="text-sm text-red-500 mt-1">{errors.timeFrom.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="timeTo">Time To *</Label>
          <Input
            id="timeTo"
            type="time"
            {...register('timeTo')}
            className={errors.timeTo ? 'border-red-500' : ''}
          />
          {errors.timeTo && (
            <p className="text-sm text-red-500 mt-1">{errors.timeTo.message}</p>
          )}
        </div>

        {selectedWorkType === 'Road' && (
          <div className="md:col-span-2">
            <Label htmlFor="plantDetails">Plant Details / Location *</Label>
            <Textarea
              id="plantDetails"
              placeholder="Enter plant details and location"
              {...register('plantDetails')}
              className={errors.plantDetails ? 'border-red-500' : ''}
            />
            {errors.plantDetails && (
              <p className="text-sm text-red-500 mt-1">{errors.plantDetails.message}</p>
            )}
          </div>
        )}

        {selectedWorkType === 'Building' && (
          <div className="md:col-span-2">
            <Label htmlFor="buildingName">Building Name / Location *</Label>
            <Input
              id="buildingName"
              placeholder="Enter building name and location"
              {...register('buildingName')}
              className={errors.buildingName ? 'border-red-500' : ''}
            />
            {errors.buildingName && (
              <p className="text-sm text-red-500 mt-1">{errors.buildingName.message}</p>
            )}
          </div>
        )}

        {selectedWorkType === 'DDW' && (
          <div className="md:col-span-2">
            <Label htmlFor="workDetails">Work Details *</Label>
            <Textarea
              id="workDetails"
              placeholder="Enter work details for DDW project"
              {...register('workDetails')}
              className={errors.workDetails ? 'border-red-500' : ''}
            />
            {errors.workDetails && (
              <p className="text-sm text-red-500 mt-1">{errors.workDetails.message}</p>
            )}
          </div>
        )}

        <div className="md:col-span-2">
          <Label htmlFor="remarks">Remarks</Label>
          <Textarea
            id="remarks"
            placeholder="Enter any remarks"
            {...register('remarks')}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Inspection Request'}
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  );
}
