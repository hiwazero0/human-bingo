const RED = "#C8323C";
const DARK_RED = "#A81E2D";
const GREEN = "#2E7D4F";
const DARK_GREEN = "#1F5E3A";
const GOLD = "#E5AE35";
const BROWN = "#8A5A3C";
const SNOW = "#DCEAEE";
const SNOW_SHADE = "#B4D0D9";

const BULB_COLORS = [RED, GOLD, GREEN];
const LIGHT_SPANS = 30;

/** Left %, top %, size in px. */
const SNOWFLAKES = [
  [19, 19, 20],
  [76, 18, 22],
  [23, 13, 14],
  [71, 12, 14],
  [5, 47, 30],
  [16, 56, 18],
  [10, 66, 24],
  [93, 46, 26],
  [83, 55, 20],
  [95, 64, 30],
  [21, 40, 22],
  [79, 41, 16],
] as const;

function FirBranch({ angle, length }: { angle: number; length: number }) {
  const needles = Array.from({ length: Math.floor(length / 9) }, (_, i) => {
    const x = 6 + i * 9;
    const reach = 24 * (1 - (x / length) * 0.6);
    return `M${x} 0l${reach * 0.7} ${-reach}M${x} 0l${reach * 0.7} ${reach}`;
  }).join("");

  return (
    <g fill="none" strokeLinecap="round" transform={`rotate(${angle})`}>
      <path d={needles} stroke={GREEN} strokeWidth="6" />
      <path d={`M0 0H${length}`} stroke={DARK_GREEN} strokeWidth="5" />
    </g>
  );
}

interface OrnamentProps {
  x: number;
  y: number;
  radius: number;
  color: string;
}

function Ornament({ x, y, radius, color }: OrnamentProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-y}V${-radius}`} stroke={GOLD} strokeWidth="2.5" />
      <rect
        fill={GOLD}
        height="9"
        rx="2"
        width="14"
        x="-7"
        y={-radius - 7}
      />
      <circle fill={color} r={radius} />
      <path
        d={`M${-radius * 0.94} ${radius * 0.34}Q0 ${radius * 0.8} ${radius * 0.94} ${radius * 0.34}`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="4"
      />
      <circle
        cx={-radius * 0.38}
        cy={-radius * 0.4}
        fill="#fff"
        fillOpacity="0.6"
        r={radius * 0.17}
      />
    </g>
  );
}

/** Fir branches, holly berries and ornaments for a top corner. */
function Corner({ className }: { className: string }) {
  return (
    <svg
      className={`absolute top-0 ${className}`}
      viewBox="0 0 220 310"
    >
      <Ornament color={RED} radius={30} x={48} y={245} />
      <Ornament color={GOLD} radius={23} x={112} y={172} />
      <FirBranch angle={88} length={185} />
      <FirBranch angle={62} length={165} />
      <FirBranch angle={36} length={180} />
      <FirBranch angle={10} length={205} />
      <g fill={RED}>
        <circle cx="42" cy="50" r="11" />
        <circle cx="62" cy="44" r="11" />
        <circle cx="55" cy="63" r="11" />
      </g>
    </svg>
  );
}

function Tree({ x, scale }: { x: number; scale: number }) {
  return (
    <g transform={`translate(${x} 225) scale(${scale})`}>
      <rect fill={BROWN} height="30" width="22" x="-11" y="-28" />
      <path d="M0 -118L70 -25H-70Z" fill={DARK_GREEN} />
      <path d="M0 -155L56 -70H-56Z" fill={GREEN} />
      <path d="M0 -188L42 -115H-42Z" fill="#3B9460" />
      <path
        d="M0 -212l6 14 15 1 -12 10 4 15 -13 -8 -13 8 4 -15 -12 -10 15 -1z"
        fill={GOLD}
      />
      <circle cx="-8" cy="-135" fill={RED} r="6" />
      <circle cx="16" cy="-122" fill={GOLD} r="5" />
      <circle cx="-26" cy="-84" fill={GOLD} r="6" />
      <circle cx="12" cy="-90" fill={RED} r="7" />
      <circle cx="-38" cy="-38" fill={RED} r="7" />
      <circle cx="0" cy="-48" fill={GOLD} r="6" />
      <circle cx="38" cy="-40" fill={RED} r="7" />
    </g>
  );
}

interface GiftProps {
  x: number;
  width: number;
  height: number;
  color: string;
  ribbon: string;
}

function Gift({ x, width, height, color, ribbon }: GiftProps) {
  const center = width / 2;
  return (
    <g transform={`translate(${x} ${225 - height})`}>
      <path
        d={`M${center} 0c-30 -2 -32 -28 -14 -24c9 2 13 14 14 24c1 -10 5 -22 14 -24c18 -4 16 22 -14 24z`}
        fill="none"
        stroke={ribbon}
        strokeWidth="6"
      />
      <rect fill={color} height={height} rx="4" width={width} />
      <rect fill={ribbon} height={height} width="12" x={center - 6} />
      <rect fill={color} height="16" rx="4" width={width + 10} x="-5" />
      <rect fill={ribbon} height="16" width="12" x={center - 6} />
    </g>
  );
}

function Snowman() {
  return (
    <g transform="translate(95 225)">
      <g fill="none" stroke={BROWN} strokeLinecap="round" strokeWidth="5">
        <path d="M-32 -88L-68 -112M-56 -104l-4 -15M32 -88L66 -108" />
      </g>
      <g fill="#fff" stroke={SNOW_SHADE} strokeWidth="3">
        <circle cy="-40" r="43" />
        <circle cy="-98" r="34" />
        <circle cy="-146" r="26" />
      </g>
      <path d="M-25 -126Q0 -112 25 -126V-115Q0 -101 -25 -115Z" fill={RED} />
      <path d="M8 -112l14 -2 5 34h-15z" fill={RED} />
      <g fill="#2F3437">
        <circle cx="-9" cy="-151" r="3.5" />
        <circle cx="9" cy="-151" r="3.5" />
        <circle cy="-92" r="4" />
        <circle cy="-76" r="4" />
        <rect height="7" rx="3" width="58" x="-29" y="-173" />
        <rect height="34" rx="3" width="38" x="-19" y="-204" />
      </g>
      <rect fill={RED} height="8" width="38" x="-19" y="-181" />
      <path d="M0 -146l-24 6 24 3z" fill="#E98A3A" />
    </g>
  );
}

/** The poster has one fixed size, so its classes ignore the screen width. */
const VARIANTS = {
  page: {
    root: "fixed",
    corner: "w-28 sm:w-40 lg:w-72",
    lights: "h-11 w-[3600px] sm:h-[66px] sm:w-[5400px]",
    ground: "h-14 sm:h-24",
    scene: "bottom-1 w-24 sm:w-56 lg:bottom-4 lg:w-80",
  },
  poster: {
    root: "absolute",
    corner: "w-72",
    lights: "h-[66px] w-[5400px]",
    ground: "h-28",
    scene: "bottom-4 w-80",
  },
};

/** Decorative Christmas scene, behind the page or the downloaded poster. */
export function PartyBackground({
  variant = "page",
}: {
  variant?: keyof typeof VARIANTS;
}) {
  const styles = VARIANTS[variant];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 -z-10 overflow-hidden ${styles.root}`}
    >
      {SNOWFLAKES.map(([left, top, size]) => (
        <svg
          className="absolute"
          height={size}
          key={`${left}-${top}`}
          style={{ left: `${left}%`, top: `${top}%` }}
          viewBox="-12 -12 24 24"
          width={size}
        >
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path
              d="M0 0V-10.5M0 -6l-3 -3M0 -6l3 -3"
              fill="none"
              key={angle}
              stroke={SNOW_SHADE}
              strokeLinecap="round"
              strokeWidth="1.8"
              transform={`rotate(${angle})`}
            />
          ))}
        </svg>
      ))}

      <Corner className={`left-0 ${styles.corner}`} />
      <Corner className={`right-0 -scale-x-100 ${styles.corner}`} />

      {/* String lights: wider than any common screen, cropped at the edges. */}
      <svg
        className={`absolute left-1/2 top-0 max-w-none -translate-x-1/2 ${styles.lights}`}
        viewBox="0 0 3600 44"
      >
        <path
          d={`M0 3${"q60 26 120 0".repeat(LIGHT_SPANS)}`}
          fill="none"
          stroke={DARK_GREEN}
          strokeWidth="3"
        />
        {Array.from({ length: LIGHT_SPANS * 3 }, (_, i) => {
          const step = i % 3;
          const x = Math.floor(i / 3) * 120 + 24 + step * 36;
          const y = step === 1 ? 16 : 11;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect fill={DARK_GREEN} height="7" rx="1.5" width="8" x="-4" />
              <ellipse
                cy="15"
                fill={BULB_COLORS[i % BULB_COLORS.length]}
                rx="6.5"
                ry="9.5"
                stroke="#FFFAF2"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      {/* Snowy ground */}
      <svg
        className={`absolute bottom-0 left-0 w-full ${styles.ground}`}
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <path d="M0 35Q25 0 52 35T100 25V100H0Z" fill={SNOW} />
      </svg>

      <svg
        className={`absolute left-0 ${styles.scene}`}
        viewBox="0 0 300 235"
      >
        <Tree scale={0.7} x={205} />
        <Tree scale={1} x={90} />
      </svg>

      <svg
        className={`absolute right-0 ${styles.scene}`}
        viewBox="0 0 300 235"
      >
        <Snowman />
        <Gift color={GREEN} height={88} ribbon={GOLD} width={78} x={205} />
        <Gift color={DARK_RED} height={56} ribbon={GOLD} width={70} x={150} />
      </svg>
    </div>
  );
}
