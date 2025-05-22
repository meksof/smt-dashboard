/**
 * Template for the MetricsFilter component
 */
import '../TimeRangeDropdown/TimeRangeDropdown';
export class MetricsFilterTemplate {
    /**
     * Get the template for the metrics filter
     */
    getTemplate(): string {
        return `
            <div class="metrics-filter">
                <div class="filter-group">
                    <label for="timeRange">Time Range:</label>
                    <time-range-dropdown></time-range-dropdown>
                </div>
            </div>
            <style>
                .metrics-filter {
                    display: flex;
                    gap: 1rem;
                    padding: 1rem;
                    background: #f5f5f5;
                    border-radius: 4px;
                    margin-bottom: 1rem;
                }
                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                label {
                    font-weight: 500;
                    color: #333;
                }
                select {
                    padding: 0.5rem;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    background: white;
                }
                time-range-dropdown {
                    width: 200px;
                }
            </style>
        `;
    }
} 