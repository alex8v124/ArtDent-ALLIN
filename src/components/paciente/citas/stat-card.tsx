
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'orange' | 'cyan';
}

const colorClasses = {
  blue: 'bg-blue-500 text-white',
  green: 'bg-green-500 text-white',
  orange: 'bg-orange-500 text-white',
  cyan: 'bg-cyan-500 text-white',
};

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color = 'blue' }) => {
  return (
    <Card className={cn(
        'shadow-md text-white transform hover:-translate-y-1 transition-transform duration-300',
        colorClasses[color]
    )}>
      <CardContent className='p-5 flex items-center justify-between rounded-lg'>
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <Icon className="h-8 w-8 opacity-75" />
      </CardContent>
    </Card>
  );
};

export default StatCard;
