import type { TemplateProcessor, EventBinder, DOMObserver } from './types';
import { DefaultTemplateProcessor } from './DefaultTemplateProcessor';
import { DefaultEventBinder } from './DefaultEventBinder';
import { DefaultDOMObserver } from './DefaultDOMObserver';
import { DefaultEventBindingHandler } from './DefaultEventBindingHandler';

/**
 * Main template engine class that coordinates template processing and event binding
 */
export class TemplateEngine {
    constructor(
        private readonly templateProcessor: TemplateProcessor = new DefaultTemplateProcessor(),
        private readonly eventBinder: EventBinder = new DefaultEventBinder(),
        private readonly domObserver: DOMObserver = new DefaultDOMObserver()
    ) {}

    /**
     * Process a template string and attach event listeners
     * @param template HTML template string with bind:event attributes
     * @param context The context object containing handler methods
     * @param hostElement The DOM element where event delegation will be setup
     * @returns The processed HTML string
     */
    processTemplate(
        template: string,
        context: Record<string, any>,
        hostElement: HTMLElement
    ): string {
        // Process the template to extract binding information
        const { template: processedTemplate, bindings } = this.templateProcessor.process(template);
        console.log('Final processed template:', processedTemplate);

        // Function to attach event listeners
        const attachEventListeners = () => {
            // Find all elements with bind: attributes in the shadow root
            const boundElements = hostElement.shadowRoot?.querySelectorAll<HTMLElement>('*') || [];
            console.log('Found elements in shadow root:', boundElements.length);

            boundElements.forEach(element => {
                // Check for bind:change attribute
                const handlerExpr = element.getAttribute('bind:change');
                if (!handlerExpr) return;

                console.log('Found element with bind:change:', element);
                console.log('Handler expression:', handlerExpr);

                // Create and attach the event handler
                const handler = new DefaultEventBindingHandler(handlerExpr);
                this.eventBinder.bind(element, handler);
            });
        };

        // Try to attach listeners immediately
        attachEventListeners();

        // Set up DOM observer to watch for changes
        this.domObserver.observe(hostElement, attachEventListeners);

        // Also try after a short delay to catch any late-arriving elements
        setTimeout(attachEventListeners, 0);

        return processedTemplate;
    }
} 