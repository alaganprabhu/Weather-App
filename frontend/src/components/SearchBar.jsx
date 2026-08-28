import React, { useState } from 'react';
import { Search, Navigation, X, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, onUseLocation, isLocationLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-6 px-4">
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sky-300/70 group-focus-within:text-sky-400 transition-colors">
            <Search className="w-5 h-5" />
          </div>
          
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search city or location (e.g. Coimbatore, London, Tokyo)..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl glass-input text-sm text-white placeholder-white/40 focus:ring-2 focus:ring-sky-400/50 transition-all duration-300 shadow-lg"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Submit Button */}
        <button
          type="submit"
          className="px-5 py-3.5 rounded-2xl glass-button text-white text-sm font-semibold flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>Search</span>
        </button>

        {/* Use My Location Button */}
        <button
          type="button"
          onClick={onUseLocation}
          disabled={isLocationLoading}
          title="Use current geolocation"
          className="p-3.5 rounded-2xl glass-card text-sky-300 hover:text-white hover:bg-sky-500/20 border border-white/15 transition-all duration-300 shrink-0 cursor-pointer disabled:opacity-50"
        >
          {isLocationLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-sky-400" />
          ) : (
            <Navigation className="w-5 h-5" />
          )}
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
