import { BaseCustomElement } from '../base/BaseCustomElement';
import { sheet } from './dashboard.css'

export class Dashboard extends BaseCustomElement {
    constructor() {
        super();
    }

    protected render(): void {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = this.getTemplate();
        this.shadowRoot.adoptedStyleSheets = [sheet];
    }

    protected getTemplate(): string {
        return `
            <div class="dashboard">
                <h1>Metrics Dashboard</h1>
                <metrics-filter></metrics-filter>

                <div class="metrics-cards">
                    <metrics-card 
                        data-metric="views"
                        title="Total Views" 
                        value="0">
                    </metrics-card>
                    <metrics-card 
                        data-metric="duration"
                        title="Average Duration" 
                        value="0" 
                        unit="s">
                    </metrics-card>
                </div>

                <div class="metrics-tables">
                    <section>
                        <h2>Referrers</h2>
                        <metrics-table id="referrers-table"></metrics-table>
                    </section>

                    <section>
                        <h2>Traffic Sources</h2>
                        <metrics-table id="sources-table"></metrics-table>
                    </section>

                    <section>
                        <h2>Events</h2>
                        <metrics-table id="events-table"></metrics-table>
                    </section>
                </div>
            </div>
        `;
    }
}

customElements.define('app-root', Dashboard);