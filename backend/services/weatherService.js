// const axios = require('axios');
// const config = require('../config/weatherConfig');
// const Weather = require('../models/Weather');

// /**
//  * Format unix timestamp to readable time string (e.g. "06:30 AM")
//  */
// function formatTime(timestamp, timezoneOffset = 0) {
//   if (!timestamp) return 'N/A';
//   const date = new Date((timestamp + timezoneOffset) * 1000);
//   return date.toLocaleTimeString('en-US', {
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//     timeZone: 'UTC',
//   });
// }

// /**
//  * Map Weather WMO code (Open-Meteo) to condition description & icon code
//  */
// function mapWmoCodeToCondition(code, isDay = 1) {
//   const dayNight = isDay ? 'd' : 'n';
//   // WMO Weather interpretation codes (WW)
//   if (code === 0) return { main: 'Clear', description: 'Clear sky', icon: `01${dayNight}` };
//   if (code === 1 || code === 2) return { main: 'Clouds', description: 'Partly cloudy', icon: `02${dayNight}` };
//   if (code === 3) return { main: 'Clouds', description: 'Overcast', icon: `04${dayNight}` };
//   if (code >= 45 && code <= 48) return { main: 'Fog', description: 'Foggy conditions', icon: `50${dayNight}` };
//   if (code >= 51 && code <= 55) return { main: 'Drizzle', description: 'Light drizzle', icon: `09${dayNight}` };
//   if (code >= 61 && code <= 65) return { main: 'Rain', description: 'Rain showers', icon: `10${dayNight}` };
//   if (code >= 71 && code <= 77) return { main: 'Snow', description: 'Snowfall', icon: `13${dayNight}` };
//   if (code >= 80 && code <= 82) return { main: 'Rain', description: 'Heavy rain showers', icon: `09${dayNight}` };
//   if (code >= 95 && code <= 99) return { main: 'Thunderstorm', description: 'Thunderstorm', icon: `11${dayNight}` };
//   return { main: 'Clear', description: 'Clear sky', icon: `01${dayNight}` };
// }

// /**
//  * Fetch weather from OpenWeatherMap API
//  */
// async function fetchFromOpenWeatherMap({ city, lat, lon, units }) {
//   const apiKey = config.openWeatherApiKey;
//   let weatherParams = { appid: apiKey, units };
//   let forecastParams = { appid: apiKey, units };

//   if (city) {
//     weatherParams.q = city;
//     forecastParams.q = city;
//   } else {
//     weatherParams.lat = lat;
//     weatherParams.lon = lon;
//     forecastParams.lat = lat;
//     forecastParams.lon = lon;
//   }

//   // Fetch current weather & 5-day forecast in parallel
//   const [weatherRes, forecastRes] = await Promise.all([
//     axios.get(`${config.openWeatherBaseUrl}/weather`, { params: weatherParams, timeout: config.requestTimeout }),
//     axios.get(`${config.openWeatherBaseUrl}/forecast`, { params: forecastParams, timeout: config.requestTimeout }).catch(() => null),
//   ]);

//   const data = weatherRes.data;
//   const unitSymbol = units === 'imperial' ? '°F' : '°C';
//   const speedUnit = units === 'imperial' ? 'mph' : 'm/s';

//   // Process forecast data (group by day)
//   let forecastDays = [];
//   let hourlyItems = [];

//   if (forecastRes && forecastRes.data && forecastRes.data.list) {
//     const list = forecastRes.data.list;

//     // Hourly forecast (next 8 items = 24h)
//     hourlyItems = list.slice(0, 8).map(item => ({
//       time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
//       temp: Math.round(item.main.temp),
//       icon: item.weather[0]?.icon || '01d',
//       pop: Math.round((item.pop || 0) * 100),
//       description: item.weather[0]?.description || '',
//     }));

//     // Daily forecast (1 entry per day at 12:00)
//     const dailyMap = {};
//     list.forEach(item => {
//       const dateStr = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
//       if (!dailyMap[dateStr]) {
//         dailyMap[dateStr] = {
//           day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
//           date: new Date(item.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//           temps: [],
//           icons: [],
//           descriptions: [],
//         };
//       }
//       dailyMap[dateStr].temps.push(item.main.temp);
//       dailyMap[dateStr].icons.push(item.weather[0]?.icon);
//       dailyMap[dateStr].descriptions.push(item.weather[0]?.main);
//     });

//     forecastDays = Object.values(dailyMap).slice(0, 5).map(d => ({
//       day: d.day,
//       date: d.date,
//       tempMax: Math.round(Math.max(...d.temps)),
//       tempMin: Math.round(Math.min(...d.temps)),
//       condition: d.descriptions[Math.floor(d.descriptions.length / 2)] || 'Clear',
//       icon: d.icons[Math.floor(d.icons.length / 2)] || '01d',
//     }));
//   }

//   const rawWeather = {
//     city: data.name,
//     country: data.sys?.country || '',
//     coordinates: { lat: data.coord.lat, lon: data.coord.lon },
//     temperature: {
//       current: Math.round(data.main.temp),
//       feelsLike: Math.round(data.main.feels_like),
//       tempMin: Math.round(data.main.temp_min),
//       tempMax: Math.round(data.main.temp_max),
//       unit: unitSymbol,
//     },
//     condition: {
//       main: data.weather[0]?.main || 'Clear',
//       description: data.weather[0]?.description || 'Clear sky',
//       icon: data.weather[0]?.icon || '01d',
//       code: data.weather[0]?.id || 800,
//     },
//     details: {
//       humidity: data.main.humidity,
//       windSpeed: data.wind.speed,
//       speedUnit: speedUnit,
//       pressure: data.main.pressure,
//       visibility: Math.round((data.visibility || 10000) / 1000), // in km
//       sunrise: formatTime(data.sys?.sunrise, data.timezone),
//       sunset: formatTime(data.sys?.sunset, data.timezone),
//       uvIndex: 'Moderate',
//     },
//     forecast: forecastDays,
//     hourly: hourlyItems,
//   };

//   return new Weather(rawWeather).toJSON();
// }

// /**
//  * Fallback: Fetch weather from Open-Meteo API (Free, no key required)
//  */
// async function fetchFromOpenMeteo({ city, lat, lon, units }) {
//   let targetLat = lat;
//   let targetLon = lon;
//   let cityName = city || 'Current Location';
//   let countryCode = '';

//   if (city) {
//     const geoRes = await axios.get(`${config.openMeteoGeocodingUrl}/search`, {
//       params: { name: city, count: 1, language: 'en', format: 'json' },
//       timeout: config.requestTimeout,
//     });

//     if (!geoRes.data.results || geoRes.data.results.length === 0) {
//       const err = new Error(`City "${city}" not found`);
//       err.statusCode = 404;
//       throw err;
//     }

//     const loc = geoRes.data.results[0];
//     targetLat = loc.latitude;
//     targetLon = loc.longitude;
//     cityName = loc.name;
//     countryCode = loc.country_code ? loc.country_code.toUpperCase() : '';
//   }

//   const tempUnitParam = units === 'imperial' ? 'fahrenheit' : 'celsius';
//   const windUnitParam = units === 'imperial' ? 'mph' : 'ms';

//   const omRes = await axios.get(`${config.openMeteoBaseUrl}/forecast`, {
//     params: {
//       latitude: targetLat,
//       longitude: targetLon,
//       current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m',
//       hourly: 'temperature_2m,weather_code',
//       daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
//       temperature_unit: tempUnitParam,
//       wind_speed_unit: windUnitParam,
//       timezone: 'auto',
//     },
//     timeout: config.requestTimeout,
//   });

//   const omData = omRes.data;
//   const current = omData.current;
//   const daily = omData.daily;
//   const hourly = omData.hourly;
//   const unitSymbol = units === 'imperial' ? '°F' : '°C';
//   const speedUnit = units === 'imperial' ? 'mph' : 'm/s';

//   const condition = mapWmoCodeToCondition(current.weather_code, current.is_day);

//   // Parse 5-day forecast
//   const forecastDays = (daily.time || []).slice(0, 5).map((t, idx) => {
//     const d = new Date(t);
//     const dayCond = mapWmoCodeToCondition(daily.weather_code[idx], 1);
//     return {
//       day: d.toLocaleDateString('en-US', { weekday: 'short' }),
//       date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//       tempMax: Math.round(daily.temperature_2m_max[idx]),
//       tempMin: Math.round(daily.temperature_2m_min[idx]),
//       condition: dayCond.main,
//       icon: dayCond.icon,
//     };
//   });

//   // Parse 8-hour forecast
//   const hourlyItems = (hourly.time || []).slice(0, 8).map((t, idx) => {
//     const hDate = new Date(t);
//     const hCond = mapWmoCodeToCondition(hourly.weather_code[idx], 1);
//     return {
//       time: hDate.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
//       temp: Math.round(hourly.temperature_2m[idx]),
//       icon: hCond.icon,
//       pop: 10,
//       description: hCond.description,
//     };
//   });

//   const rawWeather = {
//     city: cityName,
//     country: countryCode,
//     coordinates: { lat: targetLat, lon: targetLon },
//     temperature: {
//       current: Math.round(current.temperature_2m),
//       feelsLike: Math.round(current.apparent_temperature),
//       tempMin: Math.round(daily.temperature_2m_min[0] || current.temperature_2m - 3),
//       tempMax: Math.round(daily.temperature_2m_max[0] || current.temperature_2m + 3),
//       unit: unitSymbol,
//     },
//     condition: {
//       main: condition.main,
//       description: condition.description,
//       icon: condition.icon,
//       code: current.weather_code,
//     },
//     details: {
//       humidity: Math.round(current.relative_humidity_2m),
//       windSpeed: Math.round(current.wind_speed_10m * 10) / 10,
//       speedUnit: speedUnit,
//       pressure: Math.round(current.surface_pressure),
//       visibility: 10,
//       sunrise: daily.sunrise?.[0] ? new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '06:00 AM',
//       sunset: daily.sunset?.[0] ? new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '06:30 PM',
//       uvIndex: 'Moderate',
//     },
//     forecast: forecastDays,
//     hourly: hourlyItems,
//   };

//   return new Weather(rawWeather).toJSON();
// }

// /**
//  * Main weather retrieval service function
//  */
// async function getWeather({ city, lat, lon, units = 'metric' }) {
//   const apiKey = config.openWeatherApiKey;
//   const isDefaultApiKey = !apiKey || apiKey === 'your_openweather_api_key' || apiKey === 'your_api_key';

//   // If valid API key is present, try OpenWeatherMap first
//   if (!isDefaultApiKey) {
//     try {
//       return await fetchFromOpenWeatherMap({ city, lat, lon, units });
//     } catch (err) {
//       if (err.response && err.response.status === 404) {
//         const error = new Error(`City "${city}" not found`);
//         error.statusCode = 404;
//         throw error;
//       }
//       console.warn('OpenWeatherMap API request failed or invalid key, falling back to Open-Meteo:', err.message);
//       // Fall through to Open-Meteo fallback
//     }
//   }

//   // Use Open-Meteo as fallback or default
//   return await fetchFromOpenMeteo({ city, lat, lon, units });
// }

// module.exports = {
//   getWeather,
// };



const axios = require('axios');
const config = require('../config/weatherConfig');

// ---------- small helpers ----------

// Turn a unix timestamp into "06:30 AM"
function formatTime(timestamp, timezoneOffset = 0) {
  if (!timestamp) return 'N/A';
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

// Turn an Open-Meteo weather code into { main, description, icon }
function mapWmoCode(code, isDay = 1) {
  const dn = isDay ? 'd' : 'n';
  if (code === 0) return { main: 'Clear', description: 'Clear sky', icon: `01${dn}` };
  if (code <= 2) return { main: 'Clouds', description: 'Partly cloudy', icon: `02${dn}` };
  if (code === 3) return { main: 'Clouds', description: 'Overcast', icon: `04${dn}` };
  if (code <= 48) return { main: 'Fog', description: 'Foggy conditions', icon: `50${dn}` };
  if (code <= 55) return { main: 'Drizzle', description: 'Light drizzle', icon: `09${dn}` };
  if (code <= 65) return { main: 'Rain', description: 'Rain showers', icon: `10${dn}` };
  if (code <= 77) return { main: 'Snow', description: 'Snowfall', icon: `13${dn}` };
  if (code <= 82) return { main: 'Rain', description: 'Heavy rain showers', icon: `09${dn}` };
  if (code <= 99) return { main: 'Thunderstorm', description: 'Thunderstorm', icon: `11${dn}` };
  return { main: 'Clear', description: 'Clear sky', icon: `01${dn}` };
}

// ---------- OpenWeatherMap ----------

async function fetchFromOpenWeatherMap({ city, lat, lon, units }) {
  const params = { appid: config.openWeatherApiKey, units };
  if (city) params.q = city;
  else { params.lat = lat; params.lon = lon; }

  const [weatherRes, forecastRes] = await Promise.all([
    axios.get(`${config.openWeatherBaseUrl}/weather`, { params, timeout: config.requestTimeout }),
    axios.get(`${config.openWeatherBaseUrl}/forecast`, { params, timeout: config.requestTimeout }).catch(() => null),
  ]);

  const data = weatherRes.data;
  const unitSymbol = units === 'imperial' ? '°F' : '°C';
  const speedUnit = units === 'imperial' ? 'mph' : 'm/s';

  // Build hourly (next 24h) and daily (5 day) forecasts from the 3-hour list
  let hourly = [];
  let forecast = [];

  const list = forecastRes?.data?.list;
  if (list) {
    hourly = list.slice(0, 8).map(item => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
      temp: Math.round(item.main.temp),
      icon: item.weather[0]?.icon || '01d',
      pop: Math.round((item.pop || 0) * 100),
      description: item.weather[0]?.description || '',
    }));

    const byDay = {};
    for (const item of list) {
      const dateObj = new Date(item.dt * 1000);
      const key = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      if (!byDay[key]) {
        byDay[key] = {
          day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
          date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          temps: [],
          icons: [],
          conditions: [],
        };
      }
      byDay[key].temps.push(item.main.temp);
      byDay[key].icons.push(item.weather[0]?.icon);
      byDay[key].conditions.push(item.weather[0]?.main);
    }

    forecast = Object.values(byDay).slice(0, 5).map(d => ({
      day: d.day,
      date: d.date,
      tempMax: Math.round(Math.max(...d.temps)),
      tempMin: Math.round(Math.min(...d.temps)),
      condition: d.conditions[Math.floor(d.conditions.length / 2)] || 'Clear',
      icon: d.icons[Math.floor(d.icons.length / 2)] || '01d',
    }));
  }

  return {
    city: data.name,
    country: data.sys?.country || '',
    coordinates: { lat: data.coord.lat, lon: data.coord.lon },
    temperature: {
      current: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      unit: unitSymbol,
    },
    condition: {
      main: data.weather[0]?.main || 'Clear',
      description: data.weather[0]?.description || 'Clear sky',
      icon: data.weather[0]?.icon || '01d',
      code: data.weather[0]?.id || 800,
    },
    details: {
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      speedUnit,
      pressure: data.main.pressure,
      visibility: Math.round((data.visibility || 10000) / 1000),
      sunrise: formatTime(data.sys?.sunrise, data.timezone),
      sunset: formatTime(data.sys?.sunset, data.timezone),
      uvIndex: 'Moderate',
    },
    forecast,
    hourly,
    fetchedAt: new Date().toISOString(),
  };
}

// ---------- Open-Meteo (fallback, no API key needed) ----------

async function fetchFromOpenMeteo({ city, lat, lon, units }) {
  let targetLat = lat;
  let targetLon = lon;
  let cityName = city || 'Current Location';
  let countryCode = '';

  if (city) {
    const geoRes = await axios.get(`${config.openMeteoGeocodingUrl}/search`, {
      params: { name: city, count: 1, language: 'en', format: 'json' },
      timeout: config.requestTimeout,
    });

    const match = geoRes.data.results?.[0];
    if (!match) {
      const err = new Error(`City "${city}" not found`);
      err.statusCode = 404;
      throw err;
    }

    targetLat = match.latitude;
    targetLon = match.longitude;
    cityName = match.name;
    countryCode = match.country_code?.toUpperCase() || '';
  }

  const tempUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';
  const windUnit = units === 'imperial' ? 'mph' : 'ms';

  const res = await axios.get(`${config.openMeteoBaseUrl}/forecast`, {
    params: {
      latitude: targetLat,
      longitude: targetLon,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m',
      hourly: 'temperature_2m,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
      temperature_unit: tempUnit,
      wind_speed_unit: windUnit,
      timezone: 'auto',
    },
    timeout: config.requestTimeout,
  });

  const { current, daily, hourly } = res.data;
  const unitSymbol = units === 'imperial' ? '°F' : '°C';
  const speedUnit = units === 'imperial' ? 'mph' : 'm/s';
  const condition = mapWmoCode(current.weather_code, current.is_day);

  const forecast = daily.time.slice(0, 5).map((t, i) => {
    const d = new Date(t);
    const c = mapWmoCode(daily.weather_code[i], 1);
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      tempMax: Math.round(daily.temperature_2m_max[i]),
      tempMin: Math.round(daily.temperature_2m_min[i]),
      condition: c.main,
      icon: c.icon,
    };
  });

  const hourlyList = hourly.time.slice(0, 8).map((t, i) => {
    const c = mapWmoCode(hourly.weather_code[i], 1);
    return {
      time: new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
      temp: Math.round(hourly.temperature_2m[i]),
      icon: c.icon,
      pop: 10,
      description: c.description,
    };
  });

  return {
    city: cityName,
    country: countryCode,
    coordinates: { lat: targetLat, lon: targetLon },
    temperature: {
      current: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      tempMin: Math.round(daily.temperature_2m_min[0] ?? current.temperature_2m - 3),
      tempMax: Math.round(daily.temperature_2m_max[0] ?? current.temperature_2m + 3),
      unit: unitSymbol,
    },
    condition: {
      main: condition.main,
      description: condition.description,
      icon: condition.icon,
      code: current.weather_code,
    },
    details: {
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m * 10) / 10,
      speedUnit,
      pressure: Math.round(current.surface_pressure),
      visibility: 10,
      sunrise: daily.sunrise?.[0]
        ? new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        : '06:00 AM',
      sunset: daily.sunset?.[0]
        ? new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        : '06:30 PM',
      uvIndex: 'Moderate',
    },
    forecast,
    hourly: hourlyList,
    fetchedAt: new Date().toISOString(),
  };
}

// ---------- main entry point ----------

async function getWeather({ city, lat, lon, units = 'metric' }) {
  const hasApiKey = config.openWeatherApiKey && !['your_openweather_api_key', 'your_api_key'].includes(config.openWeatherApiKey);

  // if (hasApiKey) {
  //   try {
  //     return await fetchFromOpenWeatherMap({ city, lat, lon, units });
  //   } catch (err) {
  //     if (err.response?.status === 404) {
  //       const notFound = new Error(`City "${city}" not found`);
  //       notFound.statusCode = 404;
  //       throw notFound;
  //     }
  //     console.warn('OpenWeatherMap failed, falling back to Open-Meteo:', err.message);
  //   }
  // }

  return fetchFromOpenMeteo({ city, lat, lon, units });
}

module.exports = { getWeather };