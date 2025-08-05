import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import WaterfallChart from '../components/WaterfallChart';
import { getAnalyticsData } from '../api';
import type { AnalyticsData, BarChartItem, WaterfallChartItem, GenreDataItem } from '../_types/pages/AnalyticsPage.types';
import PageHeader from '../components/PageHeader';
import FallingNumber from '../components/FallingNumber';

const BarChart: React.FC<{ data: BarChartItem[]; color: string }> = ({ data, color }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    return (
        <div className="flex justify-around items-end h-64 space-x-2 pt-4">
            {data.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center group">
                    <div
                        className="w-full bg-gray-700/50 rounded-t-md transition-all duration-300 group-hover:shadow-lg"
                        style={{
                            height: `${(item.value / maxValue) * 100}%`,
                            backgroundColor: color,
                            transformOrigin: 'bottom',
                            animation: `grow-bar 0.7s ${index * 100}ms ease-out forwards`,
                         }}
                    >
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs text-center -mt-5 font-bold">{item.value}</div>
                    </div>
                    <span className="text-xs text-gray-400 mt-2">{item.label}</span>
                </div>
            ))}
        </div>
    );
};

const GenreProgressBar: React.FC<{ genre: GenreDataItem; index: number }> = ({ genre, index }) => {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setWidth(genre.value);
        }, 100 + index * 100);
        return () => clearTimeout(timer);
    }, [genre.value, index]);

    return (
        <div key={genre.name}>
            <div className="flex justify-between items-center mb-1">
                <span className="text-gray-300">{genre.name}</span>
                <span className="text-white font-mono"><FallingNumber value={genre.value} />%</span>
            </div>
            <div className="w-full bg-gray-700/50 rounded-full h-2.5">
                <div
                    className="h-2.5 rounded-full transition-all duration-700 ease-out"
                    style={{
                        width: `${width}%`,
                        background: `linear-gradient(90deg, ${genre.color} 0%, #ec4899 100%)`,
                    }}
                ></div>
            </div>
        </div>
    );
};

const AnalyticsPage: React.FC = () => {
    const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getAnalyticsData()
            .then(data => setAnalyticsData(data))
            .catch(err => console.error("Failed to fetch analytics data:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ COMPILING ANALYTICS... ]</h2>
                </div>
            </div>
        );
    }

    if (!analyticsData) {
        return (
            <div className="p-8 flex items-center justify-center h-full">
                <p className="text-red-500">Failed to load analytics data.</p>
            </div>
        );
    }

    return (
        <div className="p-8">
            <PageHeader title="System Analytics" subtitle="Deep-dive metrics and revenue analysis" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card title="Stories Generated (Last 6 Months)">
                    <BarChart data={analyticsData.storyGrowth} color="#ec4899" />
                </Card>
                <Card title="Top Genres">
                    <div className="space-y-4 pt-4">
                        {analyticsData.topGenres.map((genre, index) => (
                            <GenreProgressBar key={genre.name} genre={genre} index={index} />
                        ))}
                    </div>
                </Card>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card title="Net Revenue Breakdown (Q2)" className="lg:col-span-2">
                    <div className="h-96">
                       {analyticsData.netRevenue && <WaterfallChart data={analyticsData.netRevenue} />}
                    </div>
                </Card>
                 <Card title="AI Insights">
                    <div className="space-y-4 text-sm text-gray-300 font-mono">
                        <p className='flicker'><span className="text-cyan-400">&gt; </span>Story generation trending <span className="text-green-400">upward <FallingNumber value={34} />%</span> since last quarter.</p>
                        <p><span className="text-cyan-400">&gt; </span>'Cyberpunk' remains the dominant genre, suggesting high user engagement with core theme.</p>
                        <p><span className="text-cyan-400">&gt; </span><span className="text-yellow-400">[Anomaly Detected]</span> User 'circuit_siren' shows story output 250% above average.</p>
                        <p><span className="text-cyan-400">&gt; </span>Net profit margin is stable at <span className="text-green-400"><FallingNumber value={33.3} precision={1} />%</span>.</p>
                        <p className='flicker'><span className="text-cyan-400">&gt; </span>Recommendation: Promote 'Noir' genre to diversify content portfolio.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AnalyticsPage;
