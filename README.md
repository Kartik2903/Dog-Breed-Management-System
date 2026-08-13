# Dog Breed Management System

A React application that fetches and displays dog breeds from the [Dog API](https://dogapi.dog). Browse, search, and explore detailed information about different dog breeds.

## Features

- **Browse Breeds** — Fetches all breeds from the Dog API and displays them in a responsive card grid
- **Search** — Real-time search filtering by breed name
- **Breed Details** — Each card shows name, description, lifespan, weight, and hypoallergenic status
- **Loading & Error States** — Graceful handling of API loading and failures

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios (API calls)
- [Dog API](https://dogapi.dog/api/v2/breeds)

## Getting Started

```bash
git clone https://github.com/Kartik2903/Dog-Breed-Management-System.git
cd Dog-Breed-Management-System
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── App.jsx                 — Main app with state management and search
├── components/
│   ├── BreedCard.jsx       — Individual breed card component
│   ├── BreedList.jsx       — Grid layout for breed cards
│   └── SearchBar.jsx       — Search input component
└── data/
    └── api.jsx             — Dog API fetch logic (Axios)
```

## Author

**Kartik Dewnani**

