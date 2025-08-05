import React, { useMemo, useState, useEffect } from 'react';
import type { WaterfallChartProps, ProcessedWaterfallItem } from '../_types/components/WaterfallChart.types';

const colors = {
    increase: '#06b6d4', // cyan-500
    decrease: '#ec4899', // pink-500
    total: '#8b5cf6',   // violet-500
};

const formatValue = (value: number) => {
    return `${(value / 1000).toFixed(0)}k`;
};

const WaterfallChart: React.FC<WaterfallChartProps> = ({ data }) => {
    const [visibleItems, setVisibleItems] = useState<number[]>([]);

    const processedData = useMemo((): ProcessedWaterfallItem[] => {
        let cumulative = 0;
        return data.map(item => {
            const start = item.type === 'total' ? 0 : cumulative;
            const end = item.type === 'total' ? item.value : cumulative + item.value;
            cumulative = end;
            return {
                ...item,
                start,
                end,
            };
        });
    }, [data]);

    const { yMin, yMax, yRange } = useMemo(() => {
        const allValues = processedData.flatMap(d => [d.start, d.end]);
        const yMin = Math.min(0, ...allValues);
        const yMax = Math.max(...allValues);
        const yRange = yMax - yMin;
        return { yMin, yMax, yRange: yRange === 0 ? 1 : yRange };
    }, [processedData]);

    useEffect(() => {
        setVisibleItems([]);
        const timeouts = processedData.map((_, index) =>
            setTimeout(() => {
                setVisibleItems(prev => [...prev, index]);
            }, index * 100)
        );
        return () => timeouts.forEach(clearTimeout);
    }, [processedData.length]);


    const scaleY = (value: number) => ((value - yMin) / yRange) * 100;

    return (
        <div className="w-full h-full flex flex-col font-mono">
            <div className="flex-grow w-full relative">
                {/* Y-Axis Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                    {[1, 0.75, 0.5, 0.25, 0].map(multiple => (
                        <div key={multiple} className="flex items-center">
                            <span className="text-xs text-gray-500 pr-2 w-12 text-right">
                                {formatValue(yMin + yRange * multiple)}
                            </span>
                            <div className="flex-1 border-t border-cyan-500/10"></div>
                        </div>
                    ))}
                </div>

                {/* Bars */}
                <div className="absolute inset-0 ml-12 flex justify-around px-4">
                    {processedData.map((item, index) => {
                        const isVisible = visibleItems.includes(index);
                        const bottom = scaleY(Math.min(item.start, item.end));
                        const height = Math.abs(scaleY(item.end) - scaleY(item.start));
                        const color = colors[item.type];
                        const shadowColor = item.type === 'decrease' ? 'rgba(236, 72, 153, 0.5)' : item.type === 'increase' ? 'rgba(6, 182, 212, 0.5)' : 'rgba(139, 92, 246, 0.5)';
                        
                        // Connecting line
                        const prevItem = index > 0 ? processedData[index - 1] : null;
                        const connectorBottom = prevItem ? scaleY(prevItem.end) : 0;
                        
                        return (
                            <div key={index} className="w-full h-full relative flex-1 flex justify-center">
                                {/* Bar */}
                                <div
                                    className="absolute transition-transform duration-500 ease-out"
                                    style={{
                                        bottom: `${bottom}%`,
                                        height: `${height}%`,
                                        width: '50%',
                                        backgroundColor: color,
                                        boxShadow: `0 0 12px ${shadowColor}`,
                                        transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
                                        transformOrigin: item.value >= 0 ? 'bottom' : 'top',
                                    }}
                                >
                                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-bold" style={{color}}>
                                        {formatValue(item.value)}
                                    </span>
                                </div>
                                 {/* Connector */}
                                {prevItem && item.type !== 'total' && (
                                     <div
                                        className="absolute h-px bg-gray-600 border-b border-dashed border-gray-600 transition-opacity duration-500"
                                        style={{
                                            bottom: `${connectorBottom}%`,
                                            left: '-50%',
                                            right: '50%',
                                            opacity: isVisible ? 1 : 0,
                                            transitionDelay: `${index * 100}ms`,
                                        }}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
            {/* X-Axis Labels */}
            <div className="h-8 ml-12 flex justify-around px-4 border-t border-cyan-500/20 pt-2">
                 {processedData.map((item, index) => (
                    <div key={index} className="text-xs text-gray-400 text-center flex-1">
                        {item.label}
                    </div>
                 ))}
            </div>
        </div>
    );
};

export default WaterfallChart;