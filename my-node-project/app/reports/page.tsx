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
import { mockReports } from '@/data/mock';
import { formatDate } from '@/lib/utils';
import { Plus, FileText } from 'lucide-react';

export default function ReportsPage() {
  const [reports, setReports] = useState(mockReports);
  const [selectedReport, setSelectedReport] = useState(mockReports[0]);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inspection Reports</h1>
          <Breadcrumb className="mt-2" />
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          New Report
        </Button>
      </div>

      {showForm && (
        <Card className="glass">
          <CardHeader>
            <CardTitle>Create Inspection Report</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="notes">Inspection Notes</Label>
              <Textarea id="notes" placeholder="Enter inspection notes" />
            </div>
            <div>
              <Label htmlFor="findings">Findings</Label>
              <Textarea id="findings" placeholder="Enter findings from inspection" />
            </div>
            <div>
              <Label htmlFor="observations">Observations</Label>
              <Textarea id="observations" placeholder="Enter observations" />
            </div>
            <div>
              <Label htmlFor="recommendations">Recommendations</Label>
              <Textarea id="recommendations" placeholder="Enter recommendations" />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Submit Report</Button>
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
              <CardTitle>Reports List</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow
                        key={report.id}
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => setSelectedReport(report)}
                      >
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>{report.requestId}</TableCell>
                        <TableCell>{formatDate(report.createdAt)}</TableCell>
                        <TableCell>
                          <Badge variant="success">Submitted</Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedReport(report);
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

        {selectedReport && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>Report Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[600px] overflow-y-auto">
              <div>
                <p className="text-sm text-muted-foreground">Report ID</p>
                <p className="font-semibold">{selectedReport.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Request ID</p>
                <p className="font-semibold">{selectedReport.requestId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Inspection Notes</p>
                <p className="text-sm">{selectedReport.inspectionNotes}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Findings</p>
                <p className="text-sm">{selectedReport.findings}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Observations</p>
                <p className="text-sm">{selectedReport.observations}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recommendations</p>
                <p className="text-sm">{selectedReport.recommendations}</p>
              </div>
              {selectedReport.documents.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Documents</p>
                  <div className="space-y-1">
                    {selectedReport.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <FileText className="h-4 w-4" />
                        <a href="#" className="text-primary hover:underline">
                          Document {idx + 1}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
