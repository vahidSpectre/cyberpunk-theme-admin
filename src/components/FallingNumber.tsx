import React, { useState, useEffect, useRef } from 'react';
import type { FallingNumberProps } from '../_types/components/FallingNumber.types';

const FallingNumber: React.FC<FallingNumberProps> = ({ value, duration = 1200, className = '', precision = 0 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const requestRef = useRef<number | null>(null);
    const startTimeRef = useRef<number>(performance.now());
    const initialValueRef = useRef(0);

    // Effect to set initial state on mount, so it doesn't animate from 0
    useEffect(() => {
        setDisplayValue(value);
        initialValueRef.current = value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
    useEffect(() => {
        const startValue = initialValueRef.current;
        // if we are already at the target value, do nothing.
        if (startValue === value) return;

        startTimeRef.current = performance.now();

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
                initialValueRef.current = value; // Update ref for next value change
            }
        };

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [value, duration]);

    return (
        <span className={className}>
            {displayValue.toFixed(precision)}
        </span>
    );
};

export default FallingNumber;
