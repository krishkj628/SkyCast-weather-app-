import { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, onUseLocation, locationLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mist" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            aria-label="Search for a city"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 shadow-lg placeholder-mist text-ink focus:outline-none focus:ring-4 focus:ring-electric/40 transition-all"
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 sm:flex-none bg-ink hover:bg-ink/90 text-white font-semibold px-6 py-4 rounded-2xl transition-colors shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-electric/50"
          >
            Search
          </button>
          <button
            type="button"
            onClick={onUseLocation}
            disabled={locationLoading}
            title="Use my current location"
            aria-label="Use my current location"
            className="bg-white/95 hover:bg-white text-ink font-semibold px-5 py-4 rounded-2xl transition-colors shadow-lg disabled:opacity-60 focus:outline-none focus-visible:ring-4 focus-visible:ring-electric/50"
          >
            {locationLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
