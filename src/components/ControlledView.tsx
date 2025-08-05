import React from 'react';

// Icons
const AttributePointIcon = ({ className }: { className?: string }) => (<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M12 2V17.77" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>);
const PerkPointsIcon = ({ className }: { className?: string }) => (<svg viewBox="0 0 16 16" fill="currentColor" className={className}><path d="M0 0h4v4H0V0zm6 0h4v4H6V0zm6 0h4v4h-4V0zM0 6h4v4H0V6zm6 6h4v4H6v-4zm6-6h4v4h-4V6zm-6 0h4v4H6V6zm-6 6h4v4H0v-4zm12 0h4v4h-4v-4z"></path></svg>);
const ReflexesIcon = ({className}: {className?: string}) => (<svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 4l12 7v10l-12 7-12-7V11l12-7z" /><path d="M16 3v26M4 11l24 10M28 11L4 21M16 13a3 3 0 100 6 3 3 0 000-6z" /></svg>);
const BodyIcon = ({className}: {className?: string}) => (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 2a4 4 0 014 4v2h-2V6a2 2 0 00-2-2 2 2 0 00-2 2v2H8V6a4 4 0 014-4z" /><path d="M8 10h8v8a4 4 0 01-4 4 4 4 0 01-4-4v-8z" /><path d="M8 12H5V9h3v3zM16 12h3V9h-3v3zM8 18H5v-3h3v3zM16 18h3v-3h-3v3z" /></svg>);
const TechIcon = ({className}: {className?: string}) => (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 8a4 4 0 100 8 4 4 0 000-8zm0 1.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" /><path d="M12 2v3m0 14v3m-9-9h3m12 0h3m-6.5-6.5l2-2m-9 9l2-2m0-5l-2-2m9 9l-2-2" /></svg>);
const IntelligenceIcon = ({className}: {className?: string}) => (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18a2 2 0 11-4 0 2 2 0 014 0zM19 18a2 2 0 11-4 0 2 2 0 014 0z" /><path d="M12 2a5 5 0 00-5 5v1h10V7a5 5 0 00-5-5z" /><path d="M7 8v5a5 5 0 005 5 5 5 0 005-5V8" /><path d="M7 16h10" /></svg>);
const CoolIcon = ({className}: {className?: string}) => (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22a10 10 0 110-20 10 10 0 010 20z" /><path d="M12 16a4 4 0 010-8 4 4 0 000 8zM12 8A4 4 0 1112 0a4 4 0 010 8z" /></svg>);

const AttributePod = ({ name, value, icon, className = '' }: { name: string, value: number, icon: React.ReactNode, className?: string }) => (
    <div className={`relative w-44 h-40 md:w-48 md:h-44 group ${className}`} >
        <div className="absolute inset-0 transition-all duration-300 group-hover:scale-105"
             style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}>
            <div className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"></div>
            <div className="absolute inset-0 border-2 border-red-500/80 transition-all duration-300 group-hover:border-red-400 group-hover:shadow-[0_0_20px_theme(colors.red.500)]"
                 style={{ clipPath: 'inherit' }}></div>
        </div>
        <div className="relative z-10 text-center text-cyan-400 flex flex-col justify-center items-center h-full transition-all duration-300 group-hover:scale-105">
            <div className="text-sm md:text-base uppercase font-bold tracking-widest font-orbitron">{name}</div>
            <div className="my-2 text-cyan-300">{icon}</div>
            <div className="text-3xl font-orbitron">{value}</div>
            <div className="text-xs uppercase opacity-70">Value</div>
        </div>
    </div>
);

const EmptyPod = ({ className = '' }: { className?: string }) => (
    <div className={`relative w-44 h-40 md:w-48 md:h-44 group ${className}`}>
        <div className="absolute inset-0"
             style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}>
            <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
            <div className="absolute inset-0 border-2 border-red-900/50 transition-all duration-300 group-hover:border-red-700/80"
                 style={{ clipPath: 'inherit' }}></div>
        </div>
    </div>
);


const ControlledView: React.FC = () => {
  return (
    <div className="relative w-full text-cyan-300 font-share-tech-mono flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] p-4 animate-[fadeIn_0.5s_ease-in-out]">
        <style>{`
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            .font-orbitron { font-family: 'Orbitron', sans-serif; }
        `}</style>
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255, 0, 0, 0.1) 1px, transparent 1px)', backgroundSize: '2rem 2rem' }}></div>
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.15), transparent 70%)' }}></div>
        </div>
        
        {/* Main Content */}
        <main className="w-full flex-grow flex justify-center items-center py-4">
             <div className="w-full max-w-5xl flex justify-center items-center relative z-10">
                {/* Center Skill Tree */}
                <div className="relative w-[600px] h-[600px] flex items-center justify-center scale-90 md:scale-100">
                    <svg className="absolute w-full h-full text-red-500/20 pointer-events-none" viewBox="0 0 600 600">
                        {/* From Level (300,300) to... */}
                        <path d="M300 300 L 300 124" stroke="currentColor" strokeWidth="1" />
                        <path d="M300 300 L 444 212" stroke="currentColor" strokeWidth="1" />
                        <path d="M300 300 L 156 212" stroke="currentColor" strokeWidth="1" />
                        <path d="M300 300 L 444 388" stroke="currentColor" strokeWidth="1" />
                        <path d="M300 300 L 156 388" stroke="currentColor" strokeWidth="1" />
                        <path d="M300 300 L 300 476" stroke="currentColor" strokeWidth="1" />
                    </svg>

                    <AttributePod name="Reflexes" value={5} icon={<ReflexesIcon className="w-9 h-9" />} className="absolute top-[36px] left-1/2 -translate-x-1/2" />
                    <AttributePod name="Body" value={3} icon={<BodyIcon className="w-9 h-9" />} className="absolute top-[124px] left-[60px]" />
                    <AttributePod name="Technical Ability" value={7} icon={<TechIcon className="w-9 h-9" />} className="absolute top-[124px] right-[60px]" />

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative w-40 h-40 md:w-48 md:h-44 flex items-center justify-center group" style={{ clipPath: 'polygon(25% 0, 75% 0, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0 75%, 0 25%)' }}>
                             <div className="absolute inset-0 bg-cyan-900/50 backdrop-blur-sm group-hover:bg-cyan-800/50 transition-colors" style={{ clipPath: 'inherit' }}></div>
                             <div className="absolute inset-0 border-2 border-cyan-400/50" style={{ clipPath: 'inherit' }}></div>
                             <div className="relative text-center text-cyan-200">
                                <div className="text-5xl font-orbitron">8</div>
                                <div className="text-lg uppercase font-bold tracking-widest mt-2 font-orbitron">Level</div>
                            </div>
                        </div>
                    </div>
                    
                    <AttributePod name="Intelligence" value={7} icon={<IntelligenceIcon className="w-9 h-9" />} className="absolute top-[300px] left-[60px]" />
                    <AttributePod name="Cool" value={6} icon={<CoolIcon className="w-9 h-9" />} className="absolute top-[300px] right-[60px]" />
                    
                    <EmptyPod className="absolute top-[388px] left-1/2 -translate-x-1/2" />
                </div>
             </div>
        </main>
    </div>
  );
};

export default ControlledView;
