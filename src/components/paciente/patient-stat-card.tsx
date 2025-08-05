"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface PatientStatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'orange' | 'cyan';
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-400 text-white',
  green: 'from-green-500 to-green-400 text-white',
  orange: 'from-orange-500 to-orange-400 text-white',
  cyan: 'from-cyan-500 to-cyan-400 text-white',
};

const PatientStatCard: React.FC<PatientStatCardProps> = ({ title, value, icon: Icon, color = 'blue' }) => {
  return (
    <Card className={cn(
        'shadow-lg text-white transform hover:-translate-y-1 transition-transform duration-300',
        
    )}>
      <CardContent className={cn('p-5 flex items-center justify-between bg-gradient-to-br rounded-lg', colorClasses[color])}>
        <div>
          <p className="text-3xl font-bold">{value}</p>
          <p className="text-sm font-medium opacity-90">{title}</p>
        </div>
        <Icon className="h-8 w-8 opacity-75" />
      </CardContent>
    </Card>
  );
};

export default PatientStatCard;
