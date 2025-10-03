import { BaseCustomElement } from '../base/BaseCustomElement';
import { TimeRangeService } from '../../services/TimeRangeService';
import { dateService } from '../../services/date.service';
import { TimeRangeDropdownTemplate } from './TimeRangeDropdownTemplate';
import type { TimeIntervalAsStrings, TimeRange } from '../../types/time';
import { TimeRangeDn } from './TimeRangeDropdown.css';

export class TimeRangeDropdown extends BaseCustomElement {
    private timeRangeDropdown: HTMLSelectElement | null = null;

    private readonly timeRangeService: TimeRangeService;
    private readonly template: TimeRangeDropdownTemplate;
    private readonly dateService = dateService;

    constructor() {
        super();
        this.timeRangeService = new TimeRangeService(this.dateService);
        this.template = new TimeRangeDropdownTemplate(this.timeRangeService);
    }

    protected override render(): void {
        if (!this.shadowRoot) return;

        // Set the template
        this.shadowRoot.innerHTML = this.getTemplate();
        this.shadowRoot.adoptedStyleSheets = [TimeRangeDn];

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

        const timeIntervalAsStrings: TimeIntervalAsStrings = this.timeRangeService.getDateRange(this.timeRangeDropdown.value as TimeRange);
        this.dateService.timeInterval = {
            startDate: new Date(timeIntervalAsStrings.startDate),
            endDate: new Date(timeIntervalAsStrings.endDate)
        }
        const customEvent = new CustomEvent('filter-changed', {
            detail: timeIntervalAsStrings,
            bubbles: true,
            composed: true
        });
        this.dispatchEvent(customEvent);
    }
}

customElements.define('time-range-dropdown', TimeRangeDropdown); 