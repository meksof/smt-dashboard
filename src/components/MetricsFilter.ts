import type { TimeRange } from '../types/metrics';

export class MetricsFilter extends HTMLElement {
    private timeRangeSelect: HTMLSelectElement;
    private customDateGroup: HTMLDivElement;
    private startDateInput: HTMLInputElement;
    private endDateInput: HTMLInputElement;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render()

        this.timeRangeSelect = this.querySelector('#timeRange') as HTMLSelectElement;
        this.customDateGroup = this.querySelector('#customDateGroup') as HTMLDivElement;
        this.startDateInput = this.querySelector('#startDate') as HTMLInputElement;
        this.endDateInput = this.querySelector('#endDate') as HTMLInputElement;

        this.setupEventListeners();
    }
    private render() {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    gap: 20px;
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }
               .filter-group {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
            </style>
            <div class="filter-group">
                <label for="timeRange">Time Range:</label>
                <select id="timeRange">
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month" selected>This Month</option>
                    <option value="year">This Year</option>
                    <option value="custom">Custom</option>
                </select>
            </div>

            <div class="filter-group" id="customDateGroup" style="display: none;">
                <label for="startDate">From:</label>
                <input type="date" id="startDate">
                <label for="endDate">To:</label>
                <input type="date" id="endDate">
            </div>

            <button id="applyFilters">Apply Filters</button>
        `;
    }

    private setupEventListeners(): void {
        this.timeRangeSelect.addEventListener('change', () => {
            this.customDateGroup.style.display =
                this.timeRangeSelect.value === 'custom' ? 'flex' : 'none';
        });

        this.querySelector('#applyFilters')?.addEventListener('click', () => {
            const detail = this.getDateRange();
            this.dispatchEvent(new CustomEvent('filter-changed', { detail }));
        });
    }

    private getDateRange(): { startDate: string; endDate: string } {
        const timeRange = this.timeRangeSelect.value as TimeRange;
        const now = new Date();
        let startDate: Date = now;
        let endDate: Date = now;

        switch (timeRange) {
            case 'week':
                startDate = new Date(now.setDate(now.getDate() - 7));
                break;
            case 'month':
                startDate = new Date(now.setMonth(now.getMonth() - 1));
                break;
            case 'year':
                startDate = new Date(now.setFullYear(now.getFullYear() - 1));
                break;
            case 'custom':
                return {
                    startDate: this.startDateInput.value,
                    endDate: this.endDateInput.value
                };
        }

        return {
            startDate: this.formatDate(startDate),
            endDate: this.formatDate(endDate)
        };
    }

    private formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }
}

customElements.define('metrics-filter', MetricsFilter);