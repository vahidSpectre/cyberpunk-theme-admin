import React, { useState, useEffect, useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import { getNetworkStatus } from '../api';
import type { NetworkStatus, NetworkNode, NodeStatus } from '../_types/pages/NetworkPage.types';
import Card from '../components/Card';
import { SignalIcon, WarningIcon } from '../components/Icons';
import FallingNumber from '../components/FallingNumber';

const nodeStatusConfig: Record<NodeStatus, { color: string; ringClass: string, filter: string; }> = {
    NOMINAL: { color: 'rgb(6, 182, 212)', ringClass: 'stroke-cyan-400', filter: 'url(#glow-cyan)' },
    WARNING: { color: 'rgb(245, 158, 11)', ringClass: 'stroke-yellow-400', filter: 'url(#glow-yellow)' },
    ERROR: { color: 'rgb(236, 72, 153)', ringClass: 'stroke-pink-400', filter: 'url(#glow-pink)' },
};

const NetworkPage: React.FC = () => {
    const [networkStatus, setNetworkStatus] = useState<NetworkStatus | null>(null);
    const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = () => {
            getNetworkStatus()
                .then(data => {
                    setNetworkStatus(data);
                    if (selectedNode) {
                        setSelectedNode(data.nodes.find(n => n.id === selectedNode.id) || null);
                    }
                    if (loading) setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch network status:", err);
                    if (loading) setLoading(false);
                });
        };
        fetchData();
        const intervalId = setInterval(fetchData, 2000);
        return () => clearInterval(intervalId);
    }, [loading, selectedNode]);

    const findNodeById = (id: string): NetworkNode | undefined => networkStatus?.nodes.find(n => n.id === id);
    
    const overviewStats = useMemo(() => {
        if (!networkStatus) return { totalTraffic: 0, warnings: 0, errors: 0 };
        const totalTraffic = networkStatus.nodes.reduce((sum, node) => sum + node.stats.traffic, 0);
        const warnings = networkStatus.nodes.filter(n => n.status === 'WARNING').length;
        const errors = networkStatus.nodes.filter(n => n.status === 'ERROR').length;
        return { totalTraffic, warnings, errors };
    }, [networkStatus]);

    if (loading) {
         return (
            <div className="p-8 flex flex-col h-full min-h-[calc(100vh-4rem)]">
                <PageHeader title="Network Monitor" subtitle="Status of all interconnected data hubs" />
                <div className="flex-grow flex items-center justify-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ AWAITING CONNECTION TO NEURAL HUB... ]</h2>
                </div>
            </div>
        );
    }

    if (!networkStatus) {
        return (
             <div className="p-8 flex flex-col h-full min-h-[calc(100vh-4rem)]">
                <PageHeader title="Network Monitor" subtitle="Status of all interconnected data hubs" />
                <div className="flex-grow flex items-center justify-center">
                    <h2 className="text-xl font-bold text-red-500">[ CONNECTION SEVERED. UNABLE TO VISUALIZE TOPOLOGY. ]</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <PageHeader title="Network Monitor" subtitle="Real-time network topology and data flow" />
            <div className="flex flex-col lg:flex-row gap-8 mt-4">
                <div className="flex-grow">
                    <div className="relative w-full aspect-square bg-black/30 border border-cyan-500/20 p-2 rounded-lg">
                        <svg viewBox="0 0 100 100" className="w-full h-full font-mono">
                            <defs>
                                <filter id="glow-cyan"><feGaussianBlur stdDeviation="0.5" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                <filter id="glow-pink"><feGaussianBlur stdDeviation="0.5" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                <filter id="glow-yellow"><feGaussianBlur stdDeviation="0.5" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                            </defs>
                            
                            <g className="edges">
                                {networkStatus.edges.map(({ source, target }) => {
                                    const sourceNode = findNodeById(source);
                                    const targetNode = findNodeById(target);
                                    if (!sourceNode || !targetNode) return null;
                                    return <path key={`edge-${source}-${target}`} d={`M${sourceNode.position.x},${sourceNode.position.y} L${targetNode.position.x},${targetNode.position.y}`} stroke="rgba(6, 182, 212, 0.2)" strokeWidth="0.5" />;
                                })}
                            </g>

                            <g className="edge-flows">
                                {networkStatus.edges.map(({ source, target }) => {
                                    const sourceNode = findNodeById(source);
                                    const targetNode = findNodeById(target);
                                    if (!sourceNode || !targetNode) return null;
                                    const flowColor = sourceNode.status === 'ERROR' || targetNode.status === 'ERROR' ? nodeStatusConfig.ERROR.color : nodeStatusConfig.NOMINAL.color;
                                    return <path key={`flow-${source}-${target}`} d={`M${sourceNode.position.x},${sourceNode.position.y} L${targetNode.position.x},${targetNode.position.y}`} fill="none" stroke={flowColor} strokeWidth="0.5" className="edge-flow" style={{ animationDuration: `${2 + Math.random() * 2}s`}} />;
                                })}
                            </g>

                            <g className="nodes">
                                {networkStatus.nodes.map(node => {
                                    const config = nodeStatusConfig[node.status];
                                    const isSelected = selectedNode?.id === node.id;
                                    return (
                                        <g key={node.id} transform={`translate(${node.position.x}, ${node.position.y})`} onClick={() => setSelectedNode(node)} className="cursor-pointer group">
                                            <circle r={isSelected ? 5 : 3.5} fill="rgb(10,10,10)" stroke={config.color} strokeWidth={isSelected ? 0.75 : 0.5} style={{ filter: config.filter }} className="transition-all duration-300" />
                                            {node.status !== 'NOMINAL' && <circle r="4" fill="none" className={`node-pulse-ring ${config.ringClass}`} style={{ animationDelay: `${Math.random() * 2}s` }} />}
                                            <circle r={node.id === 'mainframe' ? 3 : 1.5} fill={config.color} className="node-pulse" style={{ animationDelay: `${Math.random() * 2}s`}} />
                                            <text y={-6} textAnchor="middle" fontSize="3" fill="#fff" className={`transition-all duration-300 pointer-events-none ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>{node.label}</text>
                                        </g>
                                    );
                                })}
                            </g>
                        </svg>
                    </div>
                </div>
                <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 animate-[fadeIn_0.5s_ease-in-out]">
                    {selectedNode ? (
                        <Card title="Node Details">
                             <div className="space-y-4 font-mono">
                                <h3 className="text-xl font-bold text-cyan-300 font-orbitron border-b border-cyan-500/20 pb-2 mb-4">{selectedNode.label}</h3>
                                <div className="flex justify-between items-center"><span className="text-gray-400">Status:</span><span className={`font-bold text-lg ${nodeStatusConfig[selectedNode.status].ringClass.replace('stroke-','text-')}`}>{selectedNode.status}</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400">Load:</span><span className="text-white"><FallingNumber value={selectedNode.stats.load} precision={1} />%</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400">Latency:</span><span className="text-white"><FallingNumber value={selectedNode.stats.latency} precision={1} /> ms</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400">Traffic:</span><span className="text-white"><FallingNumber value={selectedNode.stats.traffic} /> Mbps</span></div>
                                <button onClick={() => setSelectedNode(null)} className="w-full mt-4 px-4 py-2 bg-pink-600/80 text-white font-bold rounded-lg hover:bg-pink-500 transition-all">Deselect Node</button>
                            </div>
                        </Card>
                    ) : (
                        <Card title="Network Overview">
                            <div className="space-y-4 font-mono">
                                <div className="flex justify-between items-center"><span className="text-gray-400 flex items-center"><SignalIcon className="h-4 w-4 mr-2"/>Total Nodes:</span><span className="text-white">{networkStatus.nodes.length}</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400 flex items-center"><WarningIcon className="h-4 w-4 mr-2"/>Warnings:</span><span className="text-yellow-400 font-bold"><FallingNumber value={overviewStats.warnings} /></span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400 flex items-center"><WarningIcon className="h-4 w-4 mr-2 text-pink-500"/>Errors:</span><span className="text-pink-400 font-bold"><FallingNumber value={overviewStats.errors} /></span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-400 flex items-center"><SignalIcon className="h-4 w-4 mr-2"/>Total Traffic:</span><span className="text-white"><FallingNumber value={overviewStats.totalTraffic / 1000} precision={1} /> Gbps</span></div>
                                <p className="text-xs text-gray-500 pt-4 border-t border-cyan-500/10">Select a node on the graph to view its specific real-time metrics.</p>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NetworkPage;