import React, { useState, useEffect } from 'react';
import { getServerStatus } from '../api';
import type { ServerStatusData } from '../_types/pages/ServerStatusPage.types';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Gauge from '../components/Gauge';
import FallingNumber from '../components/FallingNumber';
import StatCard from '../components/StatCard';
import { ServerIcon, ArrowPathIcon } from '../components/Icons';
import LiveLogFeed from '../components/LiveLogFeed';

const formatUptime = (seconds: number): string => {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor(seconds % (3600 * 24) / 3600);
    const m = Math.floor(seconds % 3600 / 60);
    const s = Math.floor(seconds % 60);

    const dDisplay = d > 0 ? `${d}d ` : "";
    const hDisplay = String(h).padStart(2, '0');
    const mDisplay = String(m).padStart(2, '0');
    const sDisplay = String(s).padStart(2, '0');
    return `${dDisplay}${hDisplay}:${mDisplay}:${sDisplay}`;
};


const ServerStatusPage: React.FC = () => {
    const [status, setStatus] = useState<ServerStatusData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = () => {
            getServerStatus()
                .then(data => {
                    setStatus(data);
                    if (loading) setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch server status:", err);
                    if (loading) setLoading(false);
                });
        };

        fetchData(); // Initial fetch
        const interval = setInterval(fetchData, 2000); // Refresh every 2 seconds

        return () => clearInterval(interval);
    }, [loading]);
    
    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ LINKING TO SERVER MAINFRAME... ]</h2>
                </div>
            </div>
        );
    }
    
    if (!status) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-red-500">[ CONNECTION SEVERED. UNABLE TO RETRIEVE SERVER DATA. ]</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <PageHeader title="Server Status" subtitle={`Real-time metrics for ${status.serverInfo.name}`} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Uptime" value={formatUptime(status.serverInfo.uptime)} isPositive icon={<ServerIcon className="h-8 w-8" />} />
                <StatCard title="Processes" value={<FallingNumber value={status.processCount} precision={0} />} isPositive icon={<ArrowPathIcon className="h-8 w-8" />} />
                <StatCard title="Network In" value={<><FallingNumber value={status.networkIn / 1000} precision={1} /> Mbps</>} isPositive icon={<ArrowPathIcon className="h-8 w-8" />} />
                <StatCard title="Network Out" value={<><FallingNumber value={status.networkOut / 1000} precision={1} /> Mbps</>} isPositive icon={<ArrowPathIcon className="h-8 w-8" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-8">
                    <Card title="Server Information">
                        <ul className="space-y-3 font-mono text-sm">
                            <li className="flex justify-between"><span className="text-gray-400">Hostname:</span> <span className="text-white">{status.serverInfo.name}</span></li>
                            <li className="flex justify-between"><span className="text-gray-400">IP Address:</span> <span className="text-white">{status.serverInfo.ip}</span></li>
                            <li className="flex justify-between"><span className="text-gray-400">Location:</span> <span className="text-white">{status.serverInfo.location}</span></li>
                            <li className="flex justify-between"><span className="text-gray-400">Platform:</span> <span className="text-white">{status.serverInfo.platform}</span></li>
                             <li className="flex justify-between"><span className="text-gray-400">Kernel:</span> <span className="text-white">{status.serverInfo.kernel}</span></li>
                        </ul>
                    </Card>
                    <Card title="Hardware">
                         <ul className="space-y-3 font-mono text-sm">
                            {status.hardwareInfo.map(hw => (
                                <li key={hw.component} className="flex justify-between items-start">
                                    <span className="text-gray-400 shrink-0 mr-4">{hw.component}:</span> 
                                    <span className="text-white text-right">{hw.detail}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card title="Resource Usage">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 place-items-center py-6">
                            <Gauge value={status.cpuUsage} label="CPU" color="#ec4899" size={160} />
                            <Gauge value={status.memUsage} label="Memory" color="#06b6d4" size={160} />
                            <Gauge value={status.diskUsage} label="Disk" color="#8b5cf6" size={160} />
                        </div>
                    </Card>
                    <div className="mt-8">
                        <Card title="Running Processes" contentClassName="h-[24rem] overflow-y-auto">
                           <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[500px] font-mono text-sm">
                                    <thead className="bg-black/30 sticky top-0">
                                        <tr>
                                            <th className="p-3 text-cyan-400 tracking-wider">PID</th>
                                            <th className="p-3 text-cyan-400 tracking-wider">User</th>
                                            <th className="p-3 text-cyan-400 tracking-wider text-right">CPU%</th>
                                            <th className="p-3 text-cyan-400 tracking-wider text-right">MEM%</th>
                                            <th className="p-3 text-cyan-400 tracking-wider">Command</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {status.processes.map(proc => (
                                            <tr key={proc.pid} className="border-t border-cyan-500/10 hover:bg-pink-500/10">
                                                <td className="p-2 text-white">{proc.pid}</td>
                                                <td className="p-2 text-gray-400">{proc.user}</td>
                                                <td className="p-2 text-white text-right"><FallingNumber value={proc.cpu} precision={1} /></td>
                                                <td className="p-2 text-white text-right"><FallingNumber value={proc.mem} precision={1} /></td>
                                                <td className="p-2 text-gray-400 truncate max-w-[200px]">{proc.command}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
            <div className="mt-8">
                <Card title="Live Server Log" contentClassName="h-[22.5rem]">
                    <LiveLogFeed />
                </Card>
            </div>
        </div>
    );
};

export default ServerStatusPage;