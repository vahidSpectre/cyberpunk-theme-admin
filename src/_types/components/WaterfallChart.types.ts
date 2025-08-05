import type { WaterfallChartItem } from '../pages/AnalyticsPage.types';

export interface WaterfallChartProps {
    data: WaterfallChartItem[];
}

export interface ProcessedWaterfallItem extends WaterfallChartItem {
    start: number;
    end: number;
}