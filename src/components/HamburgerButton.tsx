import React from 'react';
import type { HamburgerButtonProps } from '../_types/components/HamburgerButton.types';

const HamburgerButton: React.FC<HamburgerButtonProps> = ({ isOpen, onClick, className = '' }) => {
    return (
        <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={onClick}
            className={`relative z-50 h-8 w-8 text-cyan-400 transition-transform duration-500 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 rounded-md ${className}`}
        >
            <div className="absolute w-6 h-full top-0 left-1/2 -ml-3 flex flex-col justify-center items-center">
                <span className={`block absolute h-0.5 w-full bg-current transform transition-all duration-300 ease-in-out ${isOpen ? 'rotate-45' : '-translate-y-2'}`}></span>
                <span className={`block absolute h-0.5 w-full bg-current transition-all duration-300 ease-in-out ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block absolute h-0.5 w-full bg-current transform transition-all duration-300 ease-in-out ${isOpen ? '-rotate-45' : 'translate-y-2'}`}></span>
            </div>
        </button>
    );
};

export default HamburgerButton;
