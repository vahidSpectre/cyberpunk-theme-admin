export interface StatCardData {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
}

export interface SubSystemHealthData {
    label: string;
    value: number;
}

export type ThreatLevel = 'NOMINAL' | 'ELEVATED' | 'HIGH' | 'CRITICAL';

export interface ThreatLevelData {
    level: ThreatLevel;
    details: string;
}

export interface ActivityEvent {
    id: string;
    type: 'deployment' | 'security' | 'milestone' | 'system';
    message: string;
    timestamp: string; // ISO 8601 string
}

export interface TopAgent {
    id: string;
    username: string;
    avatarUrl: string;
    metric: number;
    metricLabel: string;
}
