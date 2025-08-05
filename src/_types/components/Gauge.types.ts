export interface GaugeData {
    value: number;
    label: string;
    color: string;
}

export interface GaugeProps {
    value: number; // 0-100
    label: string;
    color: string;
    size?: number;
}
