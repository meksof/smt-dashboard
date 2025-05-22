import type { TemplateProcessor, EventBindingConfig } from './types';

/**
 * Default implementation of TemplateProcessor
 */
export class DefaultTemplateProcessor implements TemplateProcessor {
    private readonly eventBindingPattern = /bind:(\w+)="([^"]+)"/g;

    process(template: string): { template: string; bindings: EventBindingConfig[] } {
        const bindings: EventBindingConfig[] = [];
        
        // Process the template to extract binding information
        const processedTemplate = template.replace(this.eventBindingPattern,
            (match: string, eventName: string, handlerExpr: string) => {
                console.log('Found binding:', { eventName, handlerExpr });
                bindings.push({ eventName, handlerExpr });
                return match;
            }
        );

        return { template: processedTemplate, bindings };
    }
} 