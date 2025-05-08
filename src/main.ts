import './components/MetricsFilter';
import './components/MetricsCard';
import './components/MetricsTable';
import { MetricsService } from './services/metricsService';
import type { ReferrerItem, SourceItem, EventItem } from './types/metrics';

class Dashboard {
    private metricsService: MetricsService;

    constructor() {
        this.metricsService = new MetricsService();
        this.setupEventListeners();
        this.loadInitialData();
    }

    private setupEventListeners() {
        const filter = document.querySelector('metrics-filter');
        filter?.addEventListener('filter-changed', async (event: Event) => {
            const customEvent = event as CustomEvent;
            const { startDate, endDate } = customEvent.detail;
            await this.loadMetrics(startDate, endDate);
        });
    }

    private async loadInitialData() {
        const now = new Date();
        const startDate = new Date(now.setMonth(now.getMonth() - 1)).toISOString().split('T')[0];
        const endDate = new Date().toISOString().split('T')[0];
        await this.loadMetrics(startDate, endDate);
    }

    private async loadMetrics(startDate: string, endDate: string) {
        try {
            const [views, duration, referrers, sources, events] = await Promise.all([
                this.metricsService.getTotalViews(startDate, endDate),
                this.metricsService.getAverageDuration(startDate, endDate),
                this.metricsService.getReferrers(startDate, endDate),
                this.metricsService.getSources(startDate, endDate),
                this.metricsService.getEvents(startDate, endDate)
            ]);

            this.updateCards(views.count, Math.round(duration.avgDuration));
            this.updateTables(referrers, sources, events);
        } catch (error) {
            console.error('Error loading metrics:', error);
        }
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
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});