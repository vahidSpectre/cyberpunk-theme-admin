import React from 'react';
import type { CardProps } from '../_types/components/Card.types';

const Card: React.FC<CardProps> = ({ children, className = '', title, contentClassName = '' }) => {
    return (
        <div className={`bg-gray-900/50 backdrop-blur-sm p-6 rounded-lg border border-cyan-500/30 relative overflow-hidden h-full ${className}`}>
             <div className="absolute -top-8 -left-8 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl animate-pulse"></div>
             <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl animate-pulse [animation-delay:0.5s]"></div>
            <div className="relative z-10">
                {title && <h3 className="text-xl font-bold text-white mb-6 border-b border-cyan-500/20 pb-3">{title}</h3>}
                <div className={contentClassName}>{children}</div>
            </div>
        </div>
    );
};

export default Card;
