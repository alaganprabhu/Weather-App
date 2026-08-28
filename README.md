# 🌤️ SkyPulse Weather App (Full-Stack MERN / Node + React)

A simple, clean, beginner-friendly, yet **stunning, modern, and production-quality full-stack Weather Application**. Built with **React.js + JavaScript + Tailwind CSS** on the frontend and **Node.js + Express.js** with an MVC architecture on the backend.

---

## 🌟 Features

- **Real-Time Weather Data**: Fetches live temperature, weather conditions, humidity, wind speed, pressure, visibility, sunrise, and sunset times.
- **Location & City Search**: Search weather for any city worldwide (e.g. *Coimbatore*, *London*, *New York*, *Tokyo*).
- **"Use My Location" Geolocation**: One-click geolocation lookup using browser `navigator.geolocation` API.
- **5-Day & 24-Hour Forecast**: Interactive hourly scroll ribbon and 5-day daily high/low forecast bars.
- **Dynamic Weather Background Themes**: Adaptive gradients and visual styles changing dynamically based on weather conditions (Sunny, Night, Clouds, Rain, Thunderstorm, Snow, Fog).
- **Temperature Unit Switcher**: Seamlessly toggle between **°C (Celsius)** and **°F (Fahrenheit)**.
- **Glassmorphic UI/UX**: Premium aesthetic featuring glassmorphism card panels, smooth transitions, lucide-react icons, glowing loaders, and responsive layout for Mobile, Tablet, and Desktop.
- **Clean Architecture & API Key Security**: The external Weather API key stays strictly on the Express backend (`.env`). The React frontend never exposes secret keys.
- **Automatic Fallback Service**: Integrated support for OpenWeatherMap API with automatic, zero-config fallback to Open-Meteo API when no API key is provided, ensuring out-of-the-box functionality!

---

## 🏗️ Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS + Custom Glassmorphism CSS Utilities
- **Icons**: Lucide React (`lucide-react`)
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js (MVC Pattern)
- **Middlewares**: `cors`, `dotenv`
- **HTTP Client**: Axios

---

## 📁 Project Folder Structure

```text
Weather-React/
├── backend/
│   ├── config/
│   │   └── weatherConfig.js      # App & Weather API configuration
│   ├── controllers/
│   │   └── weatherController.js   # Request validation & HTTP response handling
│   ├── routes/
│   │   └── weatherRoutes.js       # Express routing definitions
│   ├── services/
│   │   └── weatherService.js      # External API fetching & data normalization
│   ├── models/
│   │   └── Weather.js             # Weather data model class
│   ├── .env                       # Environment variables (API keys, PORT)
│   ├── .env.example               # Template environment configuration
│   ├── .gitignore
│   ├── server.js                  # Express application entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Header with logo, shortcuts & °C/°F toggle
│   │   │   ├── SearchBar.jsx       # Glass search bar & Geolocation trigger
│   │   │   ├── WeatherCard.jsx     # Main weather showcase hero card
│   │   │   ├── WeatherDetails.jsx  # Grid of 6 detailed weather metrics
│   │   │   ├── ForecastView.jsx    # 24-Hour hourly ribbon & 5-day daily forecast
│   │   │   ├── Loading.jsx         # Animated weather skeleton preloader
│   │   │   └── ErrorMessage.jsx    # User-friendly error card & retry helper
│   │   ├── services/
│   │   │   └── weatherApi.js       # Frontend Axios service calling backend API
│   │   ├── App.jsx                 # Main state container & dynamic background theme
│   │   ├── main.jsx                # React root mount
│   │   └── index.css               # Tailwind CSS & glassmorphic themes
│   ├── .env                        # Frontend environment variables (Backend URL)
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🔄 Complete Data Flow Architecture

```text
React UI (User searches city or clicks "Use My Location")
   ↓
Frontend API Service (src/services/weatherApi.js calls VITE_API_BASE_URL)
   ↓
Express Route (GET /api/weather in routes/weatherRoutes.js)
   ↓
Controller (weatherController.js validates input parameters)
   ↓
Weather Service (weatherService.js coordinates API requests)
   ↓
External Weather API (OpenWeatherMap API / Open-Meteo Fallback)
   ↓
Backend Response (Normalized JSON with standardized Weather model)
   ↓
React UI (Renders WeatherCard, Details, & Forecast with dynamic CSS theme)
```

---

## 🔑 Weather API Key Setup Instructions

1. Visit [OpenWeatherMap](https://openweathermap.org/api) and sign up for a free account.
2. Navigate to your Account Dashboard and copy your **API Key**.
3. Open `backend/.env` file and insert your API key:
   ```env
   PORT=5000
   WEATHER_API_KEY=your_openweather_api_key_here
   ```
> 💡 *Note: If `WEATHER_API_KEY` is left blank, the app will automatically use the built-in Open-Meteo fallback API without crashing.*

---

## 🚀 Installation & How to Run

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### 2. Setup & Start Backend Server
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
# Or npm start
```
The backend API server will start on **`http://localhost:5000`**.

### 3. Setup & Start Frontend App
Open a second terminal window:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
The frontend web application will start on **`http://localhost:3000`**.

---

## 📡 Example API Endpoint & Response

### Request
`GET http://localhost:5000/api/weather?city=Coimbatore&units=metric`

### Response (200 OK)
```json
{
  "status": "success",
  "data": {
    "city": "Coimbatore",
    "country": "IN",
    "coordinates": {
      "lat": 11.0168,
      "lon": 76.9558
    },
    "temperature": {
      "current": 28,
      "feelsLike": 30,
      "tempMin": 25,
      "tempMax": 31,
      "unit": "°C"
    },
    "condition": {
      "main": "Clouds",
      "description": "scattered clouds",
      "icon": "03d",
      "code": 802
    },
    "details": {
      "humidity": 65,
      "windSpeed": 4.1,
      "speedUnit": "m/s",
      "pressure": 1012,
      "visibility": 10,
      "sunrise": "06:12 AM",
      "sunset": "06:35 PM",
      "uvIndex": "Moderate"
    },
    "forecast": [
      {
        "day": "Mon",
        "date": "Aug 26",
        "tempMax": 30,
        "tempMin": 22,
        "condition": "Clouds",
        "icon": "03d"
      }
    ],
    "hourly": [
      {
        "time": "12 PM",
        "temp": 28,
        "icon": "03d",
        "pop": 10
      }
    ],
    "fetchedAt": "2026-08-26T15:53:21.487Z"
  }
}
```

---

## 🛡️ Key Code Quality & Security Highlights

- **MVC Pattern**: Strict separation of concern (`routes`, `controllers`, `services`, `models`, `config`).
- **No Exposed Keys**: Frontend only knows `VITE_API_BASE_URL`. API key never leaves backend server.
- **Robust Error Handling**: Catches invalid cities (404), missing inputs (400), network failures, and geolocation permission errors cleanly with fallback UI.
- **Zero-Dependency UI Perks**: Built using pure Tailwind CSS utility classes and Lucide React icons.
