# Weather App

Simple full-stack weather application built as a technical task.

## Features

- Searchable dropdown to select a Lithuanian city
- Display current weather and 5-day forecast
- Track most frequently selected cities (Top Cities)
- Display last selected city with timestamp
- Persist data using localStorage
- Backend API for logging city selections

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- SASS

### Backend

- Node.js
- Express
- TypeScript

---

## Quick Start

### Backend

Create a `.env` file in the `backend` folder:
`PORT=3000`

```bash
cd backend
npm install
npm run dev
```

- Backend will start on http://localhost:3000.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

- Frontend will be available at http://localhost:5173.

App uses Open-Meteo API (No API key required)
