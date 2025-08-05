import React from 'react';
import type { ThreatLevelIndicatorProps } from '../_types/components/ThreatLevelIndicator.types';
import type { ThreatLevel } from '../_types/pages/DashboardPage.types';
import { ShieldCheckIcon } from './Icons';
import Card from './Card';

const levelConfig: Record<ThreatLevel, { color: string; ringClass: string; textClass: string }> = {
    NOMINAL: { color: '#06b6d4', ringClass: 'text-cyan-400', textClass: 'text-cyan-300' },
    ELEVATED: { color: '#f59e0b', ringClass: 'text-yellow-400', textClass: 'text-yellow-300' },
    HIGH: { color: '#ef4444', ringClass: 'text-red-500', textClass: 'text-red-400' },
    CRITICAL: { color: '#ec4899', ringClass: 'text-pink-500', textClass: 'text-pink-400' },
};

const ThreatLevelIndicator: React.FC<ThreatLevelIndicatorProps> = ({ level, details }) => {
    const config = levelConfig[level];

    return (
        <Card title="System Threat Level">
            <div className="flex flex-col items-center justify-center h-full pt-4">
                <div className="relative w-48 h-48 flex items-center justify-center">
                    {/* Animated rings */}
                    <div className={`absolute inset-0 rounded-full ${config.ringClass} opacity-10 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]`}></div>
                    <div className={`absolute inset-4 rounded-full ${config.ringClass} opacity-20`}></div>
                    <div className={`absolute inset-8 rounded-full ${config.ringClass} opacity-30 animate-pulse`}></div>
                    <div className={`absolute inset-12 rounded-full bg-black/50 border-2 border-dashed ${config.ringClass} opacity-50`}></div>
                    
                    {/* Central Icon and Text */}
                    <div className="relative text-center z-10">
                        <ShieldCheckIcon className={`h-12 w-12 mx-auto ${config.textClass}`} />
                        <h4 className={`text-2xl font-orbitron font-bold mt-2 ${config.textClass}`}>{level}</h4>
                    </div>
                </div>
                <p className="text-center text-sm text-gray-400 mt-6 px-4 h-10">{details}</p>
            </div>
        </Card>
    );
};

export default ThreatLevelIndicator;
