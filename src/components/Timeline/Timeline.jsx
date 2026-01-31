const timelineData = [
  {
    year: '2003',
    label: 'Hello World!',
    highlight: false,
  },
  {
    year: '2021',
    label: 'Chosen Enginnering',
    highlight: false,
  },
  {
    year: '2023',
    label: 'Joined Photography Club — found passion beyond code',
    highlight: false,
  },
  {
    year: '2025',
    label: 'Graduated — BTech in Mathematics & Computing',
    highlight: false,
  },
  {
    year: 'Jan 2025',
    label: 'Started corporate journey as SDE, Bengaluru',
    highlight: true,
  },
  {
    year: 'Today',
    label: 'Still building, still growing...',
    highlight: false,
    isCurrent: true,
  },
]

const Timeline = () => {
  return (
    <div className="relative py-6 overflow-x-auto">
      {/* Horizontal bar — spans full width */}
      <div className="absolute top-[58px] left-0 right-0 flex items-center">
        <div className="flex-1 h-[2px] bg-gray-200" />
        {/* Dashed fade-out */}
        <div
          className="w-28 h-[2px] shrink-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e5e7eb 5px, transparent 5px)',
            backgroundSize: '10px 2px',
            maskImage: 'linear-gradient(to right, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, black, transparent)',
          }}
        />
      </div>

      {/* Nodes — evenly distributed with min-width for spacing */}
      <div className="relative flex justify-between min-w-[900px]">
        {timelineData.map((item) => (
          <div
            key={item.year}
            className="flex flex-col items-center flex-1"
          >
            {/* Year label — sits above the bar */}
            <p
              className={`text-lg mb-3 whitespace-nowrap ${
                item.isCurrent
                  ? 'font-semibold italic text-gray-400'
                  : item.highlight
                    ? 'font-extrabold text-gray-900'
                    : 'font-extrabold text-gray-700'
              }`}
            >
              {item.year}
            </p>

            {/* Dot on the bar */}
            <div className="relative shrink-0 z-10 flex items-center justify-center">
              {item.isCurrent && (
                <span className="absolute w-6 h-6 rounded-full bg-gray-300 animate-ping opacity-40" />
              )}
              <div
                className={`w-3 h-3 rounded-full relative ${
                  item.isCurrent
                    ? 'bg-gray-500'
                    : item.highlight
                      ? 'bg-gray-900 ring-4 ring-gray-200'
                      : 'bg-gray-400'
                }`}
              />
            </div>

            {/* One-liner below the bar */}
            <p
              className={`text-xs leading-snug mt-4 text-center px-3 max-w-[160px] ${
                item.highlight
                  ? 'text-gray-900 font-medium'
                  : item.isCurrent
                    ? 'text-gray-400 italic'
                    : 'text-gray-500'
              }`}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
