/**
 * Weather Model
 * Represents a standardized Weather entity in the system.
 */
class Weather {
  constructor(data) {
    this.city = data.city;
    this.country = data.country;
    this.coordinates = data.coordinates || { lat: 0, lon: 0 };
    this.temperature = {
      current: data.temperature?.current ?? 0,
      feelsLike: data.temperature?.feelsLike ?? 0,
      tempMin: data.temperature?.tempMin ?? 0,
      tempMax: data.temperature?.tempMax ?? 0,
      unit: data.temperature?.unit || '°C',
    };
    this.condition = {
      main: data.condition?.main || 'Clear',
      description: data.condition?.description || 'Clear sky',
      icon: data.condition?.icon || '01d',
      code: data.condition?.code || 800,
    };
    this.details = {
      humidity: data.details?.humidity ?? 0,
      windSpeed: data.details?.windSpeed ?? 0,
      pressure: data.details?.pressure ?? 1013,
      visibility: data.details?.visibility ?? 10000,
      sunrise: data.details?.sunrise || '06:00 AM',
      sunset: data.details?.sunset || '06:00 PM',
      uvIndex: data.details?.uvIndex ?? 'Low',
    };
    this.forecast = data.forecast || [];
    this.hourly = data.hourly || [];
    this.fetchedAt = new Date().toISOString();
  }

  toJSON() {
    return {
      city: this.city,
      country: this.country,
      coordinates: this.coordinates,
      temperature: this.temperature,
      condition: this.condition,
      details: this.details,
      forecast: this.forecast,
      hourly: this.hourly,
      fetchedAt: this.fetchedAt,
    };
  }
}

module.exports = Weather;
