import React from 'react';
import type { PageHeaderProps } from '../_types/components/PageHeader.types';

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => (
    <header className="mb-8 border-b-2 border-cyan-500/20 pb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-orbitron glitch" data-text={title}>{title}</h2>
        {subtitle && <p className="text-gray-400 mt-2 tracking-wider text-sm md:text-base flicker">{subtitle}</p>}
    </header>
);

export default PageHeader;
