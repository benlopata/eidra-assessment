# Munchies - Restaurant Discovery App

A fullstack restaurant discovery application built with Next.js, featuring category filtering and server-side caching.

## Features

- Browse restaurants with images, delivery times, and status badges
- Filter restaurants by category (multi-select via sidebar or horizontal bar)
- Responsive grid layout for all screen sizes
- Server-side proxy with 5-minute TTL caching
- Graceful error handling with retry functionality

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React hooks

## Project Structure

```
/app
  /api
    /restaurants/route.ts    # Proxy + cache for restaurants
    /filters/route.ts        # Proxy + cache for filters
    /price-ranges/route.ts   # Proxy + cache for price ranges
  /page.tsx                  # Main restaurant listing page
  /layout.tsx                # Root layout
  /globals.css               # Global styles
/components
  /Sidebar.tsx               # Left sidebar with filter options
  /CategoryBar.tsx           # Horizontal category filter bar with images
  /RestaurantCard.tsx        # Individual restaurant card
  /RestaurantList.tsx        # Grid of restaurant cards
  /LoadingSpinner.tsx        # Loading state component
  /ErrorMessage.tsx          # Error display component
/lib
  /cache.ts                  # In-memory cache with TTL
  /api.ts                    # External API fetch helpers
/types
  /index.ts                  # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Bun

### Installation

```bash
bun install
```

### Development

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
bun run build
bun start
```

## API Endpoints

The app proxies requests to an external API through these local endpoints:

| Endpoint | Description |
|----------|-------------|
| `GET /api/restaurants` | Fetches list of restaurants |
| `GET /api/filters` | Fetches category filters |
| `GET /api/price-ranges` | Fetches price range options |

## Caching

- All API responses are cached in-memory with a 5-minute TTL
- On API failure, stale cached data is served as fallback
