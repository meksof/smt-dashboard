import { DateService, dateService } from "../../services/date.service";
import type { TimeIntervalAsStrings, TimeInterval } from "../../types/time";
import { BaseCustomElement } from "../base/BaseCustomElement";
import { TimeRangeDisplaySheet } from "./TimeRangeDisplay.css";

export class TimeRangeDisplay extends BaseCustomElement {

    private timeInterval: TimeIntervalAsStrings | null = null;

    private _subscription: { unsubscribe(): void } | null = null;

    constructor() {
        super();
    }

    protected render(): void {
        // render will use the current `this.timeInterval` which is kept in sync by the subscription
        this.shadowRoot!.innerHTML = this.getTemplate();
        this.shadowRoot!.adoptedStyleSheets = [TimeRangeDisplaySheet];

    }

    connectedCallback(): void {
        super.connectedCallback();
        // subscribe to time interval changes from the shared service
        this._subscription = dateService.timeInterval$.subscribe((ti: TimeInterval) => {
            this.timeInterval = DateService.TimeIntervalToString(ti);
            this.render();
        });
    }

    disconnectedCallback(): void {
    // clean up subscription
        this._subscription?.unsubscribe();
        this._subscription = null;
    }
    protected getTemplate(): string {
        return this.timeInterval ? `<div>From <span class="date">${this.timeInterval.startDate}</span> To <span class="date">${this.timeInterval.endDate}</span></div>` : ``;
    }
}

customElements.define('time-range-display', TimeRangeDisplay);
