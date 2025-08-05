import type React from 'react';

export interface StatCardProps {
    title: string;
    value: React.ReactNode;
    change?: string;
    isPositive: boolean;
    icon: React.ReactNode;
}