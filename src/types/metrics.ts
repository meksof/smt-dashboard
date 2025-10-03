export interface MetricsData {
    views: ViewsResponse;
    duration: DurationResponse;
    referrers: ReferrerItem[];
    sources: SourceItem[];
    events: EventItem[];
}

export interface ViewsResponse {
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