import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getStatusColor = (status: string): string => {
  const statusColorMap: Record<string, string> = {
    'Draft': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
    'Pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Approved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    'Completed': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'InProgress': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
    'Scheduled': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'Cancelled': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
    'Active': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Inactive': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
  };
  return statusColorMap[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
};

export const getStatusBadgeVariant = (status: string): 'default' | 'secondary' | 'success' | 'destructive' | 'warning' | 'info' => {
  const statusVariantMap: Record<string, 'default' | 'secondary' | 'success' | 'destructive' | 'warning' | 'info'> = {
    'Draft': 'secondary',
    'Pending': 'warning',
    'Approved': 'success',
    'Rejected': 'destructive',
    'Completed': 'success',
    'InProgress': 'info',
    'Scheduled': 'info',
    'Cancelled': 'secondary',
    'Active': 'success',
    'Inactive': 'secondary',
  };
  return statusVariantMap[status] || 'secondary';
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const parseTimeString = (timeStr: string): Date => {
  const [hours = 0, minutes = 0] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0);
  return date;
};

export const formatTime = (timeStr: string): string => {
  const [hours = '0', minutes = '0'] = timeStr.split(':');
  const hour = parseInt(hours, 10);
  const minute = parseInt(minutes, 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  const adjustedHour = hour % 12 || 12;
  return `${adjustedHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${period}`;
};
