// The signature visual element: shows exactly where the current temperature
// sits between today's low and high, instead of just listing three numbers.
const TempRangeBar = ({ min, max, current, unitSymbol }) => {
  const span = Math.max(max - min, 1);
  const percent = Math.min(100, Math.max(0, ((current - min) / span) * 100));

  return (
    <div className="w-full max-w-xs">
      <div className="relative h-2 rounded-full bg-gradient-to-r from-electric to-flare">
        <div
          className="absolute top-1/2 w-3.5 h-3.5 bg-white border-2 border-ink rounded-full shadow -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${percent}%` }}
          title={`Now: ${current}${unitSymbol}`}
        />
      </div>
      <div className="flex justify-between mt-1.5 text-xs font-medium text-mist">
        <span>{min}{unitSymbol} low</span>
        <span>{max}{unitSymbol} high</span>
      </div>
    </div>
  );
};

export default TempRangeBar;
