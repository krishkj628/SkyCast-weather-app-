import { getWeatherIconUrl, formatDayName } from '../utils/weatherHelpers';

const Forecast = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
      <h2 className="font-display text-xl sm:text-2xl font-medium text-ink mb-4">5-Day Forecast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.map((day, index) => (
          <div
            key={day.date}
            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <p className="text-sm font-semibold text-ink mb-2">{formatDayName(day.date, index)}</p>
            <img
              src={getWeatherIconUrl(day.icon)}
              alt={day.description}
              className="w-14 h-14 mx-auto"
            />
            <p className="text-xs text-mist capitalize mb-2 truncate">{day.description}</p>
            <div className="flex items-center justify-center gap-2">
              <span className="font-semibold text-ink">{day.tempMax}°</span>
              <span className="text-mist">{day.tempMin}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
