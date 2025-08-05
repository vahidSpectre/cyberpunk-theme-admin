export interface DonutSegmentData {
    label: string;
    value: number;
    color: string;
}

export interface SystemStatusDonutProps {
    data: DonutSegmentData[];
    size?: number;
}
