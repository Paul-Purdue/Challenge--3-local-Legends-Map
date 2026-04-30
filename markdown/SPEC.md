# Local Legends Map

## North Star
Local Legends Map is a browser-based map application that allows users to discover unusual, mysterious, or historically strange stories tied to real-world locations. The app prioritizes curiosity, atmosphere, and narrative consistency over completeness or accuracy exhaustiveness.

## High-Level Description
The application serves as a digital grimoire of the world's hidden oddities. By combining real-world geographic data with AI-driven narrative transformations, it creates an immersive experience where every marker on the map tells a story that lingers in the mind.

## User Stories
- **Discovery**: A user can open the app and select between four distinct locations: West Lafayette (IN), Chicago (IL), New Orleans (LA), and Salem (MA).
- **Narrative**: A user can click on a marker to read a unique, deeply atmospheric “legend” tied to that specific location.
- **Focus**: The map navigation is locked to the selected city to maintain immersion and focus on the curated content, preventing aimless scrolling.
- **Categorization**: Navigation is driven by Location rather than generic legend categories.

## Core Logic
- **Data Sourcing**: Real-world locations and legends are meticulously hand-curated from historical folklore and paranormal journals.
- **Transformation**: Content is pre-written to ensure maximum atmospheric impact and unique storytelling tailored to each specific site.
- **Consistency**: Each legend strictly conforms to the project's mysterious tone constraints.
- **Visual Dominance**: The map is the primary interface; text overlays complement rather than overshadow the map experience.
- **Visual Dominance**: The map is the primary interface; text should never outgrow the map experience.

## External APIs (Required)
- **Mapping API (Leaflet)**: Renders the interactive map and marker system.
    - *Enhancement*: Uses custom tilesets (CartoDB Dark Matter) to enhance the mysterious atmosphere.
*(Note: External data APIs like Wikidata and dynamic LLMs have been removed in favor of high-quality curated data to ensure uniqueness and narrative control).*

## Content Constraints
- **Safety**: No graphic violence or detailed crime descriptions.
- **Integrity**: No conspiracy theories or unverified modern claims.
- **Tone**: No encyclopedic or academic tone.
- **Aesthetic**: Legends should suggest mystery, not resolve it.

## Non-Goals
- Turn-by-turn navigation or routing.
- User accounts or social features.
- User-generated content submission (v1).
- Exhaustive or authoritative historical documentation.

## Definition of Done
The app is complete when a user can explore a map, click multiple locations, and consistently encounter short, atmospheric legends that feel cohesive in tone and presentation.