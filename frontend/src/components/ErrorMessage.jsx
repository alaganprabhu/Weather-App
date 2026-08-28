import React from 'react';
import { AlertTriangle, RefreshCw, Server, Search } from 'lucide-react';

const ErrorMessage = ({ message, onRetry, onDefaultSearch }) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 my-8">
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-red-500/30 bg-gradient-to-b from-red-950/20 to-slate-900/60 shadow-2xl relative overflow-hidden text-center">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex p-3 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-400 mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h3 className="text-xl font-bold text-white mb-2">Weather Data Unavailable</h3>
        
        <p className="text-sm text-red-200/90 font-medium max-w-md mx-auto mb-6 bg-red-500/10 p-3 rounded-xl border border-red-500/20">
          {message || 'Unable to retrieve weather details at this time.'}
        </p>

        {/* Helpful Suggestions */}
        <div className="text-left glass-card p-4 rounded-2xl border border-white/10 mb-6 max-w-md mx-auto space-y-2 text-xs text-white/70">
          <div className="font-semibold text-white/90 mb-1 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-sky-400" /> Troubleshooting checklist:
          </div>
          <p>• Verify the spelling of the city name (e.g. "Coimbatore", "London").</p>
          <p>• Ensure the Express backend server is running on <code className="bg-white/10 px-1 py-0.5 rounded text-sky-300">http://localhost:5000</code>.</p>
          <p>• If using location services, grant location permission in your browser.</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-5 py-2.5 rounded-xl glass-button text-white text-xs font-semibold flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-sky-300" /> Try Again
            </button>
          )}

          {onDefaultSearch && (
            <button
              onClick={onDefaultSearch}
              className="px-5 py-2.5 rounded-xl glass-card text-white text-xs font-semibold hover:bg-white/15 border border-white/15 flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-sky-400" /> Search Coimbatore
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default ErrorMessage;
