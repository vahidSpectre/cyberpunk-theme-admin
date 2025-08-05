import React, { useEffect } from 'react';
import type { SignalLossOverlayProps } from '../_types/components/SignalLossOverlay.types';

const SignalLossOverlay: React.FC<SignalLossOverlayProps> = ({ isPlaying, onAnimationEnd }) => {

    useEffect(() => {
        if (isPlaying) {
            document.body.style.overflow = 'hidden';
            const timeoutId = setTimeout(() => {
                onAnimationEnd();
            }, 500); // Corresponds to the longest animation duration (1s)

            return () => {
                clearTimeout(timeoutId);
                document.body.style.overflow = '';
            };
        }
    }, [isPlaying, onAnimationEnd]);


    if (!isPlaying) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[9999] bg-black pointer-events-none signal-loss-active"
        >
             <div className="w-full h-full signal-glitch-split"></div>
        </div>
    );
};

export default SignalLossOverlay;