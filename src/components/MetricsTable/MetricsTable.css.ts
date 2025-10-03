export const MetricsTableSheet = new CSSStyleSheet();
MetricsTableSheet.replaceSync(`
:host {
    display: block;
    overflow-x: auto;
}
table {
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: 8px;
    overflow: hidden;
}
th, td {
    padding: 0.75rem 1rem;
    text-align: left;
    border-bottom: 1px solid #eee;
}
th {
    background: #f5f5f5;
    font-weight: 600;
}
tr:last-child td {
    border-bottom: none;
}`);