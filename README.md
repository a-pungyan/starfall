
# ✦ Starfall

An interactive, pixel-art drafting assistant for Dota 2.

Starfall helps players make informed hero selections by visualizing hero synergies, counters and favourable matchups in an interactive fantasy environment. It is designed to support quick decisions during drafting while helping players develop a deeper understanding of hero interactions.

## Development Status

🚧 Currently in early development.

The project is being developed incrementally, beginning with core application logic and automated testing before progressing to the interactive interface and statistical data integration.

## Features

### Implemented

- Hero eligibility filtering
- Automated unit testing with Vitest
- TypeScript development foundation

### Planned

- Interactive pixel-art floating island
- Animated chibi hero sprites
- Visual hero synergy and counter relationships
- Multi-hero draft recommendations
- Matchup statistics and explanations
- Personalized hero pools
- Position-based recommendations
- Interactive hero searches and filters
- Adaptive gameplay patch analysis

## Technology Stack

| Technology | Purpose | Status |
|---|---|---|
| TypeScript | Core application logic | Implemented |
| Vitest | Automated testing | Implemented |
| React | User interface | Planned |
| Vite | Frontend build tooling | Planned |
| PixiJS | 2D rendering and animation | Planned |
| Zustand | Application state management | Planned |
| Python | Statistical data processing | Planned |

## Getting Started

### Prerequisites

- Git
- Node.js
- npm

### Installation

```bash
git clone https://github.com/a-pungyan/starfall.git
cd starfall
npm ci
```

### Running Tests

```bash
npm test
```

On Windows PowerShell, use `npm.cmd` if script execution policies prevent npm from running.

The project currently contains six passing unit tests covering hero eligibility and ban-related edge cases.

## Development Approach

Starfall follows an incremental development process focused on maintainability, usability and test-driven development.

- Feature-based architecture
- Test-driven development (TDD)
- Conventional commits
- Feature branches and pull requests
- Separation of application logic and visual rendering
- Risk-based testing

## Roadmap

- [x] Product discovery and requirements
- [x] Visual concept and interface planning
- [x] Initial repository setup
- [x] Hero eligibility and unit testing
- [ ] Draft management
- [ ] Hero data integration
- [ ] Recommendation algorithm
- [ ] Interactive visual prototype
- [ ] Statistical data integration
- [ ] Personalization
- [ ] Public deployment

## Documentation

- [Product Requirements](docs/product.md)
- [Technical Architecture](docs/architecture.md)
- [Design Decisions](docs/decisions.md)
- [Testing Strategy](docs/testing.md)

## About

Starfall is an independent personal software development project exploring interactive data visualization, game analytics and full-stack development.

Developed by [Andrea](https://github.com/a-pungyan).

Starfall is not affiliated with or endorsed by Valve Corporation.
