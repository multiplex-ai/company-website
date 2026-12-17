# Multiplex AI — Static Website

Open `index.html` in a browser.

## Workshop quick start

Needs Git and Node.js 18 or newer, on macOS, Linux or Windows.

```bash
gh repo fork multiplex-ai/company-website --clone
cd company-website
npm start
```

`npm start` serves the site at http://localhost:8000 (or the next free port) with the same routing rules and headers as production, and points GitHub CLI at your fork so an agent's pull request lands there. No GitHub CLI? Fork on GitHub, `git clone` your fork, then `npm start`.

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
