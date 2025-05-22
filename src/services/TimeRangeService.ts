import { DateService } from './date.service';
import type { TimeRange } from '../types/time';

/**
 * Service for handling time range operations
 */
export class TimeRangeService {
    constructor(private readonly dateService: DateService) {}

    /**
     * Get the date range for a given time range
     */
    getDateRange(timeRange: TimeRange) {
        return this.dateService.getDateRange(timeRange);
    }

    /**
     * Get the default time range
     */
    getDefaultTimeRange(): TimeRange {
        return DateService.DefaultTimeRange;
    }

    /**
     * Check if a time range is the default
     */
    isDefaultTimeRange(timeRange: TimeRange): boolean {
        return timeRange === this.getDefaultTimeRange();
    }
} 