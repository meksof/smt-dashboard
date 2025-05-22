import { MetricsService } from './metricsService';
import type { TimeIntervalAsStrings } from '../types/time';

export interface MetricsData {
    views: any;
    duration: any;
    referrers: any[];
    sources: any[];
    events: any[];
}

/**
 * Service for loading and managing metrics data
 */
export class MetricsDataService {
    constructor(private readonly metricsService: MetricsService = new MetricsService()) {}

    /**
     * Load all metrics data for a given time range
     */
    async loadMetricsData(timeRange: TimeIntervalAsStrings): Promise<MetricsData> {
        console.log('Loading metrics data for:', timeRange);
        
        try {
            const [views, duration, referrers, sources, events] = await Promise.all([
                this.metricsService.getTotalViews(timeRange),
                this.metricsService.getAverageDuration(timeRange),
                this.metricsService.getReferrers(timeRange),
                this.metricsService.getSources(timeRange),
                this.metricsService.getEvents(timeRange)
            ]);

            return {
                views,
                duration,
                referrers,
                sources,
                events
            };
        } catch (error) {
            console.error('Error loading metrics data:', error);
            throw error;
        }
    }

    /**
     * Dispatch metrics data events
     */
    dispatchMetricsEvents(data: MetricsData, target: EventTarget): void {
        // Dispatch success event
        const successEvent = new CustomEvent('metrics-loaded', {
            detail: data,
            bubbles: true,
            composed: true
        });
        target.dispatchEvent(successEvent);
        console.log('Metrics data loaded successfully');
    }

    /**
     * Dispatch error event
     */
    dispatchErrorEvent(error: unknown, target: EventTarget): void {
        const errorEvent = new CustomEvent('metrics-error', {
            detail: { error },
            bubbles: true,
            composed: true
        });
        target.dispatchEvent(errorEvent);
        console.error('Error loading metrics data:', error);
    }
} 