# SkyCast

A weather app you can actually run end to end: React on the frontend, Express and MySQL on the backend, live data from OpenWeatherMap on every search. Search a city, or let it use your location, and it'll show current conditions plus a 5-day outlook.

## Features

Search by city name, or tap the location button to use GPS instead. Current conditions cover temperature, feels-like, humidity, wind, pressure, and sunrise/sunset, and there's a small range bar under the temperature that shows exactly where "now" sits between today's low and high — more useful at a glance than three separate numbers. Below that sits a 5-day forecast, a °C/°F toggle, and a running list of recent searches saved to MySQL so it's still there the next time you open the app.

It's also built to fail gracefully. If MySQL is unreachable, weather lookups keep working fine — you just lose search history for that session instead of the whole app going down. The same goes for a bad city name or a missing API key: you get a clear message back, not a crash.

The layout is responsive from phone-sized screens up through laptop and wide desktop. The hero and search bar stack on mobile and sit side by side once there's room, the current-weather card goes from stacked to horizontal at the `lg` breakpoint, and the stat cards and forecast reflow from two columns up to five as the screen widens.

## Stack

- **Frontend** — React 18, Vite, Tailwind CSS, Axios, Lucide icons
- **Backend** — Node.js, Express, mysql2, Axios, dotenv, cors
- **Database** — MySQL
- **Weather data** — [OpenWeatherMap](https://openweathermap.org/api)

## Project structure

```
weather-app/
├── backend/
│   ├── config/db.js                  # MySQL connection pool
│   ├── controllers/weatherController.js
│   ├── routes/weatherRoutes.js
│   ├── server.js                     # Express entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/weather-icon.svg
│   ├── src/
│   │   ├── components/               # Navbar, Hero, SearchBar, CurrentWeather,
│   │   │                             # TempRangeBar, Forecast, SearchHistory, etc.
│   │   ├── services/api.js           # Axios wrapper around the backend API
│   │   ├── utils/weatherHelpers.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── tailwind.config.js
│   └── package.json
├── database/
│   └── schema.sql
├── DEPLOYMENT.md
├── .gitignore
├── LICENSE
└── README.md
```

## Before you start

You'll need Node 18+, MySQL 8 (MariaDB works too), and a free API key from [OpenWeatherMap](https://openweathermap.org/api).

## Running it locally

Clone it and load the schema first:

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
mysql -u root -p < database/schema.sql
```

That creates a `weather_app` database with a `search_history` table, plus a `favorite_cities` table that's sitting there for later — more on that below.

Then the backend:

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and fill in your MySQL credentials and OpenWeatherMap key, then:

```bash
npm run dev
```

That runs the API on `http://localhost:5000`. In a second terminal, the frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` — London's weather should load automatically, and you can search anywhere from there.

## Environment variables

**`backend/.env`**

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `yourpassword` |
| `DB_NAME` | Database name | `weather_app` |
| `DB_SSL` | Set `true` for managed hosts that require TLS (see deployment guide) | `false` |
| `OPENWEATHER_API_KEY` | Your OpenWeatherMap key | `abc123...` |
| `FRONTEND_URL` | Frontend origin, for CORS | `http://localhost:5173` |

**`frontend/.env`**

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |

## API routes

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/weather/current/:city` | Current weather for a city |
| `GET` | `/api/weather/forecast/:city` | 5-day forecast for a city |
| `GET` | `/api/weather/coords?lat=&lon=` | Current weather by coordinates |
| `GET` | `/api/history` | Last 10 searches |
| `DELETE` | `/api/history/:id` | Delete one history entry |
| `DELETE` | `/api/history` | Clear all search history |

Everything's mounted under `/api` and returns JSON shaped like `{ success, data }`, or `{ success: false, message }` on error.

## Deploying

Full walkthrough is in [DEPLOYMENT.md](./DEPLOYMENT.md) — short version: Vercel for the frontend, Render for the backend, TiDB Cloud for MySQL. All three have a free tier that doesn't ask for a card, and the repo already has the SSL support the database step needs.

## Design notes

The hero section's structure — gradient background, search bar embedded right in it, eyebrow line above a bold heading — started from browsing [PrebuiltUI](https://prebuiltui.com/components/hero-section)'s free Tailwind components, then got rebuilt with its own color palette and type pairing rather than copied as-is. Icons are from [Lucide](https://lucide.dev/); weather data and icons come from OpenWeatherMap.

## What's not wired up yet

The `favorite_cities` table already exists in the schema, it just doesn't have routes or a UI yet — it'd follow the same pattern as search history. `getBackgroundGradient()` in `weatherHelpers.js` also already maps each weather condition to a gradient, in case you want the hero to shift color with the weather instead of staying fixed. Hourly forecasts and a dark mode toggle are the obvious next additions after that.

## License

MIT, see [LICENSE](./LICENSE).
