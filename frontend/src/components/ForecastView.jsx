import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const ForecastView = ({ forecast = [], hourly = [], unit = '°C' }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-6 space-y-6">
      
      {/* Hourly Forecast Ribbon */}
      {hourly.length > 0 && (
        <div className="glass-panel p-5 rounded-3xl border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-white font-bold text-base">
            <Clock className="w-4 h-4 text-sky-400" />
            <span>Today's Hourly Forecast</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/20">
            {hourly.map((item, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 glass-card px-4 py-3 rounded-2xl flex flex-col items-center border border-white/10 hover:border-sky-400/40 min-w-[85px]"
              >
                <span className="text-xs text-white/70 font-medium">{item.time}</span>
                
                {item.icon ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${item.icon}.png`}
                    alt={item.description || 'weather'}
                    className="w-10 h-10 object-contain my-1"
                  />
                ) : (
                  <span className="text-lg my-1">🌤️</span>
                )}

                <span className="text-sm font-bold text-white">
                  {item.temp}{unit}
                </span>

                {item.pop > 0 && (
                  <span className="text-[10px] text-sky-300 font-semibold mt-1">
                    💧 {item.pop}%
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5-Day Forecast Grid */}
      {forecast.length > 0 && (
        <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-white font-bold text-base">
            <Calendar className="w-4 h-4 text-sky-400" />
            <span>5-Day Weather Forecast</span>
          </div>

          <div className="flex flex-col gap-3">
            {forecast.map((day, idx) => (
              <div
                key={idx}
                className="glass-card p-3.5 sm:p-4 rounded-2xl border border-white/10 flex items-center justify-between hover:border-sky-400/30 transition-all duration-300"
              >
                {/* Day & Date */}
                <div className="w-24 sm:w-32">
                  <div className="text-sm sm:text-base font-bold text-white">
                    {idx === 0 ? 'Today' : day.day}
                  </div>
                  <div className="text-xs text-white/50">{day.date}</div>
                </div>

                {/* Condition Icon & Text */}
                <div className="flex items-center gap-2 flex-1 justify-center">
                  {day.icon ? (
                    <img
                      src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                      alt={day.condition}
                      className="w-10 h-10 object-contain"
                    />
                  ) : (
                    <span className="text-xl">🌤️</span>
                  )}
                  <span className="text-xs sm:text-sm text-white/80 font-medium capitalize hidden sm:inline-block">
                    {day.condition}
                  </span>
                </div>

                {/* Min & Max Temp */}
                <div className="flex items-center gap-2 w-28 sm:w-36 justify-end">
                  <span className="text-xs sm:text-sm font-semibold text-white/60">
                    {day.tempMin}{unit}
                  </span>
                  
                  {/* Visual Temperature Bar */}
                  <div className="w-12 sm:w-16 h-2 bg-white/10 rounded-full overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-sky-300 to-amber-400 rounded-full" />
                  </div>

                  <span className="text-xs sm:text-sm font-bold text-white">
                    {day.tempMax}{unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default ForecastView;
