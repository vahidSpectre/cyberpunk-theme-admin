import React, { useEffect, useState, useRef } from 'react';
import type { GaugeProps } from '../_types/components/Gauge.types';

const Gauge: React.FC<GaugeProps> = ({ value, label, color, size = 150 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const requestRef = useRef<number | null>(null);
    const startTimeRef = useRef<number>(performance.now());
    const previousValueRef = useRef(0);

    // Effect to set initial state on mount, so it doesn't animate from 0
    useEffect(() => {
        setDisplayValue(value);
        previousValueRef.current = value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const strokeWidth = 10;
    const radius = (size / 2) - (strokeWidth * 2);
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (displayValue / 100) * circumference;

    useEffect(() => {
        const startValue = previousValueRef.current;
        // if we are already at the target value, do nothing.
        if (startValue === value) return;

        startTimeRef.current = performance.now();
        const duration = 1200; // Smoother, slightly longer animation

        const animate = (timestamp: number) => {
            const elapsed = timestamp - startTimeRef.current;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out quint function for a very smooth but fast feel
            const easedProgress = 1 - Math.pow(1 - progress, 5);

            const newDisplayValue = startValue + (value - startValue) * easedProgress;
            setDisplayValue(newDisplayValue);

            if (progress < 1) {
                requestRef.current = requestAnimationFrame(animate);
            } else {
                setDisplayValue(value); // Ensure it ends on the exact value
                previousValueRef.current = value; // Update ref for next value change
            }
        };

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [value]);

    return (
        <div className="flex flex-col items-center justify-center" style={{ width: size, height: size }}>
            <svg
                className="transform -rotate-90"
                width={size}
                height={size}
            >
                <circle
                    stroke="#374151" // gray-700
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    stroke={color}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    style={{ strokeDashoffset: offset }}
                    strokeLinecap="round"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                 <filter id="glow">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold font-mono" style={{ color: color }}>
                    {Math.round(displayValue)}
                    <span className="text-xl">%</span>
                </span>
                <span className="text-xs text-gray-400 tracking-widest uppercase">{label}</span>
            </div>
        </div>
    );
};

export default Gauge;
