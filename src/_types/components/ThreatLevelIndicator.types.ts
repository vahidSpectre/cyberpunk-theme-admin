import type { ThreatLevel } from '../pages/DashboardPage.types';

export interface ThreatLevelIndicatorProps {
    level: ThreatLevel;
    details: string;
}
