const NumberRow = ({ count }) => (
  <div className="flex items-center gap-4 sm:gap-6 mt-2">

    {/* LEFT 1–9 */}
    <div className="flex gap-1 sm:gap-2 whitespace-nowrap">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="w-8 min-w-8 h-4 flex items-center justify-center text-[10px] sm:text-xs text-gray-300"
        >
          {i + 1}
        </div>
      ))}
    </div>

    {/* RIGHT 10–18 */}
    <div className="flex gap-1 sm:gap-2 whitespace-nowrap">
      {Array.from({ length: count - 9 }, (_, i) => (
        <div
          key={i}
          className="w-8 min-w-8 h-4 flex items-center justify-center text-[10px] sm:text-xs text-gray-300"
        >
          {i + 10}
        </div>
      ))}
    </div>

  </div>
);

export default NumberRow;