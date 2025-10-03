export const TimeRangeDisplaySheet = new CSSStyleSheet();
TimeRangeDisplaySheet.replaceSync(`
:host {
    display: block;
    font-size: 10px;
    font-weight: 300;
}
.date {
    font-weight: 500;
}    
`);