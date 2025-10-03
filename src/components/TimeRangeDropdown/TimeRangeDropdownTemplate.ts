import { TimeRangeService } from '../../services/TimeRangeService';
import { TimeRangeMap } from '../../types/time';

export class TimeRangeDropdownTemplate {
    constructor(
        private readonly timeRangeService: TimeRangeService
    ) {}

    getTemplate(): string {
        return `
            <select id="timeRange">
                ${this.getSelectOptions()}
            </select>
        `;
    }

    private getSelectOptions(): string {
        return Object.entries(Object.fromEntries(TimeRangeMap))
            .map(([value, label]) => {
                const isDefault = this.timeRangeService.isDefaultTimeRange(value as any);
                return `<option value="${value}" ${isDefault ? 'selected' : ''}>${label}</option>`;
            })
            .join('');
    }
} 