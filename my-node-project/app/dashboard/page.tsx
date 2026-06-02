'use client';

import React, { useEffect } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { StatCard } from '@/components/dashboard/StatCard';
import {
  RequestsChart,
  StatusDistributionChart,
  WorkTypeChart,
} from '@/components/dashboard/Charts';
import { RecentActivityTable, UpcomingInspectionsTable } from '@/components/dashboard/Tables';
import {
  BarChart3,
  CheckCircle,
  Clock,
  FileText,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useInspectionStore } from '@/store/inspectionStore';
import { useNotificationStore } from '@/store/notificationStore';

export default function DashboardPage() {
  const { requests, fetchRequests, fetchStats, stats, isLoading } = useInspectionStore();
  const { fetchNotifications } = useNotificationStore();

  useEffect(() => {
    fetchRequests();
    fetchStats();
    fetchNotifications();
  }, [fetchRequests, fetchStats, fetchNotifications]);

  // Compute stats from loaded requests when backend stats aren't available
  const computedStats = stats || {
    totalRequests: requests.length,
    pendingRequests: requests.filter((r) => r.status === 'Pending').length,
    approvedRequests: requests.filter((r) => r.status === 'Approved').length,
    rejectedRequests: requests.filter((r) => r.status === 'Rejected').length,
    completedRequests: requests.filter((r) => r.status === 'Completed').length,
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <Breadcrumb className="mt-2" />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <StatCard
            icon={FileText}
            label="Total Requests"
            value={computedStats.totalRequests}
            change={12}
            changeType="increase"
          />
          <StatCard
            icon={Clock}
            label="Pending"
            value={computedStats.pendingRequests}
            change={5}
            changeType="increase"
          />
          <StatCard
            icon={CheckCircle}
            label="Approved"
            value={computedStats.approvedRequests}
            change={8}
            changeType="increase"
          />
          <StatCard
            icon={TrendingDown}
            label="Rejected"
            value={computedStats.rejectedRequests}
            change={2}
            changeType="decrease"
          />
          <StatCard
            icon={BarChart3}
            label="Completed"
            value={computedStats.completedRequests}
            change={15}
            changeType="increase"
          />
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RequestsChart />
        </div>
        <WorkTypeChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StatusDistributionChart />
      </div>

      <div className="grid gap-6">
        <RecentActivityTable />
      </div>

      <div className="grid gap-6">
        <UpcomingInspectionsTable />
      </div>
    </div>
  );
}
