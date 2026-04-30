# Project Tasks: Local Legends Map

## Setup
- [x] Create initial project structure (Vite + Vanilla JS/React)
- [x] Configure Mapbox/Leaflet rendering API
- [x] Define legend category taxonomy (Folklore, Paranormal, Oddities, etc.)
- [x] Set up environment variables for API keys (Mapbox, OpenAI/LLM)

## Data Layer
- [x] Implement Wikidata SPARQL query service for geo-located entities
- [x] Create normalization utility for raw API responses
- [x] Add local storage/memory caching strategy for fetched legends
- [x] Implement "Radius Search" based on map center

## Legend Generation
- [x] Design LLM prompt rules for "Mysterious Legend" summaries
- [x] Implement few-shot prompting for consistent tone
- [x] Enforce character length constraints (e.g., max 300 chars)
- [x] Add fallback behavior (static summaries) when AI output fails

## Map Interaction
- [x] Render custom location markers based on category
- [x] Implement marker clustering for high-density areas
- [x] Enable marker click-to-legend modal/overlay
- [x] Add category-based filtering UI

## UI / Vibe
- [x] Establish "Midnight" color palette (deep purples, grays, muted golds)
- [x] Design legend display layout (Glassmorphism effect)
- [x] Implement smooth pan-to-marker transitions
- [x] Reduce visual clutter (hide standard map labels)

## Polishing
- [ ] Handle empty or low-density regions with "Unknown territory" messages
- [ ] Improve marker clustering behavior with custom cluster icons
- [x] Final pass on LLM tone consistency via automated testing/sampling
- [x] Optimize map load times and tile transitions

## Curated City Pivot
- [x] Write implementation plan.
- [x] Update SPEC.md with 4-city focus.
- [x] Update ARCHITECTURE.md.
- [x] Create static `src/data/legends.js` for West Lafayette, Chicago, New Orleans, Salem.
- [x] Refactor `App.jsx` UI (City tabs instead of categories).
- [x] Refactor `Map.jsx` (flyTo animations, disable free scrolling).
- [x] Remove obsolete API services.

## Completed (Phase 1)
- [x] Initial project documentation (SPEC, ARCHITECTURE, TODO)
- [x] Core Application Implementation (React + Leaflet)
- [x] Dark Mode UI with Glassmorphism

## Obsolete (Replaced by Curated Approach)
- [x] API Integration (Wikidata + Wikipedia)
- [x] Combinatorial Narrative Engine (Unique descriptions)
- [x] Context-Aware Thematic Analysis
- [x] Robust Data Fetching (Bug fixes)