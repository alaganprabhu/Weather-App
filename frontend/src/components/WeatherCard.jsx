import React from 'react';
import { MapPin, Calendar, ArrowUp, ArrowDown, Thermometer, Sun, CloudRain, Cloud, CloudLightning, Snowflake, CloudFog } from 'lucide-react';

/**
 * Helper to render appropriate animated lucide icon based on condition main string
 */
const getWeatherConditionIcon = (mainCondition = '') => {
  const cond = mainCondition.toLowerCase();
  if (cond.includes('rain') || cond.includes('drizzle')) return <CloudRain className="w-16 h-16 text-sky-300 animate-bounce" />;
  if (cond.includes('thunder')) return <CloudLightning className="w-16 h-16 text-amber-400 animate-pulse" />;
  if (cond.includes('snow')) return <Snowflake className="w-16 h-16 text-blue-200 animate-spin" />;
  if (cond.includes('cloud')) return <Cloud className="w-16 h-16 text-slate-300 animate-float" />;
  if (cond.includes('fog') || cond.includes('mist')) return <CloudFog className="w-16 h-16 text-slate-400" />;
  return <Sun className="w-16 h-16 text-amber-300 animate-spin" style={{ animationDuration: '20s' }} />;
};

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { city, country, temperature, condition } = weather;
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const iconUrl = condition.icon
    ? `https://openweathermap.org/img/wn/${condition.icon}@4x.png`
    : null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-4">
      <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden transition-all duration-500 shadow-2xl">
        
        {/* Glowing Background Blob Effect */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Column: Location & Date Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-sky-200 text-xs font-semibold tracking-wide backdrop-blur-md mb-3">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>{city}{country ? `, ${country}` : ''}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {city}
            </h2>

            <p className="text-xs sm:text-sm text-white/60 mt-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-sky-300" />
              {currentDate}
            </p>

            {/* Condition Badge */}
            <div className="mt-4 inline-block px-4 py-1.5 rounded-2xl bg-gradient-to-r from-sky-500/30 to-indigo-500/30 border border-white/20 text-white font-medium text-sm capitalize backdrop-blur-md shadow-sm">
              {condition.description}
            </div>
          </div>

          {/* Center/Right Column: Temperature & Big Icon */}
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="flex flex-col items-center">
              {iconUrl ? (
                <img
                  src={iconUrl}
                  alt={condition.description}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain filter drop-shadow-lg animate-float"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                getWeatherConditionIcon(condition.main)
              )}
            </div>

            <div className="flex flex-col items-start">
              <div className="flex items-baseline">
                <span className="text-6xl sm:text-7xl font-extrabold tracking-tight text-white drop-shadow-md">
                  {temperature.current}
                </span>
                <span className="text-3xl sm:text-4xl font-semibold text-sky-300 ml-1">
                  {temperature.unit}
                </span>
              </div>

              {/* Feels Like & High/Low Temp */}
              <div className="mt-2 flex flex-col gap-1 text-xs sm:text-sm text-white/80">
                <div className="flex items-center gap-1.5 font-medium">
                  <Thermometer className="w-4 h-4 text-amber-400" />
                  <span>Feels like {temperature.feelsLike}{temperature.unit}</span>
                </div>

                <div className="flex items-center gap-3 text-white/60 text-xs">
                  <span className="flex items-center gap-0.5 text-emerald-300">
                    <ArrowUp className="w-3 h-3" /> H: {temperature.tempMax}{temperature.unit}
                  </span>
                  <span className="flex items-center gap-0.5 text-blue-300">
                    <ArrowDown className="w-3 h-3" /> L: {temperature.tempMin}{temperature.unit}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
