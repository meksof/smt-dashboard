import { BaseCustomElement } from '../base/BaseCustomElement';
import { MetricsCardSheet } from './MetricsCard.css';

export class MetricsCard extends BaseCustomElement {
    protected render(): void {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = this.getTemplate();
        this.shadowRoot.adoptedStyleSheets = [MetricsCardSheet];
    }
    static override observedAttributes = ['title', 'value', 'unit'];

    constructor() {
        super();
    }

    protected getTemplate(): string {
        return `
            <div class="title">${this.getAttribute('title') || ''}</div>
            <div class="value">
                ${this.getAttribute('value') || '0'}
                <span class="unit">${this.getAttribute('unit') || ''}</span>
            </div>
        `;
    }
}

customElements.define('metrics-card', MetricsCard);