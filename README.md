# Dog Breed Management System

A React application that fetches and displays dog breeds from the [Dog API](https://dogapi.dog). Browse all recognized breeds in a responsive card grid, search by name in real-time, and view detailed attributes for each breed.

## Features

### Breed Browser
- **Fetches all breeds** — Calls `https://dogapi.dog/api/v2/breeds` on mount via Axios and renders the full breed catalog
- **Responsive card grid** — Flexbox layout with hover scale animations and gradient-styled breed names
- **Breed details per card** — Name, description, lifespan range (min-max years), weight (imperial), and hypoallergenic status
- **Empty state handling** — Displays "No breeds found" when search yields no results

### Real-Time Search
- **Client-side filtering** — Filters the fetched breed list by name as the user types (case-insensitive)
- **Controlled input** — React state-driven search bar with instant re-render on each keystroke

### Loading & Error States
- **Loading indicator** — Shown while the API call is in progress
- **Error message** — Displays a failure notice if the API request fails, with console logging for 403/API key issues

## Tech Stack

- **Framework**: React 19, Vite 7
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- **HTTP Client**: Axios
- **API**: [Dog API](https://dogapi.dog/api/v2/breeds) (public, no key required)

## Project Structure

```
src/
├── App.jsx                 — Main app: state management, fetch logic, search filtering
├── App.css                 — Additional styles
├── components/
│   ├── BreedCard.jsx       — Individual breed card (name, description, lifespan, weight, hypoallergenic)
│   ├── BreedList.jsx       — Grid layout mapping breed data to BreedCard components
│   └── SearchBar.jsx       — Controlled search input component
└── data/
    └── api.jsx             — Axios GET call to Dog API with error handling
```

## Getting Started

```bash
git clone https://github.com/Kartik2903/Dog-Breed-Management-System.git
cd Dog-Breed-Management-System
npm install
npm run dev
```

Open `http://localhost:5173`

## Author

**Kartik Dewnani**

