// Maps an OpenWeatherMap condition to a Tailwind gradient — not wired up by
// default (the hero keeps a fixed brand gradient), but ready if you want a
// background that shifts with the current condition. See the README.
export const getBackgroundGradient = (condition) => {
  const gradients = {
    Clear: 'from-electric via-sky-400 to-deep',
    Clouds: 'from-slate-400 via-slate-500 to-deep',
    Rain: 'from-deep via-slate-700 to-ink',
    Drizzle: 'from-slate-500 via-deep to-slate-700',
    Thunderstorm: 'from-ink via-storm to-deep',
    Snow: 'from-sky-100 via-electric/50 to-sky-300',
    Mist: 'from-slate-300 via-mist to-slate-500',
    Fog: 'from-slate-300 via-mist to-slate-500',
    Haze: 'from-flare/60 via-orange-300 to-flare',
  };
  return gradients[condition] || 'from-deep via-storm to-electric';
};

export const formatDayName = (dateStr, index) => {
  if (index === 0) return 'Today';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
};

// OpenWeatherMap's sunrise/sunset are UTC unix timestamps; `timezoneOffset`
// (seconds) shifts them to the city's local time.
export const formatTime = (unixTimestamp, timezoneOffset = 0) => {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
};

export const getWeatherIconUrl = (icon) => {
  return `https://openweathermap.org/img/wn/${icon}@4x.png`;
};
