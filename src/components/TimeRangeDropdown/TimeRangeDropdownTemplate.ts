import { DateService } from '../../services/date.service';
import { TimeRangeService } from '../../services/TimeRangeService';
import { TimeRangeMap } from '../../types/time';

/**
 * Template for the TimeRangeDropdown component
 */
export class TimeRangeDropdownTemplate {
    constructor(
        private readonly timeRangeService: TimeRangeService = new TimeRangeService(new DateService())
    ) {}

    /**
     * Get the template for the dropdown
     */
    getTemplate(): string {
        return `
            <style>
                :host {
                    display: block;
                }
                select {
                    width: 100%;
                    padding: 8px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    background-color: white;
                }
                .custom-date-group {
                    display: none;
                    margin-top: 8px;
                }
                .custom-date-group.visible {
                    display: block;
                }
                input[type="date"] {
                    width: 100%;
                    padding: 8px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    margin-top: 4px;
                }
            </style>
            <select id="timeRange">
                ${this.getSelectOptions()}
            </select>
            <div id="customDateGroup" class="custom-date-group">
                <input type="date" id="startDate" />
                <input type="date" id="endDate" />
            </div>
        `;
    }

    /**
     * Get the options for the select element
     */
    private getSelectOptions(): string {
        console.log
        return Object.entries(Object.fromEntries(TimeRangeMap))
            .map(([value, label]) => {
                const isDefault = this.timeRangeService.isDefaultTimeRange(value as any);
                return `<option value="${value}" ${isDefault ? 'selected' : ''}>${label}</option>`;
            })
            .join('');
    }
} 