'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  ClipboardList,
  CheckSquare,
  Users,
  BarChart3,
  RefreshCw,
  Bell,
  Settings,
} from 'lucide-react';

const mobileMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Calendar, label: 'Schedule Inspection', href: '/schedule-inspection' },
  { icon: FileText, label: 'Inspection Requests', href: '/inspection-requests' },
  { icon: ClipboardList, label: 'Inspection Details', href: '/inspection-details' },
  { icon: CheckSquare, label: 'Assignments', href: '/assignment-management' },
  { icon: Users, label: 'Employees', href: '/employee-management' },
  { icon: BarChart3, label: 'Reports', href: '/reports' },
  { icon: RefreshCw, label: 'Reschedule', href: '/reschedule' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: Settings, label: 'Profile', href: '/profile' },
];

export function MobileSidebar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-lg shadow-inner lg:hidden">
      <ul className="mx-auto flex max-w-5xl justify-between px-3 py-2">
        {mobileMenuItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center rounded-xl px-2 py-2 text-xs transition-colors',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="mt-1">{item.label.split(' ')[0]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
