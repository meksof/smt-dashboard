export class MetricsCard extends HTMLElement {
    static observedAttributes = ['title', 'value', 'unit'];

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    attributeChangedCallback(_: string, oldValue: string, newValue: string) {
        if (oldValue !== newValue) {
            this.render();
        }
    }

    private render() {
        if (!this.shadowRoot) return;
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    flex-grow: 1;
                    padding: 1rem;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .title {
                    color: #666;
                    font-size: 0.9rem;
                    margin-bottom: 0.5rem;
                }
                .value {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #333;
                }
                .unit {
                    font-size: 1rem;
                    color: #666;
                    margin-left: 0.25rem;
                }
            </style>
            <div class="title">${this.getAttribute('title') || ''}</div>
            <div class="value">
                ${this.getAttribute('value') || '0'}
                <span class="unit">${this.getAttribute('unit') || ''}</span>
            </div>
        `;
    }
}

customElements.define('metrics-card', MetricsCard);