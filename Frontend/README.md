# Frontend (Vite + React)

## Setup
1. Create `.env` (already present) with:
```
VITE_BACKEND_URL=<your-backend-endpoint>
```
Example (already set):
```
VITE_BACKEND_URL=https://vercel-backendnew.vercel.app/api
```

2. Install and run:
```bash
npm install
npm run dev
```

## How it works
- Left panel: code editor (react-simple-code-editor + Prism).
- Click **Review Code** to POST `{ code }` to `VITE_BACKEND_URL`.
- Right panel: renders Markdown response using `react-markdown` + `rehype-highlight`.
