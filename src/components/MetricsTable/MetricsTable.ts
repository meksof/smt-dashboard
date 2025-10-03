import { BaseCustomElement } from '../base/BaseCustomElement';
import { MetricsTableSheet } from './MetricsTable.css';

export class MetricsTable extends BaseCustomElement {
    private _data: Array<Record<string, any>> = [];
    private _columns: string[] = [];

    constructor() {
        super();
    }

    set data(items: Array<Record<string, any>>) {
        this._data = items;
        this.render();
    }

    set columns(cols: string[]) {
        this._columns = cols;
        this.render();
    }

    protected render(): void {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = this.getTemplate();
        this.shadowRoot.adoptedStyleSheets = [MetricsTableSheet];
    }

    protected getTemplate(): string {
        return `
            <table>
                <thead>
                    <tr>
                        ${this._columns.map(col => `<th>${col}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${this._data.map(item => `
                        <tr>
                            ${this._columns.map(col => `<td>${item[col] || ''}</td>`).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}

customElements.define('metrics-table', MetricsTable);