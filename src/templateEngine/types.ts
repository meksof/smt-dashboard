/**
 * Interface for event binding handlers
 */
export interface EventBindingHandler {
    handle(event: Event, context: Record<string, any>): void;
}

/**
 * Interface for template processors
 */
export interface TemplateProcessor {
    process(template: string): { template: string; bindings: EventBindingConfig[] };
}

/**
 * Interface for event binders
 */
export interface EventBinder {
    bind(element: HTMLElement, handler: EventBindingHandler): void;
}

/**
 * Interface for DOM observers
 */
export interface DOMObserver {
    observe(element: HTMLElement, callback: () => void): void;
    disconnect(): void;
}

/**
 * Configuration for event binding
 */
export interface EventBindingConfig {
    eventName: string;
    handlerExpr: string;
}

/**
 * Configuration for template processing
 */
export interface TemplateProcessingConfig {
    bindings: EventBindingConfig[];
} 