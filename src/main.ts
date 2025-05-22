import './components/MetricsFilter/MetricsFilter';
import './components/MetricsCard';
import './components/MetricsTable';
import { DateService } from './services/date.service';
import type { ReferrerItem, SourceItem, EventItem } from './types/metrics';
import type { TimeInterval } from './types/time';
import { MetricsDataService } from './services/MetricsDataService';

class Dashboard {
    private metricsDataService: MetricsDataService;
    private dateService: DateService;

    constructor() {
        this.metricsDataService = new MetricsDataService();
        this.dateService = new DateService();
        this.setupEventListeners();
        this.loadMetrics(this.dateService.timeInterval);
    }

    private setupEventListeners(): void {
        // Listen for metrics-loaded events
        window.addEventListener('metrics-loaded', (event: Event) => {
            if (event instanceof CustomEvent) {
                this.handleMetricsLoaded(event);
            }
        });

        // Listen for metrics-error events
        window.addEventListener('metrics-error', (event: Event) => {
            if (event instanceof CustomEvent) {
                this.handleMetricsError(event);
            }
        });
    }

    private async loadMetrics(timeInterval: TimeInterval): Promise<void> {
        try {
            const timeIntervalAsStrings = DateService.TimeIntervalToString(timeInterval);
            const data = await this.metricsDataService.loadMetricsData(timeIntervalAsStrings);
            this.metricsDataService.dispatchMetricsEvents(data, window);
        } catch (error) {
            this.metricsDataService.dispatchErrorEvent(error, window);
        }
    }
    private handleMetricsLoaded(event: CustomEvent): void {
        const { views, duration, referrers, sources, events } = event.detail;
        // Update UI with the loaded metrics data
        console.log('Dashboard: Metrics loaded', { views, duration, referrers, sources, events });
        this.updateTables(referrers, sources, events);
        this.updateCards(views.count, duration.avgDuration);
    }
    private updateCards(views: number, avgDuration: number) {
        const viewsCard = document.querySelector('metrics-card[data-metric="views"]');
        const durationCard = document.querySelector('metrics-card[data-metric="duration"]');

        if (viewsCard) {
            viewsCard.setAttribute('value', views.toString());
        }
        if (durationCard) {
            durationCard.setAttribute('value', avgDuration.toString());
        }
    }

    private updateTables(
        referrers: ReferrerItem[],
        sources: SourceItem[],
        events: EventItem[]
    ) {
        this.updateTable('referrers-table', referrers, ['referrer', 'count']);
        this.updateTable('sources-table', sources, ['utm_source', 'count']);
        this.updateTable('events-table', events, ['type', 'value', 'count']);
    }

    private updateTable(id: string, data: any[], columns: string[]) {
        const table = document.querySelector(`metrics-table#${id}`) as any;
        if (table) {
            table.columns = columns;
            table.data = data;
        }
    }

    private handleMetricsError(_event: CustomEvent) {
        throw new Error('Method not implemented')
    }
}

// Bootstrap the application
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});