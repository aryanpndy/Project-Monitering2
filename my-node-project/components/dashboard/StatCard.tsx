'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  className?: string;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  change,
  changeType = 'increase',
  className,
}: StatCardProps) {
  return (
    <Card className={cn('glass hover:shadow-lg transition-shadow', className)}>
      <CardContent className="flex items-center justify-between p-6">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold">{value.toLocaleString()}</p>
          {change !== undefined && (
            <p
              className={cn(
                'text-xs font-medium',
                changeType === 'increase'
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              )}
            >
              {changeType === 'increase' ? '+' : '-'}{Math.abs(change)}% from last month
            </p>
          )}
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-7 w-7 text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}
