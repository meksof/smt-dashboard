import type { DOMObserver } from './types';

/**
 * Default implementation of DOMObserver using MutationObserver
 */
export class DefaultDOMObserver implements DOMObserver {
    private observer: MutationObserver | null = null;

    observe(element: HTMLElement, callback: () => void): void {
        this.observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    console.log('DOM changed, re-attaching event listeners');
                    callback();
                }
            });
        });

        // Start observing the shadow root for changes
        if (element.shadowRoot) {
            this.observer.observe(element.shadowRoot, {
                childList: true,
                subtree: true
            });
        }
    }

    disconnect(): void {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
    }
} 