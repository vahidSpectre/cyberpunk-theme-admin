import React, { useEffect, useState, useRef } from 'react';
import type { LinearGaugeProps } from '../_types/components/LinearGauge.types';

const LinearGauge: React.FC<LinearGaugeProps> = ({ label, value, color }) => {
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
        <div className="w-full">
            <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-300 uppercase tracking-wider">{label}</span>
                <span className="text-sm font-mono" style={{ color }}>{Math.round(displayValue)}%</span>
            </div>
            <div className="h-3 w-full bg-black/30 rounded-full overflow-hidden border border-gray-700/50 relative p-0.5">
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${displayValue}%`,
                        backgroundColor: color,
                        boxShadow: `0 0 8px ${color}`
                    }}
                ></div>
            </div>
        </div>
    );
};

export default LinearGauge;
