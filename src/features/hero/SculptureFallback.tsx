export function SculptureFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      role="img"
      aria-label="Abstract generative geometric sculpture in electric coral, digital lavender, and acid lime"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-[88%] w-[88%] max-w-[400px] animate-float-slow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="sculptCore" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#D8FF64" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#FF604A" stopOpacity="0.92" />
            <stop offset="72%" stopColor="#A78BFA" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#171326" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="sculptRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF604A" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#D8FF64" />
          </linearGradient>
        </defs>

        {/* Outer orbital ring */}
        <circle
          cx="210"
          cy="210"
          r="176"
          stroke="url(#sculptRing)"
          strokeWidth="1.25"
          strokeDasharray="6 8"
          strokeOpacity="0.65"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="156"
          ry="74"
          transform="rotate(-28 210 210)"
          stroke="#A78BFA"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="156"
          ry="74"
          transform="rotate(34 210 210)"
          stroke="#FF604A"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />

        {/* Twisted manifold crystal body */}
        <path
          d="M210 72C264 72 328 118 330 184C332 252 274 338 206 342C138 346 84 282 88 214C92 146 156 72 210 72Z"
          fill="url(#sculptCore)"
          fillOpacity="0.9"
        />
        <path
          d="M210 108C252 108 294 148 286 206C278 264 234 306 192 298C150 290 120 246 130 192C140 138 168 108 210 108Z"
          stroke="#F8F4EC"
          strokeOpacity="0.4"
          strokeWidth="1.25"
        />

        {/* Orbiting coordinate nodes */}
        <circle cx="348" cy="144" r="9" fill="#D8FF64" />
        <circle cx="82" cy="272" r="7" fill="#FF604A" />
        <circle cx="294" cy="342" r="6" fill="#A78BFA" />
      </svg>
    </div>
  );
}
