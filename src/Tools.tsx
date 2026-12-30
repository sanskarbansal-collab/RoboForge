const icons = {
  track: 'M5 20v-17m0 1c6-5 8 5 15 0v10c-7 5-9-5-15 0',
  wire: 'M6 3a3 3 0 1 0 .1 0 M18 15a3 3 0 1 0 .1 0M9 6h8a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8',
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  play: 'M6 4L19 12L6 20Z',
  pause: 'M8 5V19M16 5V19',
  reset: 'M4 10a8 8 0 1 1 2 8M4 4v6h6',
  upload: 'M12 16V3M7 8l5-5 5 5M4 15v5h16v-5',
  book: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  stop: 'M5 5h14v14H5Z',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  check: 'M4 12l5 5L20 6',
  close: 'M6 6l12 12M6 18L18 6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  download: 'M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5',
  ruler: 'M3 7h18v10H3zM7 7v4m5-4v6m5-6v4',
  speed: 'M3 18a10 10 0 1 1 18 0M12 14l5-6M10 15a2 2 0 1 1 4 0 2 2 0 0 1 -4 0',
  back: 'M19 12H5m7-7-7 7 7 7',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  target: 'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9M17 3v4h4',
  light: 'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
}
export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof icons
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === 'play' || name === 'stop' ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={name === 'pause' ? 4 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  )
}
export function Mark() {
  return (
    <svg width="42" height="40" viewBox="0 0 42 40" aria-hidden="true">
      <path d="M21 11V4" stroke="white" strokeWidth="3" />
      <circle cx="21" cy="4" r="3.5" fill="#ffcf42" />
      <rect x="0" y="17" width="42" height="12" rx="4" fill="#ffce44" />
      <rect x="4" y="9" width="34" height="27" rx="9" fill="white" />
      <rect x="8" y="15" width="26" height="15" rx="6" fill="#232259" />
      <path
        d="M15 21v3m12-3v3"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Circuit({
  wire,
  change,
}: {
  wire: string
  change: (s: string) => void
}) {
  const good = wire === 'D10'
  const ports = ['D9', 'D10', 'D5', 'D6']
  const labels = [
    'Send a sound',
    'Listen for echo',
    'Left wheel',
    'Right wheel',
  ]
  const colors = ['#3f67df', good ? '#029476' : '#cf3f42', '#c9770e', '#8557cb']
  return (
    <div className="toolview">
      <h2>Connect the distance sensor</h2>
      <p>
        The sensor sends a sound and listens for the echo. Pick a pin for the
        echo wire.
      </p>
      <div className="breadboard">
        <svg
          viewBox="0 0 620 280"
          role="img"
          aria-label={'Echo connected to ' + wire}
        >
          <rect
            x="366"
            y="10"
            width="234"
            height="257"
            rx="16"
            fill="#156b80"
            stroke="#125268"
            strokeWidth="3"
          />
          <text
            x="482"
            y="46"
            fontSize="20"
            fontWeight="700"
            textAnchor="middle"
            fill="white"
          >
            Arduino Uno
          </text>
          <rect x="480" y="80" width="60" height="112" rx="4" fill="#153142" />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={'M471 ' + (87 + i * 12) + 'h10m58 0h10'}
              stroke="#d4dce7"
              strokeWidth="6"
            />
          ))}
          <rect x="516" y="207" width="48" height="8" rx="3" fill="#6de1b6" />
          <circle cx="581" cy="246" r="7" fill="#fff" />
          {ports.map((pin, i) => {
            const y = 77 + 46 * i
            const to = i === 1 ? ports.indexOf(wire) : i
            return (
              <g key={pin}>
                <rect
                  x="18"
                  y={y - 19}
                  width="186"
                  height="38"
                  rx="7"
                  fill="white"
                  stroke="#c1c9d9"
                  strokeWidth="1.5"
                />
                <text
                  x="32"
                  y={y + 6}
                  fontSize="17"
                  fontWeight="600"
                  fill="#2b3651"
                >
                  {labels[i]}
                </text>
                <text
                  x="401"
                  y={y + 6}
                  fontSize="17"
                  fontWeight="650"
                  fill="#fff"
                >
                  {pin}
                </text>
                {to >= 0 && (
                  <path
                    d={`M204 ${y}H${i === 1 ? 284 : 329}V${77 + to * 46}H382`}
                    fill="none"
                    strokeWidth="5"
                    stroke={colors[i]}
                    strokeLinejoin="round"
                  />
                )}
                <circle cx="203" cy={y} r="6" fill={colors[i]} />
                <circle
                  cx="382"
                  cy={y}
                  r="7"
                  stroke="#fff"
                  strokeWidth="2"
                  fill={i === 1 && !good ? '#2c3447' : colors[i]}
                />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="picks" role="group" aria-label="Echo pin">
        {['D10', 'D5', 'D6', 'Off'].map((p) => (
          <button aria-pressed={p === wire} key={p} onClick={() => change(p)}>
            {p === 'Off' ? 'Disconnect' : p}
          </button>
        ))}
      </div>
      <p className={good ? 'success' : 'problem'} role="status">
        {good
          ? 'Connected. D10 listens for the echo.'
          : wire === 'Off'
            ? 'The sensor is unplugged. Choose D10 to reconnect.'
            : wire + ' already controls a wheel. Choose D10 for the echo.'}
      </p>
    </div>
  )
}
