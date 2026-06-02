'use client';

import React, { useEffect, useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockAssignments, mockEmployees } from '@/data/mock';

export default function AssignmentManagementPage() {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [selectedAssignment, setSelectedAssignment] = useState(assignments[0]);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  const selectedEpilEmployee = mockEmployees.find(
    (e) => e.id === selectedAssignment?.epilEmployee
  );
  const selectedConciusEmployee = mockEmployees.find(
    (e) => e.id === selectedAssignment?.conciusEmployee
  );

  const handleApprove = () => {
    if (selectedAssignment) {
      setAssignments(
        assignments.map((a) =>
          a.id === selectedAssignment.id ? { ...a, status: 'Approved' as const } : a
        )
      );
      setSelectedAssignment({
        ...selectedAssignment,
        status: 'Approved',
      });
    }
  };

  const handleReject = () => {
    if (selectedAssignment && rejectionReason) {
      setAssignments(
        assignments.map((a) =>
          a.id === selectedAssignment.id
            ? {
                ...a,
                status: 'Rejected' as const,
                rejectionReason,
              }
            : a
        )
      );
      setSelectedAssignment({
        ...selectedAssignment,
        status: 'Rejected',
        rejectionReason,
      });
      setRejectionReason('');
      setShowRejectForm(false);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assignment Management</h1>
        <Breadcrumb className="mt-2" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="glass">
            <CardHeader>
              <CardTitle>Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment ID</TableHead>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Employee</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignments.map((assignment) => {
                      const employee = mockEmployees.find(
                        (e) =>
                          e.id === assignment.epilEmployee ||
                          e.id === assignment.conciusEmployee
                      );
                      return (
                        <TableRow
                          key={assignment.id}
                          className="cursor-pointer hover:bg-accent"
                          onClick={() => setSelectedAssignment(assignment)}
                        >
                          <TableCell className="font-medium">{assignment.id}</TableCell>
                          <TableCell>{assignment.requestId}</TableCell>
                          <TableCell>{employee?.name || 'N/A'}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                assignment.status === 'Approved'
                                  ? 'success'
                                  : assignment.status === 'Rejected'
                                  ? 'destructive'
                                  : 'warning'
                              }
                            >
                              {assignment.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAssignment(assignment);
                              }}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {selectedAssignment && (
          <div className="space-y-4">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Assignment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Assignment ID</p>
                  <p className="font-semibold">{selectedAssignment.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge>{selectedAssignment.status}</Badge>
                </div>

                {(selectedEpilEmployee || selectedConciusEmployee) && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">Employee Name</p>
                      <p className="font-semibold">
                        {selectedEpilEmployee?.name || selectedConciusEmployee?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone Number</p>
                      <p className="font-semibold">
                        {selectedEpilEmployee?.mobileNumber ||
                          selectedConciusEmployee?.mobileNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Designation</p>
                      <p className="font-semibold">
                        {selectedEpilEmployee?.designation ||
                          selectedConciusEmployee?.designation}
                      </p>
                    </div>
                  </>
                )}

                {selectedAssignment.rejectionReason && (
                  <div>
                    <p className="text-sm text-muted-foreground">Rejection Reason</p>
                    <p className="font-semibold">{selectedAssignment.rejectionReason}</p>
                  </div>
                )}

                {selectedAssignment.status === 'Pending' && (
                  <div className="space-y-3 pt-4">
                    <Button
                      className="w-full"
                      variant="default"
                      onClick={handleApprove}
                    >
                      Approve
                    </Button>
                    <Button
                      className="w-full"
                      variant="outline"
                      onClick={() => setShowRejectForm(!showRejectForm)}
                    >
                      Reject
                    </Button>

                    {showRejectForm && (
                      <div className="space-y-3 pt-4 border-t">
                        <Label htmlFor="reason">Reason for Rejection</Label>
                        <Textarea
                          id="reason"
                          placeholder="Enter reason for rejection"
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                        />
                        <Button
                          className="w-full"
                          variant="destructive"
                          onClick={handleReject}
                          disabled={!rejectionReason}
                        >
                          Confirm Rejection
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
