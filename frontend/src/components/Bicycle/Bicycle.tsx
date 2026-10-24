import './Bicycle.css';

type BicycleProps = {
  className?: string;
};

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g className="bicycle__wheel">
      <circle cx={cx} cy={cy} r="22" className="bicycle__tyre" />
      <g className="bicycle__spokes">
        <line x1={cx - 21} y1={cy} x2={cx + 21} y2={cy} />
        <line x1={cx} y1={cy - 21} x2={cx} y2={cy + 21} />
        <line x1={cx - 15} y1={cy - 15} x2={cx + 15} y2={cy + 15} />
        <line x1={cx - 15} y1={cy + 15} x2={cx + 15} y2={cy - 15} />
      </g>
      <circle cx={cx} cy={cy} r="2.6" className="bicycle__hub" />
    </g>
  );
}

/**
 * Minimalist vintage screenprint tandem bicycle from the wedding poster:
 * Terracotta tandem frame, black spoked wheels, Bride in flowing white gown
 * on the rear stoker saddle, and Groom in black suit & bow tie in front.
 */
export function Bicycle({ className = '' }: BicycleProps) {
  return (
    <svg
      className={`bicycle ${className}`}
      viewBox="-10 -46 210 134"
      aria-hidden="true"
      focusable="false"
    >
      <Wheel cx={32} cy={60} />
      <Wheel cx={156} cy={60} />

      {/* Terracotta tandem frame */}
      <g className="bicycle__frame">
        <path d="M 32 60 L 68 62 L 116 62 L 142 36 L 98 36 L 54 36 Z" />
        <path d="M 54 36 L 68 62 L 98 36 L 116 62" />
        <path d="M 156 60 L 140 24 L 130 23" />
        <path d="M 98 36 L 96 27 L 86 26" />
      </g>

      {/* Saddles */}
      <g className="bicycle__saddles">
        <path d="M 48 33 H 60" />
        <path d="M 92 33 H 104" />
      </g>

      {/* Bride on rear stoker seat (flowing white dress) */}
      <g className="bicycle__rider bicycle__rider--bride">
        <path d="M 65 46 L 70 62" className="bicycle__skin-limb" />
        <path
          d="M 62 6 C 50 18, 44 34, 42 54 C 53 58, 66 56, 74 47 C 75 32, 70 18, 69 8 Z"
          className="bicycle__dress"
        />
        <path d="M 67 11 L 78 23 L 88 26" className="bicycle__skin-limb" />
        <circle cx="70" cy="-2" r="6.4" className="bicycle__skin" />
        <circle cx="62" cy="-2" r="3.8" className="bicycle__hair" />
        <path d="M 65 -5 C 67 -10, 75 -9, 76 -3 C 72 -4, 68 -3, 65 0 Z" className="bicycle__hair" />
      </g>

      {/* Groom on front captain seat (black suit & bow tie) */}
      <g className="bicycle__rider bicycle__rider--groom">
        <path d="M 100 35 L 110 50 L 104 62" className="bicycle__suit-limb" />
        <path d="M 100 35 L 120 45 L 116 62" className="bicycle__suit-limb" />
        <path d="M 94 35 L 104 2 L 117 6 L 106 37 Z" className="bicycle__suit" />
        <polygon points="108,2 116,5 111,13" className="bicycle__shirt" />
        <polygon points="110,6 115,4 115,8" className="bicycle__suit" />
        <path d="M 112 8 L 125 20 L 135 25" className="bicycle__suit-limb" />
        <circle cx="136" cy="25" r="2.6" className="bicycle__skin" />
        <circle cx="114" cy="-6" r="6.6" className="bicycle__skin" />
        <path d="M 108 -6 C 108 -13, 120 -14, 121 -7 C 117 -8, 111 -7, 108 -3 Z" className="bicycle__hair" />
      </g>
    </svg>
  );
}

export default Bicycle;
