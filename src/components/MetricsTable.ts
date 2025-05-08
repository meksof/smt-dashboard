export class MetricsTable extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    set data(items: Array<Record<string, any>>) {
        this._data = items;
        this.render();
    }

    private _data: Array<Record<string, any>> = [];
    private _columns: string[] = [];

    set columns(cols: string[]) {
        this._columns = cols;
        this.render();
    }

    private render() {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    overflow-x: auto;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                }
                th, td {
                    padding: 0.75rem 1rem;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                th {
                    background: #f5f5f5;
                    font-weight: 600;
                }
                tr:last-child td {
                    border-bottom: none;
                }
            </style>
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