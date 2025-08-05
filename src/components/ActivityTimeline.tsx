import React from 'react';
import type { ActivityTimelineProps } from '../_types/components/ActivityTimeline.types';
import type { ActivityEvent } from '../_types/pages/DashboardPage.types';
import { ArrowUpOnSquareStackIcon, ShieldCheckIcon, TrophyIcon, SettingsIcon } from './Icons';
import Card from './Card';

const timeSince = (date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return `${Math.floor(interval)}y ago`;
    interval = seconds / 86400;
    if (interval > 1) return `${Math.floor(interval)}d ago`;
    interval = seconds / 3600;
    if (interval > 1) return `${Math.floor(interval)}h ago`;
    interval = seconds / 60;
    if (interval > 1) return `${Math.floor(interval)}m ago`;
    return `${Math.floor(seconds)}s ago`;
};

const eventConfig: Record<ActivityEvent['type'], { icon: React.FC<{className?: string}>; color: string }> = {
    deployment: { icon: ArrowUpOnSquareStackIcon, color: 'border-cyan-500' },
    security: { icon: ShieldCheckIcon, color: 'border-red-500' },
    milestone: { icon: TrophyIcon, color: 'border-yellow-500' },
    system: { icon: SettingsIcon, color: 'border-gray-500' },
};

const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ events }) => {
    return (
        <Card title="Recent Activity" contentClassName="h-[22.5rem] overflow-y-auto pr-2">
            <div className="relative">
                {/* The timeline bar */}
                <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-cyan-500/20"></div>

                <ul className="space-y-6">
                    {events.map((event, index) => {
                        const config = eventConfig[event.type];
                        const Icon = config.icon;
                        return (
                            <li key={event.id} className="flex items-start space-x-4 animate-[fadeIn_0.5s_ease-in-out]" style={{animationDelay: `${index * 100}ms`, animationFillMode: 'both'}}>
                                <div className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center border-2 ${config.color}`}>
                                    <Icon className="h-5 w-5 text-gray-300" />
                                </div>
                                <div className="flex-grow pt-1">
                                    <p className="text-sm text-gray-200">{event.message}</p>
                                    <p className="text-xs text-gray-500 font-mono mt-1">{timeSince(new Date(event.timestamp))}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Card>
    );
};

export default ActivityTimeline;
