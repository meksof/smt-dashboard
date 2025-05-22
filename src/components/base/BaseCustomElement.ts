/**
 * Base class for custom elements that provides common functionality
 */
export abstract class BaseCustomElement extends HTMLElement {
    protected constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    /**
     * Called when the element is connected to the DOM
     */
    connectedCallback(): void {
        console.log(`${this.constructor.name} connected`);
        this.render();
    }

    /**
     * Called when an observed attribute changes
     */
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void {
        console.log(`${this.constructor.name} attribute changed:`, { name, oldValue, newValue });
        this.render();
    }

    /**
     * Render the element's content
     */
    protected abstract render(): void;

    /**
     * Get the element's template
     */
    protected abstract getTemplate(): string;

    /**
     * Get the attributes to observe
     */
    static get observedAttributes(): string[] {
        return [];
    }
} 