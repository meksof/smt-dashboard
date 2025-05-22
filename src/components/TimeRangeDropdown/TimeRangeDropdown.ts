import { BaseCustomElement } from '../base';
import { TimeRangeService } from '../../services/TimeRangeService';
import { TimeRangeDropdownTemplate } from './TimeRangeDropdownTemplate';
import type { TimeRange } from '../../types/time';
import { DateService } from '../../services/date.service';

/**
 * Custom element for selecting time ranges
 */
export class TimeRangeDropdown extends BaseCustomElement {
    private timeRangeDropdown: HTMLSelectElement | null = null;

    constructor(
        private readonly timeRangeService: TimeRangeService = new TimeRangeService(new DateService()),
        private readonly template: TimeRangeDropdownTemplate = new TimeRangeDropdownTemplate(timeRangeService)
    ) {
        super();
    }

    protected render(): void {
        if (!this.shadowRoot) return;

        // Set the template
        this.shadowRoot.innerHTML = this.getTemplate();
        
        // Set up the select element
        this.setupSelectElement();
    }

    protected getTemplate(): string {
        return this.template.getTemplate();
    }

    private setupSelectElement(): void {
        this.timeRangeDropdown = this.shadowRoot?.querySelector('#timeRange') || null;
        if (this.timeRangeDropdown) {
            this.timeRangeDropdown.addEventListener('change', this.handleChange.bind(this));
        }
    }

    private handleChange(_event: Event): void {
        if (!this.timeRangeDropdown) return;

        const detail = this.timeRangeService.getDateRange(this.timeRangeDropdown.value as TimeRange);
        const customEvent = new CustomEvent('filter-changed', { 
            detail,
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(customEvent);
        console.log('TimeRangeDropdown: Event dispatched with details:', detail);
    }
}

// Register the custom element
customElements.define('time-range-dropdown', TimeRangeDropdown); 