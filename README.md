# Multiplex AI — Static Website

Open `index.html` in a browser.

## Local dev

### Simple HTTP server
```bash
python3 -m http.server 8000
```

### Azure Static Web Apps CLI (recommended)
Emulates production environment with routing rules from `staticwebapp.config.json`:
```bash
npm install -g @azure/static-web-apps-cli
swa start
```

## Structure
- `index.html`
- `pages/` (sub-pages)
- `assets/css/styles.css`
- `assets/images/` (logo + PDF snapshot images)
