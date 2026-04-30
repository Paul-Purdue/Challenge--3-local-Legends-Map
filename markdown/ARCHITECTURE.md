# Architecture Design: Local Legends Map

## Technical Approach
The "Rules of the House" define how the system is organized to ensure scalability and maintainability.

- **Client-Side Only**: The application runs entirely in the browser, minimizing backend complexity.
- **Separation of Concerns**: Data fetching, transformation, and rendering are cleanly separated into distinct layers.
- **API Abstraction**: All API interactions (Mapbox, Wiki, LLM) are abstracted away from UI components into a dedicated Service Layer.

## Directory Philosophy
Responsibilities are strictly assigned to maintain order:
- **Map Layer**: Logic for rendering tiles, markers, and handling zoom/pan events.
- **Data Layer**: Single source of truth for legend content and state.
- **Service Layer**: Handles communication with external APIs.
- **Config**: Centralized storage for API keys, constants, and category taxonomies.

## Data Flow
1. **Context**: Geographic bounds and map center are tightly controlled based on the user's selected City Tab.
2. **Fetch**: Location data is loaded instantaneously from a highly curated, local static file (`src/data/legends.js`).
3. **Render**: Legend objects are rendered as map markers.
4. **Interaction**: Clicking a marker opens a pre-written, highly atmospheric narrative overlay designed specifically for that location.

## Style & UI Rules
- **Map Dominance**: The map is always visually dominant.
- **Minimalism**: UI elements should be minimal and unobtrusive, appearing only when needed.
- **Aesthetic**: Avoid bright colors, sharp contrasts, or playful UI metaphors.
- **Micro-animations**: Prefer subtle motion and quiet transitions to maintain the "mysterious" vibe.

## State Management
- **Global State**: Map state (zoom, bounds, selection) is treated as global.
- **Caching**: Legend data is cached locally to prevent redundant API calls and reduce LLM costs.
- **Decoupling**: No implicit state hidden in UI components; everything flows from the central store.

## AI Usage Rules
- **Fact Integrity**: The AI must not invent specific factual claims.
- **Traceability**: All generated text must be traceable to the source material provided by Wikipedia.
- **Tone Priority**: The AI should prioritize tone consistency (mysterious, evocative) over detail density.