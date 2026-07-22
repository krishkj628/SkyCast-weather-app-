import { History, X, Clock } from 'lucide-react';

const SearchHistory = ({ history, onSelectCity, onClear }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl sm:text-2xl font-medium text-ink flex items-center gap-2">
          <History className="w-5 h-5 text-mist" />
          Recent Searches
        </h2>
        <button
          onClick={onClear}
          className="text-sm font-medium text-mist hover:text-flare transition-colors flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded"
        >
          <X className="w-4 h-4" /> Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectCity(item.city_name)}
            className="flex items-center gap-2 bg-white border border-slate-200 hover:border-electric hover:bg-electric/5 rounded-full px-4 py-2 text-sm font-medium text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            <Clock className="w-3.5 h-3.5 text-mist" />
            {item.city_name}
            <span className="text-mist">{Math.round(item.temperature)}°</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;
