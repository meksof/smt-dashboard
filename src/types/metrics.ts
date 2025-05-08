export interface MetricsResponse {
    count: number;
}

export interface DurationResponse {
    avgDuration: number;
}

export interface ReferrerItem {
    referrer: string;
    count: number;
}

export interface SourceItem {
    utm_source: string;
    count: number;
}

export interface EventItem {
    type: string;
    value: string;
    count: number;
}

export type TimeRange = 'today' | 'week' | 'month' | 'year' | 'custom';