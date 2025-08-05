"use client";

import React from 'react';
import type { UserRole } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Shield, User, Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleBadgeProps {
  role: UserRole;
  className?: string;
}

const roleConfig = {
  Administrador: {
    icon: Shield,
    className: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-100',
  },
  Secretaria: {
    icon: User,
    className: 'bg-cyan-100 text-cyan-700 border-cyan-200 hover:bg-cyan-100',
  },
  Odontólogo: {
    icon: Stethoscope,
    className: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100',
  },
};

const RoleBadge: React.FC<RoleBadgeProps> = ({ role, className }) => {
  const config = roleConfig[role];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn("flex items-center gap-1.5 w-fit", config.className, className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{role}</span>
    </Badge>
  );
};

export default RoleBadge;
