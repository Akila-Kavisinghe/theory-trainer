/**
 * CircleOfFifths Component
 *
 * Visual representation of the Circle of Fifths showing the 12 standard major keys.
 * Highlights the current key if provided.
 */

interface CircleOfFifthsProps {
  currentKey?: string;
}

export function CircleOfFifths({ currentKey }: CircleOfFifthsProps) {
  // 12 standard keys in circle order (clockwise from C)
  const keys = [
    { name: 'C', angle: -90, sharps: 0 },
    { name: 'G', angle: -60, sharps: 1 },
    { name: 'D', angle: -30, sharps: 2 },
    { name: 'A', angle: 0, sharps: 3 },
    { name: 'E', angle: 30, sharps: 4 },
    { name: 'B', angle: 60, sharps: 5 },
    { name: 'F#', angle: 90, sharps: 6 },
    { name: 'Db', angle: 120, flats: 5 },
    { name: 'Ab', angle: 150, flats: 4 },
    { name: 'Eb', angle: 180, flats: 3 },
    { name: 'Bb', angle: -150, flats: 2 },
    { name: 'F', angle: -120, flats: 1 },
  ];

  const centerX = 150;
  const centerY = 150;
  const radius = 100;

  return (
    <div className="circle-of-fifths-container">
      <svg
        width="300"
        height="300"
        viewBox="0 0 300 300"
        className="circle-of-fifths-svg"
      >
        {/* Background circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="#e0e0e0"
          strokeWidth="2"
        />

        {/* Center labels */}
        <text
          x={centerX}
          y={centerY - 10}
          textAnchor="middle"
          className="circle-center-text"
          fontSize="14"
          fontWeight="600"
          fill="#667eea"
        >
          Circle of
        </text>
        <text
          x={centerX}
          y={centerY + 10}
          textAnchor="middle"
          className="circle-center-text"
          fontSize="14"
          fontWeight="600"
          fill="#667eea"
        >
          Fifths
        </text>

        {/* Direction arrows and labels */}
        <text
          x={centerX + radius + 30}
          y={centerY - 5}
          textAnchor="middle"
          fontSize="11"
          fill="#666"
          fontWeight="500"
        >
          Sharps →
        </text>
        <text
          x={centerX - radius - 30}
          y={centerY - 5}
          textAnchor="middle"
          fontSize="11"
          fill="#666"
          fontWeight="500"
        >
          ← Flats
        </text>

        {/* Key labels around the circle */}
        {keys.map((key) => {
          const angleRad = (key.angle * Math.PI) / 180;
          const x = centerX + radius * Math.cos(angleRad);
          const y = centerY + radius * Math.sin(angleRad);

          const isHighlighted = currentKey === key.name;

          return (
            <g key={key.name}>
              {/* Highlight circle for current key */}
              {isHighlighted && (
                <circle
                  cx={x}
                  cy={y}
                  r="22"
                  fill="#667eea"
                  opacity="0.2"
                  className="key-highlight"
                />
              )}

              {/* Key background circle */}
              <circle
                cx={x}
                cy={y}
                r="18"
                fill={isHighlighted ? '#667eea' : 'white'}
                stroke={isHighlighted ? '#667eea' : '#999'}
                strokeWidth={isHighlighted ? '2.5' : '1.5'}
                className="key-circle"
              />

              {/* Key name */}
              <text
                x={x}
                y={y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight={isHighlighted ? '700' : '600'}
                fill={isHighlighted ? 'white' : '#333'}
                className="key-label"
              >
                {key.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="circle-legend">
        <div className="circle-legend-item">
          <span className="circle-legend-dot sharp-dot"></span>
          <span>Sharp keys (clockwise)</span>
        </div>
        <div className="circle-legend-item">
          <span className="circle-legend-dot flat-dot"></span>
          <span>Flat keys (counterclockwise)</span>
        </div>
      </div>
    </div>
  );
}
