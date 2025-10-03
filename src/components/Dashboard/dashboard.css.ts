export const sheet = new CSSStyleSheet();
sheet.replaceSync(`
:host {
    display: block;
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

/* Layout */
.dashboard {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
    border-radius: 8px;
}

.metrics-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
    margin: 20px 0;
}

.metrics-tables {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 20px;
}

.metrics-tables section {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.metrics-tables h2 {
    margin-top: 0;
    margin-bottom: 15px;
    color: #333;
    font-size: 1.2em;
}`);
