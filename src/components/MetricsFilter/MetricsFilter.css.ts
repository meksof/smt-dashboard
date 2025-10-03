export const MetricsFilterSheet = new CSSStyleSheet();
MetricsFilterSheet.replaceSync(`
.metrics-filter {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    margin-bottom: 1rem;
}
.filter-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}
label {
    font-weight: 500;
    color: #333;
}}`);