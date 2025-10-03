import type { ViewsResponse, DurationResponse, ReferrerItem, SourceItem, EventItem } from '../types/metrics';
import type { TimeIntervalAsStrings } from '../types/time';

const BASE_URL = 'http://localhost:3000';  // Backend server URL

export class MetricsService {
    async getTotalViews(t: TimeIntervalAsStrings): Promise<ViewsResponse> {
        const response = await fetch(`${BASE_URL}/metrics/views?startDate=${t.startDate}&endDate=${t.endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getAverageDuration(t: TimeIntervalAsStrings): Promise<DurationResponse> {
        const response = await fetch(`${BASE_URL}/metrics/sessions/average?startDate=${t.startDate}&endDate=${t.endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getReferrers(t: TimeIntervalAsStrings): Promise<ReferrerItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/referrers?startDate=${t.startDate}&endDate=${t.endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getSources(t: TimeIntervalAsStrings): Promise<SourceItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/sources?startDate=${t.startDate}&endDate=${t.endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getEvents(t: TimeIntervalAsStrings): Promise<EventItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/events?startDate=${t.startDate}&endDate=${t.endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }
}