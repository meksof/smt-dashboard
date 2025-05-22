import type { TimeRange } from '../types/time';

export interface FilterState {
    timeRange: TimeRange;
}

/**
 * Service for handling metrics filtering
 */
export class MetricsFilterService {
    private state: FilterState = {
        timeRange: 'last_28_days'
    };

    /**
     * Get the current filter state
     */
    getState(): FilterState {
        return { ...this.state };
    }

    /**
     * Update the time range
     */
    updateTimeRange(timeRange: TimeRange): void {
        this.state.timeRange = timeRange;
        this.notifyStateChange();
    }


    /**
     * Notify listeners of state changes
     */
    private notifyStateChange(): void {
        const event = new CustomEvent('filterStateChanged', {
            detail: this.getState(),
            bubbles: true,
            composed: true
        });
        window.dispatchEvent(event);
    }
} 