'use client';

import React, { useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockRescheduleRequests } from '@/data/mock';
import { formatDate } from '@/lib/utils';
import { Plus } from 'lucide-react';

export default function ReschedulePage() {
  const [reschedules, setReschedules] = useState(mockRescheduleRequests);
  const [selectedReschedule, setSelectedReschedule] = useState(mockRescheduleRequests[0]);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reschedule Requests</h1>
          <Breadcrumb className="mt-2" />
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          New Request
        </Button>
      </div>

      {showForm && (
        <Card className="glass">
          <CardHeader>
            <CardTitle>Create Reschedule Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="originalRequest">Original Request ID *</Label>
              <Input id="originalRequest" placeholder="Enter original request ID" />
            </div>
            <div>
              <Label htmlFor="newDate">New Date *</Label>
              <Input id="newDate" type="date" />
            </div>
            <div>
              <Label htmlFor="newTime">New Time *</Label>
              <Input id="newTime" type="time" />
            </div>
            <div>
              <Label htmlFor="reason">Reason *</Label>
              <Textarea id="reason" placeholder="Enter reason for reschedule" />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Submit Request</Button>
              <Button className="flex-1" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="glass">
            <CardHeader>
              <CardTitle>Reschedule Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Original Request</TableHead>
                      <TableHead>New Date</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reschedules.map((reschedule) => (
                      <TableRow
                        key={reschedule.id}
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => setSelectedReschedule(reschedule)}
                      >
                        <TableCell className="font-medium">{reschedule.id}</TableCell>
                        <TableCell>{reschedule.originalRequestId}</TableCell>
                        <TableCell>{formatDate(reschedule.newDate)}</TableCell>
                        <TableCell className="text-sm">{reschedule.reason}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              reschedule.status === 'Approved'
                                ? 'success'
                                : reschedule.status === 'Rejected'
                                ? 'destructive'
                                : 'warning'
                            }
                          >
                            {reschedule.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedReschedule(reschedule);
                            }}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {selectedReschedule && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>Request Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Reschedule ID</p>
                <p className="font-semibold">{selectedReschedule.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Original Request</p>
                <p className="font-semibold">{selectedReschedule.originalRequestId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">New Date</p>
                <p className="font-semibold">{formatDate(selectedReschedule.newDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">New Time</p>
                <p className="font-semibold">{selectedReschedule.newTime}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Reason</p>
                <p className="text-sm">{selectedReschedule.reason}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge
                  variant={
                    selectedReschedule.status === 'Approved'
                      ? 'success'
                      : selectedReschedule.status === 'Rejected'
                      ? 'destructive'
                      : 'warning'
                  }
                >
                  {selectedReschedule.status}
                </Badge>
              </div>
              {selectedReschedule.status === 'Pending' && (
                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">Approve</Button>
                  <Button className="flex-1" variant="outline">
                    Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
