import { Loader2 } from 'lucide-react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Loader2 className="w-10 h-10 text-electric animate-spin mb-3" />
      <p className="text-mist font-medium">Fetching latest weather data...</p>
    </div>
  );
};

export default Loader;
