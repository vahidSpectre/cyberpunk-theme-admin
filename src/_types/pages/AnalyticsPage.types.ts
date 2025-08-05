export interface BarChartItem {
    label: string;
    value: number;
}

export interface GenreDataItem {
    name: string;
    value: number;
    color: string;
}

export interface WaterfallChartItem {
    label: string;
    value: number; // can be positive or negative
    type: 'total' | 'increase' | 'decrease';
}

export interface AnalyticsData {
    storyGrowth: BarChartItem[];
    topGenres: GenreDataItem[];
    netRevenue: WaterfallChartItem[];
}