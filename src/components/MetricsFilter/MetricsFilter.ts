import { BaseCustomElement } from '../base/BaseCustomElement';
import { MetricsFilterTemplate } from './MetricsFilterTemplate';
import { MetricsDataService } from '../../services/MetricsDataService';
import type { TimeIntervalAsStrings } from '../../types/time';
import { MetricsFilterSheet } from './MetricsFilter.css';

export class MetricsFilter extends BaseCustomElement {

    constructor(
        private readonly metricsDataService: MetricsDataService = new MetricsDataService(),
        private readonly template: MetricsFilterTemplate = new MetricsFilterTemplate()
    ) {
        super();
    }

    protected override render(): void {
        if (!this.shadowRoot) return;

        // Set the template
        this.shadowRoot.innerHTML = this.getTemplate();
        this.shadowRoot.adoptedStyleSheets = [MetricsFilterSheet];

        // Set up event listeners
        this.setupEventListeners();
    }

    protected getTemplate(): string {
        return this.template.getTemplate();
    }

    private setupEventListeners(): void {
        // Listen for filter-changed events
        this.addEventListener('filter-changed', (event: Event) => {
            if (event instanceof CustomEvent) {
                this.handleFilterChanged(event);
            }
        });
    }

    private async handleFilterChanged(event: CustomEvent): Promise<void> {
        const timeRange = event.detail as TimeIntervalAsStrings;

        try {
            const data = await this.metricsDataService.loadMetricsData(timeRange);
            this.metricsDataService.dispatchMetricsEvents(data, this);
        } catch (error) {
            this.metricsDataService.dispatchErrorEvent(error, this);
        }
    }
}

// Register the custom element
customElements.define('metrics-filter', MetricsFilter); 