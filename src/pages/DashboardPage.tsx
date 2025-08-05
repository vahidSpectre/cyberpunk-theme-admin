import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Gauge from '../components/Gauge';
import LinearGauge from '../components/LinearGauge';
import SystemStatusDonut from '../components/SystemStatusDonut';
import ControlledView from '../components/ControlledView';
import FallingNumber from '../components/FallingNumber';
import { getDashboardStats, getResourceUtilization, getCoreSystems, getSystemStatus, getSubSystemHealth, getThreatLevel, getRecentActivity, getTopAgents } from '../api';
import type { StatCardData, SubSystemHealthData, ThreatLevelData, ActivityEvent, TopAgent } from '../_types/pages/DashboardPage.types';
import type { LinearGaugeData } from '../_types/components/LinearGauge.types';
import type { GaugeData } from '../_types/components/Gauge.types';
import type { DonutSegmentData } from '../_types/components/SystemStatusDonut.types';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { UsersIcon, StoryIcon, SettingsIcon, AnalyticsIcon, NetworkIcon, ShieldCheckIcon, ArrowPathIcon, SignalIcon, TrophyIcon } from '../components/Icons';
import ThreatLevelIndicator from '../components/ThreatLevelIndicator';
import ActivityTimeline from '../components/ActivityTimeline';
import LiveLogFeed from '../components/LiveLogFeed';

const DashboardPage: React.FC = () => {
    const [stats, setStats] = useState<StatCardData[]>([]);
    const [resources, setResources] = useState<LinearGaugeData[]>([]);
    const [coreSystems, setCoreSystems] = useState<GaugeData[]>([]);
    const [systemStatus, setSystemStatus] = useState<DonutSegmentData[]>([]);
    const [subSystemHealth, setSubSystemHealth] = useState<SubSystemHealthData[]>([]);
    const [threatLevel, setThreatLevel] = useState<ThreatLevelData | null>(null);
    const [recentActivity, setRecentActivity] = useState<ActivityEvent[]>([]);
    const [topAgents, setTopAgents] = useState<TopAgent[]>([]);
    const [loading, setLoading] = useState(true);
    const [isControlledView, setIsControlledView] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [
                    statsData,
                    resourcesData,
                    coreSystemsData,
                    systemStatusData,
                    subSystemHealthData,
                    threatLevelData,
                    activityData,
                    agentsData
                ] = await Promise.all([
                    getDashboardStats(),
                    getResourceUtilization(),
                    getCoreSystems(),
                    getSystemStatus(),
                    getSubSystemHealth(),
                    getThreatLevel(),
                    getRecentActivity(),
                    getTopAgents(),
                ]);
                setStats(statsData);
                setResources(resourcesData);
                setCoreSystems(coreSystemsData);
                setSystemStatus(systemStatusData);
                setSubSystemHealth(subSystemHealthData);
                setThreatLevel(threatLevelData);
                setRecentActivity(activityData);
                setTopAgents(agentsData);
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);
    
    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ ESTABLISHING DATALINK... ]</h2>
                </div>
            </div>
        );
    }
    
    const statIcons: { [key: string]: React.ReactNode } = {
        'Active Users': <UsersIcon className="h-8 w-8" />,
        'Stories Generated': <StoryIcon className="h-8 w-8" />,
        'System Uptime': <SettingsIcon className="h-8 w-8" />,
        'Revenue (cycle)': <AnalyticsIcon className="h-8 w-8" />,
        'API Calls': <NetworkIcon className="h-8 w-8" />,
        'Threats Neutralized': <ShieldCheckIcon className="h-8 w-8" />,
        'Data Throughput': <ArrowPathIcon className="h-8 w-8" />,
        'Active Connections': <SignalIcon className="h-8 w-8" />,
    };

    const renderAnimatedValue = (val: string): React.ReactNode => {
        if (typeof val !== 'string') return val;
      
        const numberMatch = val.match(/([\d,.]+)/);
        if (!numberMatch) return val;
      
        const numberStr = numberMatch[0];
        const numberVal = parseFloat(numberStr.replace(/,/g, ''));
        if (isNaN(numberVal)) return val;
      
        const valueIndex = val.indexOf(numberStr);
        const prefix = val.substring(0, valueIndex);
        const suffix = val.substring(valueIndex + numberStr.length);
        
        const precision = (numberStr.split('.')[1] || '').length;
  
        return (
          <>
            {prefix}
            <FallingNumber value={numberVal} precision={precision} />
            {suffix}
          </>
        );
      };

    const DonutLegend = () => (
        <div className="mt-6 w-full space-y-2 px-4">
            {systemStatus.map(item => (
                <div key={item.label} className="flex items-center justify-between text-xs">
                    <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }}></div>
                        <span className="text-gray-300 uppercase tracking-wider">{item.label}</span>
                    </div>
                    <span className="font-mono text-gray-400"><FallingNumber value={item.value} />% Load</span>
                </div>
            ))}
        </div>
    );

    return (
        <div className="p-8">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <PageHeader title="System Dashboard" subtitle="Real-time operational overview of the CyberCorp network" />
                <button
                    onClick={() => setIsControlledView(!isControlledView)}
                    className="px-4 py-2 bg-gray-800/50 border border-pink-500/50 text-pink-400 font-bold rounded-lg hover:bg-pink-500/20 transition-all text-sm tracking-wider flex items-center group self-start"
                    aria-label="Toggle controlled view"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    <span>{isControlledView ? 'Show Default View' : 'Show Controlled View'}</span>
                </button>
            </div>
            
            {isControlledView ? (
                <ControlledView />
            ) : (
                 <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map(stat => <StatCard key={stat.title} title={stat.title} value={renderAnimatedValue(stat.value)} change={stat.change} isPositive={stat.isPositive} icon={statIcons[stat.title]} />)}
                    </div>

                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                            {threatLevel && <ThreatLevelIndicator level={threatLevel.level} details={threatLevel.details} />}
                        </div>
                        <div className="lg:col-span-2">
                            <ActivityTimeline events={recentActivity} />
                        </div>
                    </div>

                     <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card title="Top Agents">
                            <div className="space-y-4 pt-2">
                                {topAgents.map(agent => (
                                     <div key={agent.id} className="flex items-center space-x-4">
                                        <img src={agent.avatarUrl} alt={agent.username} className="w-12 h-12 rounded-full border-2 border-cyan-500/50" />
                                        <div className="flex-grow">
                                            <p className="font-bold text-white font-mono">{agent.username}</p>
                                            <p className="text-sm text-cyan-400"><FallingNumber value={agent.metric} /> <span className="text-gray-400">{agent.metricLabel}</span></p>
                                        </div>
                                        <TrophyIcon className="h-6 w-6 text-yellow-500" />
                                    </div>
                                ))}
                            </div>
                        </Card>
                         <Card title="Resource Utilization">
                            <div className="space-y-6 pt-2">
                                {resources.map(resource => <LinearGauge key={resource.label} {...resource} />)}
                            </div>
                        </Card>
                         <Card title="Core Systems">
                            <div className="grid grid-cols-2 gap-4 place-items-center h-full py-6">
                                {coreSystems.map(system => <Gauge key={system.label} {...system} size={120} />)}
                            </div>
                        </Card>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card title="Sub-System Health">
                            <div className="space-y-4 pt-2">
                                {subSystemHealth.map(sys => (
                                    <div key={sys.label} className="flex justify-between items-center text-sm">
                                        <span className="text-gray-300 tracking-wider">{sys.label}</span>
                                        <span className="font-mono text-cyan-400">
                                        <FallingNumber value={sys.value} />%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                        <Card title="System Status">
                            <div className="flex flex-col items-center justify-center h-full">
                                <SystemStatusDonut data={systemStatus} />
                                <DonutLegend />
                            </div>
                        </Card>
                    </div>

                    <div className="mt-8">
                        <Card title="Live System Log" contentClassName="h-[22.5rem]">
                            <LiveLogFeed />
                        </Card>
                    </div>
                </>
            )}
        </div>
    );
};

export default DashboardPage;
