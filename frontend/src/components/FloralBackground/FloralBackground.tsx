import signLogo from '../../assets/sign-logo.webp';
import './FloralBackground.css';

type IvyLeafProps = {
  cx: number;
  cy: number;
  scale?: number;
  rotate?: number;
  tone?: 'mid' | 'deep' | 'bright';
};

/** Five-lobed woodland ivy leaf (Hedera helix) with palmate veins. */
function IvyLeaf({ cx, cy, scale = 1, rotate = 0, tone = 'mid' }: IvyLeafProps) {
  return (
    <g
      className={`floral-background__ivy-leaf floral-background__ivy-leaf--${tone}`}
      transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}
    >
      <path d="M 0 -22 L 7 -11 L 19 -13 L 13 -1 L 20 10 L 7 11 L 0 18 L -7 11 L -20 10 L -13 -1 L -19 -13 L -7 -11 Z" />
      <path
        className="floral-background__ivy-vein"
        d="M 0 13 L 0 -16 M 0 4 L 12 -7 M 0 4 L -12 -7 M 0 9 L 12 7 M 0 9 L -12 7"
      />
    </g>
  );
}

type TreeTrunkSideProps = {
  side: 'left' | 'right';
};

function TreeTrunkSide({ side }: TreeTrunkSideProps) {
  const isRight = side === 'right';
  const signCx = isRight ? 152 : 68;
  const signCy = isRight ? 545 : 300;
  const signTilt = isRight ? 2.5 : -3;
  const signSize = 84;

  return (
    <svg
      className="floral-background__trunk"
      viewBox="0 0 220 980"
      preserveAspectRatio={isRight ? 'xMaxYMid slice' : 'xMinYMid slice'}
      focusable="false"
    >
      {/* Trunk bark & wrapping ivy geometry (mirrored on right so trunk hugs outer edge) */}
      <g transform={isRight ? 'translate(220 0) scale(-1 1)' : undefined}>
        {/* Main tree stem silhouette */}
        <path
          className="floral-background__bark"
          d="M -16 -20 L 134 -20 C 126 95, 142 160, 136 225 L 166 196 L 172 210 L 136 248 C 130 355, 144 470, 134 595 C 126 720, 140 845, 162 1000 L -16 1000 Z"
        />

        {/* Deep outer bark shadow & warm inner highlight ridge */}
        <path
          className="floral-background__bark-shadow"
          d="M -16 -20 L 44 -20 C 38 190, 50 410, 40 640 C 34 790, 48 900, 58 1000 L -16 1000 Z"
        />
        <path
          className="floral-background__bark-highlight"
          d="M 92 -20 C 86 165, 102 340, 92 525 C 84 695, 98 845, 114 1000 L 128 1000 C 112 845, 100 695, 108 525 C 116 340, 102 165, 108 -20 Z"
        />

        {/* Vertical woodland bark fissures & knot */}
        <path
          className="floral-background__bark-grain"
          d="M 28 10 C 20 140, 34 265, 24 395 M 64 40 C 56 185, 72 320, 60 470 M 108 35 C 116 155, 102 275, 112 410 M 36 485 C 26 625, 40 765, 30 930 M 76 530 C 68 675, 82 815, 74 960 M 114 575 C 106 710, 120 845, 132 975"
        />
        <ellipse className="floral-background__bark-knot" cx="76" cy="708" rx="14" ry="24" />
        <ellipse className="floral-background__bark-knot-core" cx="76" cy="708" rx="6" ry="12" />

        {/* Ivy vines wrapping around the tree stem */}
        <g className="floral-background__ivy">
          <path
            className="floral-background__ivy-vine"
            d="M -10 920 C 38 875, 98 825, 140 765 M -8 665 C 44 615, 102 560, 138 498 M -10 420 C 42 372, 104 328, 140 268 M -8 168 C 46 122, 102 78, 136 22"
          />
          <path
            className="floral-background__ivy-tendril"
            d="M 136 268 C 158 286, 162 320, 148 346 M 136 498 C 160 520, 164 554, 148 584 M 138 765 C 160 786, 164 820, 150 848"
          />

          <IvyLeaf cx={34} cy={885} scale={0.95} rotate={36} tone="deep" />
          <IvyLeaf cx={88} cy={832} scale={1.08} rotate={-24} tone="mid" />
          <IvyLeaf cx={136} cy={776} scale={0.9} rotate={48} tone="bright" />
          <IvyLeaf cx={154} cy={826} scale={0.78} rotate={128} tone="mid" />

          <IvyLeaf cx={38} cy={628} scale={1.04} rotate={-28} tone="mid" />
          <IvyLeaf cx={98} cy={562} scale={0.92} rotate={32} tone="deep" />
          <IvyLeaf cx={152} cy={556} scale={0.82} rotate={118} tone="bright" />

          <IvyLeaf cx={30} cy={392} scale={0.92} rotate={26} tone="deep" />
          <IvyLeaf cx={146} cy={322} scale={0.84} rotate={115} tone="mid" />

          <IvyLeaf cx={44} cy={136} scale={1.05} rotate={-26} tone="mid" />
          <IvyLeaf cx={98} cy={84} scale={0.94} rotate={34} tone="bright" />
          <IvyLeaf cx={128} cy={38} scale={0.82} rotate={52} tone="deep" />
        </g>
      </g>

      {/* Unmirrored KČT-style favicon trail sign stamped onto a carved bark patch */}
      <g
        className="floral-background__sign-stamp"
        transform={`translate(${signCx} ${signCy}) rotate(${signTilt})`}
      >
        <rect
          className="floral-background__blaze"
          x={-(signSize / 2 + 6)}
          y={-(signSize / 2 + 6)}
          width={signSize + 12}
          height={signSize + 12}
          rx={10}
        />
        <image
          className="floral-background__sign"
          href={signLogo}
          x={-signSize / 2}
          y={-signSize / 2}
          width={signSize}
          height={signSize}
          preserveAspectRatio="xMidYMid meet"
        />
        <circle className="floral-background__nail" cx="0" cy={-(signSize / 2 - 4)} r="2.1" />
        <circle className="floral-background__nail" cx="0" cy={signSize / 2 - 4} r="2.1" />
      </g>

      {/* Foreground ivy sprig draping lightly over the corner of the stamped sign */}
      <g className="floral-background__ivy floral-background__ivy--over-sign">
        {isRight ? (
          <>
            <path
              className="floral-background__ivy-tendril"
              d={`M ${signCx + 54} ${signCy - 56} C ${signCx + 34} ${signCy - 48}, ${signCx + 24} ${signCy - 34}, ${signCx + 20} ${signCy - 18}`}
            />
            <IvyLeaf cx={signCx + 36} cy={signCy - 44} scale={0.76} rotate={-42} tone="mid" />
            <IvyLeaf cx={signCx + 20} cy={signCy - 24} scale={0.62} rotate={-128} tone="bright" />
          </>
        ) : (
          <>
            <path
              className="floral-background__ivy-tendril"
              d={`M ${signCx - 54} ${signCy - 56} C ${signCx - 34} ${signCy - 48}, ${signCx - 24} ${signCy - 34}, ${signCx - 20} ${signCy - 18}`}
            />
            <IvyLeaf cx={signCx - 36} cy={signCy - 44} scale={0.76} rotate={42} tone="mid" />
            <IvyLeaf cx={signCx - 20} cy={signCy - 24} scale={0.62} rotate={128} tone="bright" />
          </>
        )}
      </g>
    </svg>
  );
}

export function FloralBackground() {
  return (
    <div className="floral-background" aria-hidden="true">
      <div className="floral-background__side floral-background__side--left">
        <TreeTrunkSide side="left" />
      </div>
      <div className="floral-background__side floral-background__side--right">
        <TreeTrunkSide side="right" />
      </div>
    </div>
  );
}

export default FloralBackground;
