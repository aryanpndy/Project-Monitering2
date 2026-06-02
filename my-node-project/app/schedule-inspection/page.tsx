'use client';

import React, { useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { InspectionForm } from '@/components/forms/InspectionForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ScheduleInspectionPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Schedule Inspection</h1>
        <Breadcrumb className="mt-2" />
      </div>

      {submitted && (
        <div className="rounded-lg bg-green-100 p-4 text-green-800 dark:bg-green-900 dark:text-green-100">
          <p className="font-medium">Inspection request submitted successfully!</p>
        </div>
      )}

      <Card className="glass">
        <CardHeader>
          <CardTitle>New Inspection Request</CardTitle>
        </CardHeader>
        <CardContent>
          <InspectionForm
            onSuccess={() => {
              setSubmitted(true);
              setTimeout(() => setSubmitted(false), 5000);
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
