import React from 'react';
import { Sun } from 'lucide-react';

const Loading = ({ message = 'Fetching real-time weather data...' }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-8 flex flex-col items-center justify-center min-h-[350px]">
      <div className="glass-panel p-10 rounded-3xl border border-white/10 flex flex-col items-center text-center shadow-2xl relative overflow-hidden max-w-md w-full">
        
        {/* Animated Sun Spinner */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-sky-400/20 blur-xl animate-pulse" />
          <div className="p-4 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-xl shadow-sky-500/30">
            <Sun className="w-10 h-10 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">Syncing SkyPulse Weather</h3>
        <p className="text-xs text-sky-200/70 font-medium animate-pulse">{message}</p>

        {/* Skeleton pulse bar */}
        <div className="w-48 h-1.5 bg-white/10 rounded-full mt-6 overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-sky-400 to-indigo-500 w-1/2 animate-[shimmer_1.5s_infinite]" />
        </div>
      </div>
    </div>
  );
};

export default Loading;
