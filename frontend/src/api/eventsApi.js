import { SAMPLE_EVENTS } from '../data/events.js';

const REQUEST_TIMEOUT_MS = 75000;
const RENDER_API_BASE_URL = 'https://datavista-api-pwlq.onrender.com';

export function getApiBaseUrl() {
  const raw = import.meta.env?.VITE_API_BASE_URL;
  const baseUrl = typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : '';
  const deployedOnVercel = Boolean(import.meta.env?.VITE_VERCEL_ENV);

  if (deployedOnVercel && (!baseUrl || baseUrl === RENDER_API_BASE_URL)) {
    return '/api';
  }

  return baseUrl;
}

export function isRemoteApiConfigured() {
  return Boolean(getApiBaseUrl());
}

function normalizeEvent(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = String(raw.id || raw.slug || '');
  const sampleCategory = SAMPLE_EVENTS.find((event) => event.id === id)?.category;
  const status = String(raw.status || 'open').toLowerCase();
  const normalizedStatus =
    status === 'full' || status === 'closed' ? status : 'open';

  return {
    id,
    title: String(raw.title || 'Untitled Event'),
    category: String(raw.category || sampleCategory || 'General'),
    featured: Boolean(raw.featured),
    date: String(raw.date || 'Date to be announced'),
    isoDate: String(raw.isoDate || raw.iso_date || ''),
    venue: String(raw.venue || 'Venue to be confirmed'),
    status: normalizedStatus,
    format: String(raw.format || 'Campus Session'),
    duration: String(raw.duration || 'To be confirmed'),
    shortDescription: String(raw.shortDescription || raw.short_description || raw.description || ''),
    description: String(raw.description || raw.shortDescription || ''),
    schedule: Array.isArray(raw.schedule) ? raw.schedule : [],
    eligibility: String(raw.eligibility || 'Eligibility details will be published soon.'),
    rules: Array.isArray(raw.rules) ? raw.rules : [],
    artwork: raw.artwork || null,
    artworkAlt: String(raw.artworkAlt || raw.title || 'DATAVISTA event artwork'),
    artworkVariant: String(raw.artworkVariant || 'matrix')
  };
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!response.ok) {
      const error = new Error(`Request failed with status ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchEvents() {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    return {
      events: SAMPLE_EVENTS,
      source: 'sample'
    };
  }

  const data = await fetchJson(`${baseUrl}/events`);
  const rawList = Array.isArray(data) ? data : Array.isArray(data?.events) ? data.events : [];
  const events = rawList.map(normalizeEvent).filter((item) => item && item.id);

  return {
    events,
    source: 'api'
  };
}

export async function fetchEventById(eventId) {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    const found = SAMPLE_EVENTS.find((event) => event.id === eventId) || null;
    if (!found) {
      const err = new Error('Event not found');
      err.status = 404;
      throw err;
    }
    return {
      event: found,
      source: 'sample'
    };
  }

  const data = await fetchJson(`${baseUrl}/events/${encodeURIComponent(eventId)}`);
  const rawEvent = data?.event || data;
  const event = normalizeEvent(rawEvent);
  if (!event || !event.id) {
    const err = new Error('Event not found');
    err.status = 404;
    throw err;
  }

  return {
    event,
    source: 'api'
  };
}
