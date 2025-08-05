import React from 'react';
import type { StatCardProps } from '../_types/components/StatCard.types';
import { UsersIcon } from './Icons';

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon }) => {
    return (
        <div className="bg-gray-900/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-pink-500/30 relative overflow-hidden transition-all duration-300 hover:border-pink-500/80 hover:shadow-2xl hover:shadow-pink-500/20 group">
             <div className="absolute -top-4 -left-4 w-1/2 h-1/2 bg-gradient-to-br from-cyan-500/30 to-transparent blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
             <div className="absolute -bottom-4 -right-4 w-1/2 h-1/2 bg-gradient-to-tl from-pink-500/30 to-transparent blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
            
            <div className="relative z-10 flex items-start justify-between">
                <div>
                    <h3 className="text-gray-400 text-sm uppercase tracking-wider">{title}</h3>
                    <p className="text-3xl font-bold text-white mt-2 font-orbitron">{value}</p>
                    {change && <p className={`text-sm mt-1 font-mono ${isPositive ? 'text-green-400' : 'text-red-400'}`}>{change}</p>}
                </div>
                <div className="text-pink-500/50 group-hover:text-pink-400 transition-colors">
                    {icon}
                </div>
            </div>
        </div>
    );
};

export default StatCard;
