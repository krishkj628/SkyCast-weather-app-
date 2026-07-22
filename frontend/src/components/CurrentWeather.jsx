import { Thermometer, Droplets, Wind, Gauge, Sunrise, Sunset, MapPin } from 'lucide-react';
import { getWeatherIconUrl, formatTime } from '../utils/weatherHelpers';
import TempRangeBar from './TempRangeBar';

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
    <div className="bg-electric/10 p-2.5 rounded-xl shrink-0">
      <Icon className="w-5 h-5 text-deep" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-mist font-medium">{label}</p>
      <p className="text-sm sm:text-base font-semibold text-ink truncate">{value}</p>
    </div>
  </div>
);

const CurrentWeather = ({ data, units }) => {
  if (!data) return null;

  const unitSymbol = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="max-w-5xl mx-auto -mt-14 sm:-mt-16 relative z-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-1.5 text-mist mb-1">
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="text-sm font-medium">{data.city}, {data.country}</span>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={getWeatherIconUrl(data.icon)}
                alt={data.description}
                className="w-20 h-20 sm:w-24 sm:h-24 -my-2 drop-shadow-lg shrink-0"
              />
              <div className="flex items-start">
                <span className="font-display text-6xl sm:text-7xl font-medium text-ink leading-none">{data.temperature}</span>
                <span className="text-2xl sm:text-3xl font-semibold text-mist mt-1">{unitSymbol}</span>
              </div>
            </div>
            <p className="text-mist font-medium capitalize mb-4">{data.description}</p>
            <TempRangeBar min={data.tempMin} max={data.tempMax} current={data.temperature} unitSymbol={unitSymbol} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto lg:min-w-[440px]">
            <StatCard icon={Thermometer} label="Feels Like" value={`${data.feelsLike}${unitSymbol}`} />
            <StatCard icon={Droplets} label="Humidity" value={`${data.humidity}%`} />
            <StatCard icon={Wind} label="Wind" value={`${data.windSpeed} ${speedUnit}`} />
            <StatCard icon={Gauge} label="Pressure" value={`${data.pressure} hPa`} />
            <StatCard icon={Sunrise} label="Sunrise" value={formatTime(data.sunrise, data.timezone)} />
            <StatCard icon={Sunset} label="Sunset" value={formatTime(data.sunset, data.timezone)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
