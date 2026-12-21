from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware 
import os
from pathlib import Path

import psycopg
from dotenv import load_dotenv
from psycopg.rows import dict_row

app = FastAPI()

load_dotenv(Path(__file__).with_name(".env"))

def get_connection():
    return psycopg.connect(
        os.environ["DATABASE_URL"],
        row_factory=dict_row,
        connect_timeout=10,
    )

frontend_origins = os.getenv(
    "FRONTEND_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip().rstrip("/") for origin in frontend_origins.split(",")],
    allow_methods=["GET"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/events")
def list_events():
    with get_connection() as conn:
        return conn.execute(
            "SELECT id, title, category, status, starts_at, venue "
            "FROM events ORDER BY id"
        ).fetchall()


@app.get("/events/{event_id}")
def get_event(event_id: str):
    with get_connection() as conn:
        event = conn.execute(
            "SELECT id, title, category, status, starts_at, venue "
            "FROM events WHERE id = %s",
            (event_id,),
        ).fetchone()

    if event is None:
        raise HTTPException(status_code=404, detail="Event not found")

    return event
