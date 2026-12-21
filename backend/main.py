import json
import os
from datetime import date
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class ScheduleItem(BaseModel):
    time: str
    label: str


class Event(BaseModel):
    id: str
    title: str
    category: str
    featured: bool
    date: str
    isoDate: date
    venue: str
    status: Literal["open", "full", "closed"]
    format: str
    duration: str
    shortDescription: str
    description: str
    schedule: list[ScheduleItem]
    eligibility: str
    rules: list[str]
    artwork: str | None
    artworkAlt: str
    artworkVariant: str


sample_file = Path(__file__).with_name("sample_events.json")
events = [
    Event.model_validate(entry)
    for entry in json.loads(sample_file.read_text(encoding="utf-8"))
]
events_by_id = {event.id: event for event in events}

app = FastAPI(title="DATAVISTA API", version="0.1.0")

local_origins = "http://localhost:3000,http://127.0.0.1:3000"
configured_origins = os.getenv("FRONTEND_ORIGINS", local_origins)
frontend_origins = [
    origin.strip().rstrip("/")
    for origin in configured_origins.split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=frontend_origins,
    allow_methods=["GET"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/events")
def list_events() -> list[Event]:
    return events


@app.get("/events/{event_id}")
def get_event(event_id: str) -> Event:
    event = events_by_id.get(event_id)
    if event is None:
        raise HTTPException(status_code=404, detail="Event not found")
    return event
