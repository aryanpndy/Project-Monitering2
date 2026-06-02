'use client';

import React, { useEffect, useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useInspectionStore } from '@/store/inspectionStore';
import { mockInspectionRequests, mockRequestHistory } from '@/data/mock';
import { formatDate, formatDateTime } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function InspectionDetailsPage() {
  const { requests, setRequests, selectedRequest, setSelectedRequest } = useInspectionStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (requests.length === 0) {
      setRequests(mockInspectionRequests);
    }
    if (!selectedRequest && mockInspectionRequests.length > 0) {
      setSelectedRequest(mockInspectionRequests[0]!);
    }
    setIsLoading(false);
  }, [requests, setRequests, selectedRequest, setSelectedRequest]);

  if (isLoading || !selectedRequest) {
    return (
      <div className="space-y-8 p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inspection Details</h1>
          <Breadcrumb className="mt-2" />
        </div>
        <Card className="glass">
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">No inspection selected</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const history = mockRequestHistory.filter((h) => h.requestId === selectedRequest.id);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inspection Details</h1>
        <Breadcrumb className="mt-2" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Work Information</CardTitle>
              <Badge>{selectedRequest.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Request ID</p>
                <p className="font-semibold">{selectedRequest.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Name Of Work</p>
                <p className="font-semibold">{selectedRequest.nameOfWork}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Work Order</p>
                <p className="font-semibold">{selectedRequest.workOrder}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Work Division</p>
                <p className="font-semibold">{selectedRequest.workDivision}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sub Division</p>
                <p className="font-semibold">{selectedRequest.subDivision}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Constituency</p>
                <p className="font-semibold">{selectedRequest.constituency}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Work Type</p>
                <p className="font-semibold">{selectedRequest.workType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Site Location</p>
                <p className="font-semibold text-sm">{selectedRequest.siteLocation}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Inspection Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold">{formatDate(selectedRequest.dateOfInspection)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time From</p>
              <p className="font-semibold">{selectedRequest.timeFrom}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time To</p>
              <p className="font-semibold">{selectedRequest.timeTo}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">JE/TA Name</p>
              <p className="font-semibold">{selectedRequest.nameOfJETA}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Contractor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Contractor Name</p>
              <p className="font-semibold">{selectedRequest.contractorName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Assigned To</p>
              <p className="font-semibold">{selectedRequest.assignedTo || 'Not assigned'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Created By</p>
              <p className="font-semibold">{selectedRequest.createdBy}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {selectedRequest.remarks && (
        <Card className="glass">
          <CardHeader>
            <CardTitle>Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{selectedRequest.remarks}</p>
          </CardContent>
        </Card>
      )}

      <Card className="glass">
        <CardHeader>
          <CardTitle>Request History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Changed By</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.action}</TableCell>
                    <TableCell>
                      <Badge>{item.status}</Badge>
                    </TableCell>
                    <TableCell>{item.changedBy}</TableCell>
                    <TableCell>{formatDateTime(item.changedAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
