import React from 'react';
import type { SystemStatusDonutProps } from '../_types/components/SystemStatusDonut.types';

const SystemStatusDonut: React.FC<SystemStatusDonutProps> = ({ data, size = 200 }) => {
    const strokeWidth = 8;
    const radius = (size / 2) - strokeWidth * 2;
    const circumference = 2 * Math.PI * radius;
    const totalValue = data.reduce((sum, segment) => sum + segment.value, 0) || 1;

    let cumulativePercentage = 0;

    return (
        <div className="relative flex flex-col items-center justify-center group" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
                <defs>
                    <linearGradient id="spinning-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: 'rgba(6, 182, 212, 0)'}} />
                        <stop offset="50%" style={{stopColor: 'rgba(6, 182, 212, 1)', stopOpacity: 0.8}} />
                        <stop offset="100%" style={{stopColor: 'rgba(6, 182, 212, 0)'}} />
                    </linearGradient>

                    <filter id="donutGlow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <mask id="dashed-mask">
                        <circle
                            cx={size / 2}
                            cy={size / 2}
                            r={radius + strokeWidth * 1.5}
                            fill="transparent"
                            stroke="white"
                            strokeWidth="1"
                            strokeDasharray="2 8"
                        />
                    </mask>
                </defs>

                {/* Background Rings */}
                <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(6, 182, 212, 0.1)" strokeWidth={strokeWidth} fill="transparent" />
                <circle cx={size / 2} cy={size / 2} r={radius - strokeWidth * 2} stroke="rgba(6, 182, 212, 0.1)" strokeWidth="1" fill="transparent" />
                <circle cx={size / 2} cy={size / 2} r={radius + strokeWidth * 2} stroke="rgba(236, 72, 153, 0.1)" strokeWidth="1" fill="transparent" />
                
                {/* New Outer Spinning Ring */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius + strokeWidth * 2.2}
                    fill="transparent"
                    stroke="url(#spinning-gradient)"
                    strokeWidth="2"
                    className="animate-spin-reverse-slow"
                />

                {/* Outer rotating dashed ring */}
                 <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius + strokeWidth * 1.5}
                    fill="transparent"
                    stroke="rgba(236, 72, 153, 0.5)"
                    strokeWidth="2"
                    mask="url(#dashed-mask)"
                    className="animate-[spin_40s_linear_infinite]"
                 />


                {/* Data Segments */}
                {data.map((segment, index) => {
                    const percentage = segment.value / totalValue;
                    const arcLength = percentage * circumference;
                    const offset = cumulativePercentage * circumference;
                    cumulativePercentage += percentage;

                    return (
                        <circle
                            key={index}
                            r={radius}
                            cx={size / 2}
                            cy={size / 2}
                            fill="transparent"
                            stroke={segment.color}
                            strokeWidth={strokeWidth}
                            strokeDasharray={`${arcLength} ${circumference - arcLength}`}
                            strokeDashoffset={-offset}
                            className="transition-all duration-700 origin-center group-hover:stroke-[10px]"
                            style={{ filter: 'url(#donutGlow)' }}
                            strokeLinecap="round"
                        />
                    );
                })}

            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-xl font-bold text-green-400 drop-shadow-[0_0_4px_rgba(52,211,153,0.8)] flicker">NOMINAL</span>
                <span className="text-xs text-gray-400 uppercase tracking-widest mt-1">System Status</span>
            </div>
        </div>
    );
};

export default SystemStatusDonut;