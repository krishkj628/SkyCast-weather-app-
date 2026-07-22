import SearchBar from './SearchBar';

const Hero = ({ onSearch, onUseLocation, locationLoading }) => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-deep via-storm to-electric">
      {/* One orchestrated atmospheric moment instead of scattered decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-electric/30 rounded-full blur-3xl animate-pulse-slow" />
        <svg className="absolute bottom-0 left-0 w-full opacity-20" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,150 Q720,-50 1440,150" stroke="white" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-16 sm:pb-28">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-electric text-xs sm:text-sm font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            {today} — Live Conditions
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.1] mb-4 tracking-tight">
            Know the sky<br className="hidden sm:block" /> before you step out
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto mb-10">
            Search any city for live conditions and a 5-day forecast, pulled straight from the source.
          </p>

          <SearchBar onSearch={onSearch} onUseLocation={onUseLocation} locationLoading={locationLoading} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#F4F7FA" d="M0,24L120,28C240,32,480,40,720,38C960,36,1200,24,1320,18L1440,12L1440,60L0,60Z" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
