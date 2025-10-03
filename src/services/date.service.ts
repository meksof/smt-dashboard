import type { TimeInterval, TimeIntervalAsStrings, TimeRange } from "../types/time";
import { BehaviorSubject } from 'rxjs';

export class DateService {
    private now = new Date();
    public static DefaultTimeRange: TimeRange = 'last_28_days';
    private _timeInterval: TimeInterval = {
        startDate: new Date(new Date().setDate(this.now.getDate() - 7)),
        endDate: this.now
    };
    public timeInterval$ = new BehaviorSubject<TimeInterval>(this._timeInterval);

    set timeInterval(value: TimeInterval) {
        this._timeInterval = value;
        this.timeInterval$.next(value);
    }

    get timeInterval(): TimeInterval {
        return this._timeInterval;
    }

    public getDateRange(timeRange: TimeRange): TimeIntervalAsStrings {
        const now = new Date();
        let startDate: Date = new Date();
        let endDate: Date = new Date();

        switch (timeRange) {
            case 'last_24_hours':
                startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
                break;
            case 'last_week':
                startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                break;
            case 'last_28_days':
                startDate = new Date(now.getTime() - 28 * 24 * 60 * 60 * 1000);
                break;
            case 'last_year':
                startDate = new Date(now.setFullYear(now.getFullYear() - 1));
                break;
        }

        return {
            startDate: DateService.TimeToString(startDate),
            endDate: DateService.TimeToString(endDate)
        };
    }

    public static TimeToString(time: Date): string {
        return time.toISOString().split('T')[0];
    }

    public static TimeIntervalToString(timeInterval: TimeInterval): TimeIntervalAsStrings {
        return {
            startDate: DateService.TimeToString(timeInterval.startDate),
            endDate: DateService.TimeToString(timeInterval.endDate)
        }
    }
}

// Shared singleton instance
export const dateService = new DateService();

