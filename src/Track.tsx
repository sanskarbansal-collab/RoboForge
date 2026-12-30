import { useEffect, useRef, useState } from 'react'
import type { Point } from './engine'

function Wheel({ x, turn }: { x: number; turn: number }) {
  return (
    <g transform={`translate(${x},-38) rotate(${turn})`}>
      <circle r="36" fill="#29364f" stroke="#17243e" strokeWidth="4" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i}
          x="-4"
          y="-38"
          width="9"
          height="7"
          rx="2"
          fill="#142138"
          transform={'rotate(' + i * 22.5 + ')'}
        />
      ))}
      <circle r="27" fill="#617797" stroke="#121f34" strokeWidth="3" />
      <circle r="21" fill="#ffb31e" stroke="#192539" strokeWidth="3" />
      <circle r="9" fill="#eaf3fa" stroke="#263650" strokeWidth="3" />
      {Array.from({ length: 6 }, (_, i) => (
        <circle
          key={i}
          cy="-15"
          r="2.5"
          fill="#93501a"
          transform={'rotate(' + i * 60 + ')'}
        />
      ))}
    </g>
  )
}

function Rover({ travel }: { travel: number }) {
  return (
    <g
      stroke="#172841"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="-105"
        cy="2"
        rx="112"
        ry="9"
        stroke="none"
        fill="#213455"
        opacity=".24"
      />
      <path d="M-188 -73L-201 -136" fill="none" />
      <circle cx="-202" cy="-138" r="7.5" fill="#ff673e" />
      <rect x="-185" y="-100" width="62" height="32" rx="6" fill="#475c76" />
      <path
        d="M-174 -83v-25q0-26 28-21t36 36"
        fill="none"
        stroke="#e34225"
        strokeWidth="6"
      />
      <path
        d="M-156 -85v-20q0-21 22-15t23 35"
        fill="none"
        stroke="#1c4f88"
        strokeWidth="5"
      />
      <path d="M-130 -85l10-23h58l16 22" fill="#d5e6ed" />
      <path d="M-86 -93v-38h37v41" fill="#546988" />
      <rect x="-95" y="-120" width="55" height="18" rx="5" fill="#f59d13" />
      <rect x="-115" y="-172" width="108" height="62" rx="19" fill="#ffb81e" />
      <path
        d="M-105 -160q4-6 14-6h58"
        fill="none"
        stroke="#ffed8c"
        strokeWidth="5"
      />
      <rect x="-93" y="-158" width="90" height="41" rx="14" fill="#1f344b" />
      {[-70, -25].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-138" r="17" fill="#d8e5f0" strokeWidth="2" />
          <circle cx={x + 2} cy="-138" r="11" fill="#102741" strokeWidth="2" />
          <circle cx={x + 5} cy="-142" r="4" fill="#fff" stroke="none" />
          <circle cx={x - 1} cy="-133" r="2" fill="#59d8f9" stroke="none" />
        </g>
      ))}
      <path d="M-107 -143h7m-7 9h7" strokeWidth="3" />
      <path
        d="M-204 -78l18-13h153l20 17v24l-22 15h-146l-23-17z"
        fill="#ffb71c"
      />
      <path d="M-197 -62h176l-6 12h-157z" fill="#f4860a" stroke="none" />
      <path d="M-187 -84h150" stroke="#fff1a8" strokeWidth="5" />
      <rect x="-215" y="-73" width="19" height="23" rx="5" fill="#f75f37" />
      <rect x="-22" y="-75" width="21" height="24" rx="5" fill="#e3f0ff" />
      <rect
        x="-131"
        y="-74"
        width="43"
        height="17"
        rx="4"
        fill="#293950"
        strokeWidth="2"
      />
      {[-121, -110, -99].map((x) => (
        <path d={'M' + x + ' -69v7'} key={x} stroke="#71e9af" strokeWidth="5" />
      ))}
      <Wheel x={-167} turn={((travel / 38) * 180) / Math.PI} />
      <Wheel x={-52} turn={((travel / 38) * 180) / Math.PI} />
    </g>
  )
}
function Pine({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <rect x="-6" y="-39" width="12" height="43" rx="3" fill="#735a41" />
      <path
        d="M0 -144L-34 -82h14l-24 40h13l-15 22q45 14 92 0l-15-22h13L20 -82h14Z"
        fill="#388975"
      />
      <path d="M0 -144L-34 -82h14l-24 40h13l-15 22q23 5 46 4Z" fill="#50a87c" />
    </g>
  )
}
function Cloud({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${k})`}
      fill="#fff"
      opacity=".89"
      d="M0 0a24 24 0 0 1 23-21 29 29 0 0 1 44-23c22-57 97-41 99 9a35 35 0 0 1 44 20A22 22 0 0 1 230 0Z"
    />
  )
}

function Field({ h }: { h: number }) {
  const ground = h - 108
  return (
    <g>
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#a5dcfd" />
          <stop offset=".67" stopColor="#e1f6ff" />
        </linearGradient>
        <pattern
          id="brick"
          width="66"
          height="42"
          patternUnits="userSpaceOnUse"
        >
          <rect width="66" height="42" fill="#ffd6b5" />
          <path fill="#d96a44" d="M1 1h63v18H1zM0 22h31v18H0zm34 0h32v18H34z" />
          <path stroke="#ea8c5a" strokeWidth="3" d="M2 3h61M0 24h30m6 0h30" />
        </pattern>
        <pattern
          id="zone"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <rect width="15" height="15" fill="#9cef79" />
          <rect width="7.5" height="15" fill="#49c77f" />
        </pattern>
      </defs>
      <rect width="1000" height={h} fill="url(#sky)" />
      <circle cx="804" cy={ground * 0.3} r="54" fill="#ffedaa" opacity=".42" />
      <circle cx="804" cy={ground * 0.3} r="41" fill="#ffdb72" />
      <Cloud x={80} y={ground * 0.33} k={0.79} />
      <Cloud x={435} y={ground * 0.21} k={0.58} />
      <Cloud x={822} y={ground * 0.39} k={0.95} />
      <g transform={'translate(0 ' + ground + ')'}>
        <path
          d="M0 -170L90 -247Q110 -260 125 -248L190 -210L307 -305Q323 -318 340 -302L510 -165L650 -236Q666 -247 682 -231L840 -160L985 -260L1000 -250V0H0Z"
          fill="#a9d7e5"
        />
        <path
          d="M230 -242L307 -305Q323 -318 340 -302L400 -254L342 -271L325 -253L290 -273Z"
          fill="#e7f7f9"
        />
        <path
          d="M0 -128Q161 -227 372 -143T711 -164Q862 -237 1000 -158V0H0Z"
          fill="#82c6be"
        />
        <path
          d="M0 -100Q130 -146 330 -103T671 -119Q810 -169 1000 -109V0H0Z"
          fill="#9dd576"
        />
        {[
          [3, 1.6],
          [61, 1.15],
          [127, 0.84],
          [606, 0.72],
          [654, 1.0],
          [698, 0.55],
          [974, 1.5],
        ].map(([x, size]) => (
          <Pine key={x} x={x} y={-37} size={size} />
        ))}
        <path d="M0 -40Q232 -99 476 -58T1000 -74V5H0Z" fill="#70bd67" />
        <path d="M0 -19Q252 -48 550 -21T1000 -35V6H0Z" fill="#a8da5c" />
        {Array.from({ length: 23 }, (_, i) => (
          <g
            key={i}
            transform={
              'translate(' +
              ((i * 257 + 29) % 1000) +
              ' ' +
              (-8 - (i % 4) * 7) +
              ')'
            }
          >
            <path
              d="M-5 -6l5 6 2-9 2 8 6-4"
              stroke="#6eb342"
              strokeWidth="2.7"
              fill="none"
              strokeLinecap="round"
            />
            {i % 3 === 0 && <circle r="3" cx="6" cy="-12" fill="#fff7bf" />}
          </g>
        ))}
        <rect width="1000" height="109" fill="#68778d" />
        <path d="M0 3H1000" stroke="#465675" strokeWidth="6" />
        <path
          d="M0 30H1000"
          stroke="#d9e2e7"
          strokeWidth="5"
          strokeDasharray="36 28"
        />
        <rect y="55" width="1000" height="54" fill="#f7f8fb" />
        <path d="M0 55H1000" stroke="#37455d" strokeWidth="3" />
        {Array.from({ length: 31 }, (_, i) => (
          <g key={i} transform={'translate(' + (912 - 28.5 * i) + ' 55)'}>
            <path
              d={i % 2 ? 'M0 0v8' : 'M0 0v15'}
              stroke="#606c85"
              strokeWidth="1.6"
            />
            {i % 2 === 0 && (
              <text
                textAnchor="middle"
                y="38"
                fontSize="17"
                fontWeight="600"
                fill="#34455f"
              >
                {i * 5}
              </text>
            )}
          </g>
        ))}
        <text x="954" y="93" fontSize="17" fill="#51627a">
          cm
        </text>
        <rect x="769.5" y="-9" width="57" height="64" fill="url(#zone)" />
        <rect
          x="769.5"
          y="-122"
          width="57"
          height="122"
          fill="#67fc90"
          opacity=".38"
        />
        <path
          d="M769.5 55V-150m57 205V-150"
          fill="none"
          stroke="#107349"
          strokeWidth="3"
          strokeDasharray="7 5"
        />
        <rect
          x="912"
          y="-196"
          width="88"
          height="196"
          fill="url(#brick)"
          stroke="#973e29"
          strokeWidth="3"
        />
        <rect
          x="906"
          y="-208"
          width="104"
          height="16"
          rx="3"
          fill="#ed8a5b"
          stroke="#973e29"
          strokeWidth="3"
        />
        <path d="M912 -191V-1" stroke="#a14329" strokeWidth="2" />
      </g>
    </g>
  )
}
export function Track({
  point,
  start,
  invalid,
}: {
  point: Point
  start: number
  invalid: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [h, setH] = useState(600)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width) setH(Math.max(484, (1000 * height) / width))
    })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  const x = 912 - point.gap * 5.7
  const moving = point.left + point.right > 0
  return (
    <div ref={ref} className="landscape">
      <svg
        viewBox={'0 0 1000 ' + h}
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        role="img"
        aria-label={
          'Rover ' +
          point.gap.toFixed(1) +
          ' cm from the wall. The front must stop in the striped zone.'
        }
      >
        <Field h={h} />
        <g transform={'translate(0 ' + (h - 108) + ')'}>
          {!invalid && point.gap > 8 && (
            <g
              stroke="#1464ab"
              fill="none"
              strokeWidth="3.6"
              strokeLinecap="round"
            >
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M${x + 8 + i * 12} ${-147 - i * 7}q${9 + i * 5} ${9 + i * 7} 0 ${18 + i * 14}`}
                  opacity={moving ? 1 : 0.74 - i * 0.13}
                />
              ))}
            </g>
          )}
          <g transform={'translate(' + x + ' 0)'}>
            <Rover travel={(start - point.gap) * 5.7} />
          </g>
          <g transform="translate(798 -226)">
            <path
              d="M-52 0h104q10 0 10 10v24q0 10-10 10H9L0 56l-9-12h-43q-10 0-10-10V10Q-62 0-52 0"
              fill="#076c45"
            />
            <text
              fill="white"
              textAnchor="middle"
              fontSize="18"
              fontWeight="750"
              y="29"
            >
              Stop zone
            </text>
          </g>
          {point.gap > 43 && (
            <g stroke="#314769" strokeWidth="2" fill="none">
              <path
                d={'M' + x + ' -195V-282M912 -214V-282M' + x + ' -272H912'}
                strokeDasharray="6 5"
              />
              <path
                d={'M' + (x + 11) + ' -278l-11 6 11 6M901 -278l11 6-11 6'}
                strokeWidth="3"
              />
            </g>
          )}
          <g
            transform={`translate(${point.gap > 43 ? (912 + x) / 2 : x - 140} -272)`}
          >
            <rect
              x="-56"
              y="-21"
              width="112"
              height="42"
              rx="10"
              fill="white"
              stroke="#283e61"
              strokeWidth="2.5"
            />
            <text
              textAnchor="middle"
              fontSize="21"
              fontWeight="750"
              fill="#202e52"
              y="7"
            >
              {Number(point.gap.toFixed(1))} cm
            </text>
          </g>
        </g>
      </svg>
    </div>
  )
}
