# OptionClaw AI — Web intake

A minimal web front-end to ingest OptionClaw research information (symbol, strategy, market read, notes) and export it as structured JSON. Deployed on Vercel.

## Local preview
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure
- index.html — form
- app.js — JSON generation + download
- style.css — theme
- api/ingest.js — optional serverless POST endpoint (server-side persistence to be wired)

No live orders, no broker connections. Research intake only.
