'use client';

import React, { useEffect, useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { InspectionTable } from '@/components/tables/InspectionTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useInspectionStore } from '@/store/inspectionStore';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { InspectionRequest } from '@/types';

export default function InspectionRequestsPage() {
  const { requests, isLoading, fetchRequests, removeRequest } = useInspectionStore();
  const [selectedRequest, setSelectedRequest] = useState<InspectionRequest | null>(null);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this request?')) {
      await removeRequest(id);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inspection Requests</h1>
          <Breadcrumb className="mt-2" />
        </div>
        <Link href="/schedule-inspection">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Request
          </Button>
        </Link>
      </div>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Inspection Requests List</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <InspectionTable
              data={requests}
              onView={(request) => setSelectedRequest(request)}
              onDelete={handleDelete}
            />
          )}
        </CardContent>
      </Card>

      {selectedRequest && (
        <Card className="glass">
          <CardHeader>
            <CardTitle>Request Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Request ID</p>
                <p className="text-lg font-semibold">{selectedRequest.id}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Work Name</p>
                <p className="text-lg font-semibold">{selectedRequest.nameOfWork}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Contractor</p>
                <p className="text-lg font-semibold">{selectedRequest.contractorName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <p className="text-lg font-semibold">{selectedRequest.status}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Work Division</p>
                <p className="text-lg font-semibold">{selectedRequest.workDivision}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Work Type</p>
                <p className="text-lg font-semibold">{selectedRequest.workType}</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => setSelectedRequest(null)}>
              Close
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
