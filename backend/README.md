# DATAVISTA FastAPI backend

The public API serves the same sample events already used by the React frontend.

| Method and route | Result |
| --- | --- |
| `GET /health` | `{"status":"ok"}` |
| `GET /events` | Array of sample events |
| `GET /events/{event_id}` | Event details, or a 404 for an unknown ID |
| `GET /docs` | Interactive API documentation |

## Run locally

From the repo root in PowerShell, run:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

In a second terminal, create `frontend/.env.local` with
`VITE_API_BASE_URL=http://127.0.0.1:8000`, then start the React app with
`npm ci` and `npm run dev` from `frontend/`. Open the events list and an
event detail page. Local frontend origins on port 3000 are allowed by default.

## Deploy and connect

1. Create a Render Web Service from this repo. Choose the branch containing
   the backend and set Root Directory to `backend`.
2. Set Build Command to `pip install -r requirements.txt`. Set Start Command
   to `uvicorn main:app --host 0.0.0.0 --port $PORT`.
3. In Render, set `FRONTEND_ORIGINS` to the deployed Vercel site origin,
   such as `https://datavista-demo.vercel.app`. For multiple approved
   origins, use a comma-separated list. Verify the Render `/health` URL.
4. In Vercel, set `VITE_API_BASE_URL` to the Render HTTPS URL and redeploy.
   Open the event list and a detail page. Their requests to Render should
   return 200.

The current milestone uses sample event data. Accounts, persistence, and
confirmation emails are handled in later milestones.
