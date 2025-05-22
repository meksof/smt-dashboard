export interface TimeInterval {
    startDate: Date;
    endDate: Date;
}

export interface TimeIntervalAsStrings {
    startDate: string;
    endDate: string;
}

export type TimeRange = 'last_24_hours' | 'last_week' | 'last_28_days' | 'last_year';

export const TimeRangeMap: Map<TimeRange, string> = new Map([
    ['last_24_hours', 'Last 24 hours'],
    ['last_week', 'Last week'],
    ['last_28_days', 'Last 28 days'],
    ['last_year', 'Last year']
])