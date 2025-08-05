import React from 'react';
import type { ToggleSwitchProps } from '../_types/components/ToggleSwitch.types';

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ enabled, onChange, label }) => {
    return (
        <label htmlFor="toggle-switch" className="flex items-center cursor-pointer group">
            {label && <span className="mr-3 text-sm font-medium text-gray-300">{label}</span>}
            <div className="relative">
                <input
                    id="toggle-switch"
                    type="checkbox"
                    className="sr-only"
                    checked={enabled}
                    onChange={() => onChange(!enabled)}
                />
                <div className={`block w-14 h-8 rounded-full transition-colors ${enabled ? 'bg-cyan-500/80' : 'bg-gray-700'}`}></div>
                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform shadow-md ${enabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
        </label>
    );
};

export default ToggleSwitch;
