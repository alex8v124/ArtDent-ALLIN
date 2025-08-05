
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'Disponible' | 'No Disponible';
  className?: string;
}

const statusConfig = {
  'Disponible': {
    icon: CheckCircle,
    className: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100',
  },
  'No Disponible': {
    icon: XCircle,
    className: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-100',
  },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = statusConfig[status];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn("flex items-center gap-1.5 w-fit", config.className, className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{status}</span>
    </Badge>
  );
};

export default StatusBadge;
