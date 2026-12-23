import React from 'react';
import { CloudSun, MapPin, Sparkles } from 'lucide-react';

const Navbar = ({ units, setUnits, onQuickCitySelect }) => {
  const quickCities = ['Coimbatore', 'London', 'New York', 'Tokyo', 'Paris'];

  return (
    <header className="w-full glass-panel sticky top-0 z-50 border-b border-white/10 px-4 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onQuickCitySelect('Coimbatore')}>
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform duration-300">
            <CloudSun className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent">
              SkyPulse Weather 
              <div className='text-sm mr-0 mb-1'>
              By Thamizh
              </div>
            </h1>
            <p className="text-xs text-sky-200/60 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-sky-400" /> Real-Time Weather Intelligence
            </p>
          </div>
        </div>

        {/* Quick Location Chips */}
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-xs text-white/50 font-medium mr-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-sky-400" /> Popular:
          </span>
          {quickCities.map((city) => (
            <button
              key={city}
              onClick={() => onQuickCitySelect(city)}
              className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 hover:border-sky-400/40 transition-all duration-200"
            >
              {city}
            </button>
          ))}
        </div>

        {/* Temperature Unit Switcher */}
        <div className="flex items-center gap-3">
          <div className="glass-card p-1 rounded-xl flex items-center border border-white/10">
            <button
              onClick={() => setUnits('metric')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                units === 'metric'
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              °C (Celsius)
            </button>
            <button
              onClick={() => setUnits('imperial')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                units === 'imperial'
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              °F (Fahrenheit)
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
