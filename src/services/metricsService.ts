import type { MetricsResponse, DurationResponse, ReferrerItem, SourceItem, EventItem } from '../types/metrics';

const BASE_URL = 'http://localhost:3000';  // Backend server URL

export class MetricsService {
    async getTotalViews(startDate: string, endDate: string): Promise<MetricsResponse> {
        const response = await fetch(`${BASE_URL}/metrics/views?startDate=${startDate}&endDate=${endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getAverageDuration(startDate: string, endDate: string): Promise<DurationResponse> {
        const response = await fetch(`${BASE_URL}/metrics/sessions?startDate=${startDate}&endDate=${endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getReferrers(startDate: string, endDate: string): Promise<ReferrerItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/referrers?startDate=${startDate}&endDate=${endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getSources(startDate: string, endDate: string): Promise<SourceItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/sources?startDate=${startDate}&endDate=${endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }

    async getEvents(startDate: string, endDate: string): Promise<EventItem[]> {
        const response = await fetch(`${BASE_URL}/metrics/events?startDate=${startDate}&endDate=${endDate}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    }
}