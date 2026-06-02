'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockActivities, mockInspectionRequests } from '@/data/mock';
import { formatDateTime, formatDate } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function RecentActivityTable() {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockActivities.slice(0, 5).map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.userName}`} />
                      <AvatarFallback>{activity.userName[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{activity.userName}</span>
                  </TableCell>
                  <TableCell className="text-sm">{activity.action}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{activity.type}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDateTime(activity.timestamp)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export function UpcomingInspectionsTable() {
  const upcomingInspections = mockInspectionRequests
    .filter((req) => new Date(req.dateOfInspection) > new Date())
    .slice(0, 5);

  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="text-base">Upcoming Inspections</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Work Name</TableHead>
                <TableHead>Contractor</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingInspections.map((inspection) => (
                <TableRow key={inspection.id}>
                  <TableCell className="text-sm font-medium">{inspection.id}</TableCell>
                  <TableCell className="text-sm">{inspection.nameOfWork}</TableCell>
                  <TableCell className="text-sm">{inspection.contractorName}</TableCell>
                  <TableCell className="text-sm">{formatDate(inspection.dateOfInspection)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        inspection.status === 'Approved'
                          ? 'success'
                          : inspection.status === 'Pending'
                          ? 'warning'
                          : inspection.status === 'Rejected'
                          ? 'destructive'
                          : 'secondary'
                      }
                    >
                      {inspection.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
