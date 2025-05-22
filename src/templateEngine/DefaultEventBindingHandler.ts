import type { EventBindingHandler } from './types';

/**
 * Default implementation of EventBindingHandler
 */
export class DefaultEventBindingHandler implements EventBindingHandler {
    constructor(private readonly handlerExpr: string) {}

    handle(event: Event, context: Record<string, any>): void {
        try {
            // Create a safe function that has access to context and event
            const handler = new Function('context', 'event', `
                try {
                    with(context) {
                        return (${this.handlerExpr});
                    }
                } catch(err) {
                    console.error('Event handler error:', err);
                    return null;
                }
            `);

            // Execute with proper context and event object
            handler.call(context, context, event);
        } catch (error) {
            console.error('Failed to execute event handler:', error);
        }
    }
} 