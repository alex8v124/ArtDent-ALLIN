
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle, Clock, RefreshCcw, XCircle } from 'lucide-react';

type Status = 'Cancelada' | 'Confirmada' | 'Pendiente' | 'Completada';

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  Completada: {
    icon: RefreshCcw,
    className: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  },
  Confirmada: {
    icon: CheckCircle,
    className: 'bg-green-100 text-green-800 border-green-200',
  },
  Pendiente: {
    icon: Clock,
    className: 'bg-orange-100 text-orange-800 border-orange-200',
  },
  Cancelada: {
    icon: XCircle,
    className: 'bg-red-100 text-red-800 border-red-200',
  },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn("flex items-center gap-1.5 w-fit", config.className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{status}</span>
    </Badge>
  );
};

export default StatusBadge;
