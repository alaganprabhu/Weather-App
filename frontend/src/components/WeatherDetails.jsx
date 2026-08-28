import React from 'react';
import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset, SunDim } from 'lucide-react';

const WeatherDetails = ({ details }) => {
  if (!details) return null;

  const { humidity, windSpeed, speedUnit = 'm/s', pressure, visibility, sunrise, sunset, uvIndex } = details;

  // Compute humidity advice indicator
  const getHumidityLevel = (val) => {
    if (val < 30) return 'Low / Dry';
    if (val <= 60) return 'Optimal Comfort';
    return 'High Humidity';
  };

  const detailItems = [
    {
      id: 'humidity',
      title: 'Humidity',
      value: `${humidity}%`,
      subtitle: getHumidityLevel(humidity),
      icon: <Droplets className="w-6 h-6 text-sky-400" />,
      gradient: 'from-sky-500/10 to-blue-500/10',
    },
    {
      id: 'wind',
      title: 'Wind Speed',
      value: `${windSpeed} ${speedUnit}`,
      subtitle: 'Gentle breeze',
      icon: <Wind className="w-6 h-6 text-teal-400" />,
      gradient: 'from-teal-500/10 to-emerald-500/10',
    },
    {
      id: 'pressure',
      title: 'Atmospheric Pressure',
      value: `${pressure} hPa`,
      subtitle: pressure > 1013 ? 'High pressure' : 'Low pressure',
      icon: <Gauge className="w-6 h-6 text-indigo-400" />,
      gradient: 'from-indigo-500/10 to-purple-500/10',
    },
    {
      id: 'visibility',
      title: 'Visibility',
      value: `${visibility} km`,
      subtitle: visibility >= 10 ? 'Clear visibility' : 'Reduced visibility',
      icon: <Eye className="w-6 h-6 text-emerald-400" />,
      gradient: 'from-emerald-500/10 to-teal-500/10',
    },
    {
      id: 'sunrise-sunset',
      title: 'Sunrise & Sunset',
      value: sunrise,
      subtitle: `Sunset at ${sunset}`,
      icon: (
        <div className="flex items-center gap-1">
          <Sunrise className="w-5 h-5 text-amber-400" />
          <Sunset className="w-5 h-5 text-orange-400" />
        </div>
      ),
      gradient: 'from-amber-500/10 to-orange-500/10',
    },
    {
      id: 'uvIndex',
      title: 'UV Index / Environment',
      value: uvIndex || 'Moderate',
      subtitle: 'Protection recommended',
      icon: <SunDim className="w-6 h-6 text-yellow-400" />,
      gradient: 'from-yellow-500/10 to-amber-500/10',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-sky-400" /> Weather Highlights & Metrics
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {detailItems.map((item) => (
          <div
            key={item.id}
            className={`glass-card p-5 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-sky-400/30 transition-all duration-300 bg-gradient-to-br ${item.gradient}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                {item.title}
              </span>
              <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                {item.icon}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-2xl font-bold text-white tracking-tight">
                {item.value}
              </div>
              <div className="text-xs text-sky-200/70 font-medium mt-1">
                {item.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;
