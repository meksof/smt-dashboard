import type { EventBinder, EventBindingHandler } from './types';

/**
 * Default implementation of EventBinder
 */
export class DefaultEventBinder implements EventBinder {
    bind(element: HTMLElement, handler: EventBindingHandler): void {
        // For custom elements, we need to wait for them to be defined
        if (element.tagName.toLowerCase().includes('-')) {
            console.log('Found custom element:', element.tagName);
            // Wait for the custom element to be defined
            customElements.whenDefined(element.tagName.toLowerCase()).then(() => {
                console.log('Custom element defined:', element.tagName);
                // Attach the event listener
                element.addEventListener('change', (event) => handler.handle(event, {}));
                console.log('Event listener attached for change on custom element:', element);
            });
        } else {
            // For regular elements, attach the listener immediately
            element.addEventListener('change', (event) => handler.handle(event, {}));
            console.log('Event listener attached for change on element:', element);
        }
    }
} 