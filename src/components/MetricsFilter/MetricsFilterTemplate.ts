import '../TimeRangeDropdown/TimeRangeDropdown';
import '../TimeRangeDisplay/TimeRangeDisplay.ts';
export class MetricsFilterTemplate {
    getTemplate(): string {
        return `
            <div class="metrics-filter">
                <form class="filter-group">
                    <label for="timeRange">Time Range:</label>
                    <time-range-dropdown></time-range-dropdown>
                    <time-range-display></time-range-display>
                </form>
            </div>
        `;
    }
} 