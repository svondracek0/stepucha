import './HeroLandscape.css';

type HeroLandscapeProps = {
  className?: string;
};

function SpokedWheel({ cx, cy, r = 21 }: { cx: number; cy: number; r?: number }) {
  return (
    <g className="hl-wheel">
      <circle cx={cx} cy={cy} r={r} className="hl-wheel__tyre" />
      <g className="hl-wheel__spokes">
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} />
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} />
        <line x1={cx - r * 0.7} y1={cy - r * 0.7} x2={cx + r * 0.7} y2={cy + r * 0.7} />
        <line x1={cx - r * 0.7} y1={cy + r * 0.7} x2={cx + r * 0.7} y2={cy - r * 0.7} />
      </g>
      <circle cx={cx} cy={cy} r="2.4" className="hl-wheel__hub" />
    </g>
  );
}

/**
 * Minimalist vintage screenprint illustration inspired by the wedding poster,
 * with KČT tourist blue replacing orange/terracotta:
 * - A gentle olive-green hill with a blue-and-white chapel at the summit
 * - Two separate paths bordered in blue climbing the left slope (Bride & Groom on individual blue bikes)
 * - One path descending the right slope (Newlyweds riding together on a blue tandem)
 */
export function HeroLandscape({ className = '' }: HeroLandscapeProps) {
  return (
    <svg
      className={`hero-landscape ${className}`}
      viewBox="0 0 1000 500"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="hl-hill-clip">
          <path d="M 40 385 C 210 310, 355 212, 442 194 L 558 194 C 645 212, 790 310, 960 385 L 960 475 L 40 475 Z" />
        </clipPath>
      </defs>

      {/* =====================================================================
          1. LITTLE BLUE & WHITE CHAPEL AT THE SUMMIT
         ===================================================================== */}
      <g className="hero-landscape__chapel">
        {/* Steeple cross */}
        <line x1="468" y1="34" x2="468" y2="54" stroke="#1d4e73" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="461" y1="41" x2="475" y2="41" stroke="#1d4e73" strokeWidth="2.2" strokeLinecap="round" />

        {/* Bell tower spire roof */}
        <polygon
          points="468,52 448,92 484,92"
          fill="#296fa0"
          stroke="#1d4e73"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Spire right shadow facet */}
        <polygon
          points="468,52 484,92 491,90"
          fill="#1d4e73"
          stroke="#163b57"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Bell tower body (front cream wall + right shaded side) */}
        <rect
          x="451"
          y="92"
          width="31"
          height="42"
          fill="#faf0d9"
          stroke="#1d4e73"
          strokeWidth="1.6"
        />
        <polygon
          points="482,92 490,90 490,132 482,134"
          fill="#24628e"
          stroke="#1d4e73"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Tower belfry arched openings */}
        <path d="M 461 114 V 102 A 5.5 5.5 0 0 1 472 102 V 114 Z" fill="#296fa0" />
        <path d="M 484.5 113 V 102 A 2 2 0 0 1 488 102 V 113 Z" fill="#142838" />

        {/* Nave pitched roof (KČT blue) */}
        <polygon
          points="488,116 560,126 572,150 496,150"
          fill="#296fa0"
          stroke="#1d4e73"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Nave side wall (blue with 3 dark arched windows) */}
        <rect
          x="496"
          y="150"
          width="72"
          height="46"
          fill="#347cae"
          stroke="#1d4e73"
          strokeWidth="1.6"
        />
        <path d="M 510 179 V 162 A 4 4 0 0 1 518 162 V 179 Z" fill="#142838" />
        <path d="M 529 179 V 162 A 4 4 0 0 1 537 162 V 179 Z" fill="#142838" />
        <path d="M 548 179 V 162 A 4 4 0 0 1 556 162 V 179 Z" fill="#142838" />

        {/* Front gable wall (cream white) */}
        <polygon
          points="466,122 434,152 434,196 496,196 496,152"
          fill="#faf0d9"
          stroke="#1d4e73"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Front gable blue eaves trim */}
        <polyline
          points="428,155 466,119 501,154"
          fill="none"
          stroke="#296fa0"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="428,155 466,119 501,154"
          fill="none"
          stroke="#1d4e73"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rose window & arched portal door */}
        <circle cx="465" cy="147" r="5.5" fill="#296fa0" stroke="#1d4e73" strokeWidth="1.2" />
        <path
          d="M 455 196 V 172 A 10 10 0 0 1 475 172 V 196 Z"
          fill="#296fa0"
          stroke="#1d4e73"
          strokeWidth="1.4"
        />
      </g>

      {/* =====================================================================
          2. OLIVE-SAGE HILL & BLUE-BORDERED PATHS
         ===================================================================== */}
      <g clipPath="url(#hl-hill-clip)">
        {/* Base olive-green hill */}
        <rect x="40" y="190" width="920" height="290" fill="#a5a058" />

        {/* Left path 1 (upper – Groom's climb) */}
        <path
          d="M 28 398 C 190 326, 338 244, 444 194 L 456 194 C 356 248, 212 338, 28 424 Z"
          fill="#f6ebd2"
          stroke="#296fa0"
          strokeWidth="2.6"
        />

        {/* Left path 2 (lower – Bride's climb) */}
        <path
          d="M 28 440 C 208 362, 358 258, 458 194 L 472 194 C 384 264, 240 382, 28 470 Z"
          fill="#f6ebd2"
          stroke="#296fa0"
          strokeWidth="2.6"
        />

        {/* Right path (Newlyweds' tandem descent) */}
        <path
          d="M 526 194 C 626 254, 774 352, 972 426 L 972 456 C 760 374, 608 262, 514 194 Z"
          fill="#f6ebd2"
          stroke="#296fa0"
          strokeWidth="2.6"
        />
      </g>

      {/* Subtle hill contour outline */}
      <path
        d="M 40 385 C 210 310, 355 212, 442 194 L 558 194 C 645 212, 790 310, 960 385"
        fill="none"
        stroke="#858142"
        strokeWidth="1.5"
      />
      <line x1="40" y1="475" x2="960" y2="475" stroke="#858142" strokeWidth="1.5" />

      {/* =====================================================================
          3. GROOM CLIMBING ON SOLO BICYCLE (Upper Left Path)
         ===================================================================== */}
      <g className="hero-landscape__climber hero-landscape__climber--groom" transform="translate(278, 258) rotate(-29)">
        <SpokedWheel cx={0} cy={0} r={20} />
        <SpokedWheel cx={68} cy={0} r={20} />

        {/* KČT Blue bicycle frame */}
        <g stroke="#296fa0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0 0 L 28 2 L 56 -22 L 18 -22 Z" />
          <path d="M 18 -22 L 28 2" />
          <path d="M 68 0 L 54 -30 L 47 -32" />
          <path d="M 12 -26 H 23" stroke="#1d4e73" strokeWidth="3.5" />
        </g>

        {/* Groom in black suit */}
        <g>
          {/* Back leg & front pedaling leg */}
          <path d="M 18 -26 L 34 -10 L 28 2" fill="none" stroke="#1e1a14" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 18 -26 L 38 -16 L 36 -2" fill="none" stroke="#1e1a14" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Suit jacket torso */}
          <path d="M 12 -25 L 22 -58 L 33 -54 L 24 -24 Z" fill="#1e1a14" />
          {/* White shirt collar */}
          <polygon points="24,-58 30,-56 27,-50" fill="#faf0d9" />
          {/* Arm reaching to handlebar */}
          <path d="M 27 -52 L 40 -40 L 52 -32" fill="none" stroke="#1e1a14" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="53" cy="-32" r="2.6" fill="#d59b78" />
          {/* Head & dark hair */}
          <circle cx="28" cy="-66" r="6.5" fill="#d59b78" />
          <path d="M 21.5 -65 C 21 -73, 33 -74, 34 -68 C 31 -68, 26 -66, 23 -62 Z" fill="#1e1a14" />
        </g>
      </g>

      {/* =====================================================================
          4. BRIDE CLIMBING ON SOLO BICYCLE (Lower Left Path)
         ===================================================================== */}
      <g className="hero-landscape__climber hero-landscape__climber--bride" transform="translate(158, 392) rotate(-31)">
        <SpokedWheel cx={0} cy={0} r={21} />
        <SpokedWheel cx={72} cy={0} r={21} />

        {/* KČT Blue step-through frame */}
        <g stroke="#296fa0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0 0 L 30 2 L 60 -22 L 72 0" />
          <path d="M 0 0 L 20 -22 L 30 2 L 58 -14" />
          <path d="M 60 -22 L 56 -32 L 48 -33" />
        </g>

        {/* Bride in flowing white gown & veil */}
        <g>
          {/* Legs & bridal shoes */}
          <path d="M 28 -8 L 32 4" stroke="#c88d6c" strokeWidth="4" strokeLinecap="round" />
          <path d="M 38 -14 L 45 -4" stroke="#c88d6c" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="34" cy="5" rx="4.5" ry="2" fill="#faf0d9" stroke="#1d4e73" strokeWidth="1.2" />
          <ellipse cx="47" cy="-3" rx="4.5" ry="2" fill="#faf0d9" stroke="#1d4e73" strokeWidth="1.2" />

          {/* Flowing white wedding dress */}
          <path
            d="M 21 -52 C 14 -38, 12 -22, 16 -2 C 24 0, 34 -2, 38 -8 C 39 -22, 34 -34, 29 -50 Z"
            fill="#faf4e6"
            stroke="#1d4e73"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Arms reaching to handlebars */}
          <path d="M 26 -48 L 40 -36 L 52 -32" fill="none" stroke="#c88d6c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Head & chignon bun */}
          <circle cx="27" cy="-60" r="6.2" fill="#c88d6c" />
          <circle cx="19" cy="-59" r="3.8" fill="#231914" />
          <path d="M 22 -63 C 24 -68, 32 -67, 33 -61 C 29 -62, 25 -61, 22 -58 Z" fill="#231914" />

          {/* Flowing bridal veil */}
          <path
            className="hero-landscape__veil"
            d="M 19 -61 C 4 -64, -14 -56, -28 -44 C -18 -40, -12 -32, -6 -26 C 4 -34, 14 -45, 20 -56 Z"
            fill="#faf4e6"
            stroke="#296fa0"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* =====================================================================
          5. NEWLYWEDS DESCENDING ON ONE TANDEM BICYCLE (Right Slope)
         ===================================================================== */}
      <g className="hero-landscape__tandem" transform="translate(692, 314) rotate(29)">
        <SpokedWheel cx={0} cy={0} r={21} />
        <SpokedWheel cx={116} cy={0} r={21} />

        {/* KČT Blue tandem frame */}
        <g stroke="#296fa0" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 0 0 L 34 2 L 80 2 L 104 -22 L 62 -22 L 22 -22 Z" />
          <path d="M 22 -22 L 34 2 L 62 -22 L 80 2" />
          <path d="M 116 0 L 102 -32 L 93 -33" />
          <path d="M 62 -22 L 60 -30 L 52 -31" />
        </g>

        {/* Bride on rear stoker seat */}
        <g>
          <path d="M 32 -12 L 36 2" stroke="#c88d6c" strokeWidth="3.8" strokeLinecap="round" />
          <path
            d="M 30 -50 C 20 -38, 14 -24, 12 -6 C 22 -2, 34 -4, 42 -12 C 42 -26, 38 -38, 37 -48 Z"
            fill="#faf4e6"
            stroke="#1d4e73"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M 35 -46 L 46 -34 L 55 -30" fill="none" stroke="#c88d6c" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="38" cy="-58" r="6" fill="#c88d6c" />
          <circle cx="30" cy="-58" r="3.6" fill="#231914" />
          <path d="M 33 -61 C 35 -66, 43 -65, 44 -59 C 40 -60, 36 -59, 33 -56 Z" fill="#231914" />
        </g>

        {/* Groom on front captain seat */}
        <g>
          <path d="M 64 -22 L 74 -8 L 68 4" fill="none" stroke="#1e1a14" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 64 -22 L 84 -12 L 80 2" fill="none" stroke="#1e1a14" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 58 -22 L 68 -54 L 80 -50 L 70 -20 Z" fill="#1e1a14" />
          {/* White shirt & bow tie */}
          <polygon points="72,-54 79,-51 75,-43" fill="#faf4e6" />
          <polygon points="74,-50 78,-52 78,-48" fill="#1e1a14" />
          {/* Groom arms */}
          <path d="M 76 -48 L 88 -36 L 98 -31" fill="none" stroke="#1e1a14" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="99" cy="-31" r="2.5" fill="#d59b78" />
          {/* Groom head */}
          <circle cx="78" cy="-62" r="6.3" fill="#d59b78" />
          <path d="M 72 -62 C 72 -69, 83 -70, 84 -63 C 80 -64, 75 -63, 72 -59 Z" fill="#1e1a14" />
        </g>
      </g>
    </svg>
  );
}

export default HeroLandscape;
