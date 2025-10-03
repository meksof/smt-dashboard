export const MetricsCardSheet = new CSSStyleSheet();
MetricsCardSheet.replaceSync(`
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
}`);