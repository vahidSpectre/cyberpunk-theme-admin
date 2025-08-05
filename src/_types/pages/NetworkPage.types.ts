export type NodeStatus = 'NOMINAL' | 'WARNING' | 'ERROR';

export interface NetworkNode {
    id: string;
    label: string;
    status: NodeStatus;
    position: { x: number; y: number };
    stats: {
        load: number; // percentage
        latency: number; // ms
        traffic: number; // mbps
    };
}

export interface NetworkEdge {
    source: string;
    target:string;
}

export interface NetworkStatus {
    nodes: NetworkNode[];
    edges: NetworkEdge[];
}
