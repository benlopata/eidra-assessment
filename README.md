# Munchies - Restaurant Discovery App

A fullstack restaurant discovery application built with Next.js, featuring category and price range filtering, real-time open status, and server-side caching.

## Features

- Browse restaurants with images, delivery times, and open/closed status from API
- Filter restaurants by category (multi-select via sidebar or horizontal bar)
- Filter restaurants by price range
- Closed restaurants sorted to end of list
- Responsive grid layout for all screen sizes (mobile welcome screen included)
- Server-side proxy with in-memory caching (5-min default, 1-min for open status)
- Stale cache fallback when external API is unavailable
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
    /open-status/route.ts    # Proxy + cache for open status (1-min TTL)
  /page.tsx                  # Main restaurant listing page
  /layout.tsx                # Root layout
  /globals.css               # Global styles
/components
  /Sidebar.tsx               # Left sidebar with category + price range filters
  /CategoryBar.tsx           # Horizontal category filter bar with images
  /PriceFilter.tsx           # Mobile price range filter buttons
  /RestaurantCard.tsx        # Individual restaurant card
  /RestaurantList.tsx        # Grid of restaurant cards
  /WelcomeScreen.tsx         # Mobile welcome screen
  /LoadingSpinner.tsx        # Loading state component
  /ErrorMessage.tsx          # Error display with retry button
/lib
  /cache.ts                  # In-memory cache with configurable TTL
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
| `GET /api/price-ranges?ids=...` | Fetches price ranges by ID |
| `GET /api/open-status?ids=...` | Fetches open/closed status by restaurant ID |

## Caching

- API responses are cached in-memory with a 5-minute default TTL
- Open status uses a shorter 1-minute TTL since it changes more frequently
- On API failure, stale cached data is served as fallback
- Individual fetch failures (via `Promise.allSettled`) don't break batch requests
