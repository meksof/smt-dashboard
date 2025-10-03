import './_styles.css';
import './components/Dashboard/Dashboard';
import './components/MetricsFilter/MetricsFilter';
import './components/MetricsCard/MetricsCard';
import './components/MetricsTable/MetricsTable';
import { DateService } from './services/date.service';
import type { ReferrerItem, SourceItem, EventItem } from './types/metrics';
import type { TimeInterval } from './types/time';
import { MetricsDataService } from './services/MetricsDataService';
import type { MetricsTable } from './components/MetricsTable/MetricsTable';
import type { MetricsCard } from './components/MetricsCard/MetricsCard';

class Main {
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
        this.updateTables(referrers, sources, events);
        this.updateCards(views.totalViews, duration.averageDuration);
    }
    private updateCards(views: number, avgDuration: number) {
        const appRoot = document.querySelector('app-root') as HTMLElement | null;
        const viewsCard = appRoot?.shadowRoot?.querySelector('metrics-card[data-metric="views"]') as MetricsCard;
        const durationCard = appRoot?.shadowRoot?.querySelector('metrics-card[data-metric="duration"]') as MetricsCard;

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
        this.updateTable('sources-table', sources, ['utmSource', 'count']);
        this.updateTable('events-table', events, ['type', 'value', 'count']);
    }

    private updateTable(id: string, data: any[], columns: string[]) {
        const appRoot = document.querySelector('app-root') as HTMLElement | null;
        const table = appRoot?.shadowRoot?.querySelector(`metrics-table#${id}`) as MetricsTable;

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
    new Main();
});