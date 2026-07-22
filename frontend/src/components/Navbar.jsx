import { CloudSun, Thermometer } from 'lucide-react';

const Navbar = ({ units, onToggleUnits }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-deep to-storm p-2 rounded-xl">
              <CloudSun className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-semibold text-lg text-ink tracking-tight">SkyCast</span>
          </div>

          <button
            onClick={onToggleUnits}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 transition-colors px-4 py-2 rounded-full text-sm font-semibold text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            <Thermometer className="w-4 h-4" />
            {units === 'metric' ? '°C' : '°F'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
