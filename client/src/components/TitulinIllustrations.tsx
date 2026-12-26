import type { ReactNode } from "react";

/**
 * One-colour pictogram scenes for the titulín fact cards (the Apple "value props" look): solid
 * navy shapes with details knocked out in white, a soft tinted disc behind for depth, bold 5px
 * strokes where a line is needed, and pieces cropped by the card edge. Drawn in a 320x216 box and
 * anchored to the bottom-centre of the card; the colour is currentColor, so the parent sets it.
 */
export type ArtKind =
  | "range"
  | "length"
  | "daylight"
  | "jetski"
  | "night"
  | "clipboard"
  | "calendar"
  | "sail"
  | "anchor"
  | "notebook"
  | "helm";

const WHITE = "#fff";

/** Constant-width stroke on any scale. */
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
} as const;

/** The same, in white, for details cut out of a solid shape. */
const cut = { ...line, stroke: WHITE, strokeWidth: 4 } as const;

/** Soft disc behind a piece. */
function Disc({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="currentColor" fillOpacity={0.08} />;
}

/**
 * Sea wave. With `flow` it drifts to the right forever (one 56-unit period per loop, so it never jumps),
 * faded in at its left end (and out at the right with `fadeEnd`) so it does not pop in or get cut;
 * motion-safe only, still when reduced motion. `id` keeps the mask unique when a page has several.
 */
function Waves({
  x = 0,
  y,
  width = 340,
  flow = false,
  fadeEnd = false,
  id = "a",
}: {
  x?: number;
  y: number;
  width?: number;
  flow?: boolean;
  fadeEnd?: boolean;
  id?: string;
}) {
  const wave = (from: number, w: number) => {
    const n = Math.ceil(w / 28);
    return `M${from} ${y}q14-12 28 0${"t28 0".repeat(n - 1)}`;
  };
  if (!flow) return <path {...line} d={wave(x, width)} />;
  const fade = 40 / width;
  return (
    <>
      <defs>
        <linearGradient
          id={`titulin-wave-fade-${id}`}
          gradientUnits="userSpaceOnUse"
          x1={x}
          x2={x + width}
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset={fade} stopColor="#fff" stopOpacity="1" />
          <stop offset={fadeEnd ? 1 - fade : 1} stopColor="#fff" stopOpacity="1" />
          {fadeEnd && <stop offset="1" stopColor="#fff" stopOpacity="0" />}
        </linearGradient>
        <mask
          id={`titulin-wave-mask-${id}`}
          maskUnits="userSpaceOnUse"
          x={x}
          y={y - 24}
          width={width}
          height={48}
        >
          <rect x={x} y={y - 24} width={width} height={48} fill={`url(#titulin-wave-fade-${id})`} />
        </mask>
      </defs>
      <g mask={`url(#titulin-wave-mask-${id})`}>
        <path className="motion-safe:animate-wave-flow" {...line} d={wave(x - 56, width + 112)} />
      </g>
    </>
  );
}

/** Rocks a piece on the water (same 2.8 s beat as the wave); still when reduced motion. */
function Bob({ children }: { children: ReactNode }) {
  return (
    <g className="origin-center [transform-box:fill-box] motion-safe:animate-boat-bob">
      {children}
    </g>
  );
}

/** Open motorboat, side view, bow to the right. Box 200x70. */
function Motorboat({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M2 30H196L172 64H34Q12 64 2 30Z" fill="currentColor" />
      <path d="M60 30L80 4H126L146 30Z" fill="currentColor" />
      <path d="M76 26L88 12H118L130 26Z" fill={WHITE} />
      <path {...cut} d="M26 44H162" />
    </g>
  );
}

/**
 * The fleet's own open boat, bow to the right, with proportions measured on side photos: hull, console and
 * outboard from the Pacific Craft 625, open bimini from the Mingolla Brava 19. Box about 224x96, from
 * y=-29 to y=67; the deck line is y=34.
 */
function OpenBoat({ x, y, scale }: { x: number; y: number; scale: number }) {
  const rail = { ...line, strokeWidth: 3 } as const;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Bimini, higher towards the bow, on its V frame */}
      <path
        d="M26 -11Q25 -15 29 -16Q66 -27 104 -28Q114 -27 119 -16Q120 -12 116 -13Q72 -18 30 -8Q27 -8 26 -11Z"
        fill="currentColor"
      />
      <path {...rail} d="M35 -10L52 34L99 -16" />
      {/* Bow rail */}
      <path {...rail} d="M127 34Q130 23 138 22L190 19Q196 19 202 33M164 34V21" />
      {/* Stern bench, helm seat and wheel */}
      <path d="M25 36L23 28Q23 25 26 25H40Q43 25 43 28V36Z" fill="currentColor" />
      <path d="M70 36L67 21Q67 18 70 18Q73 18 74 21L75 27H80Q83 27 83 30V36Z" fill="currentColor" />
      <path {...rail} d="M86 15L90 25M88 20L95 23" />
      {/* Console and raked windscreen */}
      <path d="M94 36V17L97 5Q98 1 102 3Q114 11 124 36Z" fill="currentColor" />
      <path d="M98 21V17.5L100.5 8Q108 13 112.5 21Z" fill={WHITE} />
      {/* Hull: flat sheer, flared bow, stern stepping down to the outboard */}
      <path
        d="M1 53Q10 50 14 42Q18 34 28 34H150Q182 34 209 33Q206 41 194 49Q172 67 138 67H14Q7 67 5 63Z"
        fill="currentColor"
      />
      <path {...cut} strokeWidth={3} d="M24 45H150Q172 45 189 42" />
      {/* Outboard */}
      <path
        d="M-15 33Q-15 22 -4 22H0Q9 23 8 32L7 38Q6 43 1 43H-10Q-15 43 -15 38Z"
        fill="currentColor"
      />
      <path d="M-10 42H0L2 52H8V63H1L-2 70H-7Z" fill="currentColor" />
    </g>
  );
}

/**
 * Personal watercraft, side view, bow to the right, planing (nose tipped up 5 degrees): one long low hull,
 * a flat saddle that ends in a raised tail fin, the steering pole leaning back over the hood, white
 * stripes along the deck line, and spray behind. Box 210x90.
 */
function JetSki({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform="rotate(-5 100 60)">
        <path
          d="M10 72L14 58L28 54Q34 38 46 26Q52 24 58 34L66 44Q88 46 112 44Q126 42 132 36H142Q156 36 172 44Q194 50 206 58Q198 70 178 77Q152 83 112 83H34Q14 82 10 72Z"
          fill="currentColor"
        />
        <path {...line} strokeWidth={6} d="M150 38L138 18H124" />
        <path {...cut} d="M20 63H176Q194 63 202 58" />
        <path {...cut} strokeWidth={3} d="M34 71H150" />
      </g>
      <circle cx="2" cy="64" r="5" fill="currentColor" />
      <circle cx="-9" cy="54" r="4" fill="currentColor" />
      <circle cx="-3" cy="42" r="3" fill="currentColor" />
      <circle cx="-17" cy="66" r="3" fill="currentColor" />
    </g>
  );
}

/** Tower with a white band, lantern and beams. Box 100x150. */
function Lighthouse({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points="18,150 28,52 72,52 82,150" fill="currentColor" />
      <polygon points="23.9,90 76.1,90 77.3,100 22.7,100" fill={WHITE} />
      <rect {...line} fill={WHITE} x="34" y="28" width="32" height="24" rx="3" />
      <path {...line} fill="currentColor" d="M28 28L50 8L72 28Z" />
      <path {...line} d="M78 38H100M76 28L96 18M76 48L96 58" />
    </g>
  );
}

/**
 * Twelve rays (long and short in turn) that turn once every 24 s around the sun; still when reduced motion.
 * The set is symmetric, so its box centre is the sun centre and the CSS rotation needs no origin maths.
 */
function Sun({
  cx,
  cy,
  r = 44,
  width = 7,
}: {
  cx: number;
  cy: number;
  r?: number;
  width?: number;
}) {
  const d = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const r2 = r * (i % 2 === 0 ? 64 / 44 : 56 / 44);
    const pt = (rad: number) =>
      `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
    return `M${pt(r)}L${pt(r2)}`;
  }).join("");
  return (
    <g className="origin-center [transform-box:fill-box] motion-safe:animate-sun-spin">
      <path {...line} strokeWidth={width} d={d} />
    </g>
  );
}

const SCENES: Record<ArtKind, ReactNode> = {
  range: (
    <>
      <Disc cx={236} cy={92} r={54} />
      <Lighthouse x={20} y={46} />
      <Bob>
        <Motorboat x={168} y={126} scale={0.66} />
      </Bob>
      <Waves x={136} y={196} width={220} flow id="range" />
    </>
  ),
  length: (
    <>
      <Disc cx={170} cy={116} r={96} />
      <Bob>
        <Motorboat x={44} y={72} scale={1.25} />
      </Bob>
      <Waves x={32} y={164} width={260} flow fadeEnd id="length" />
      <path {...line} d="M32 194H292M32 180V208M292 180V208" />
      <path {...line} d="M48 184L32 194L48 204M276 184L292 194L276 204" />
    </>
  ),
  daylight: (
    <>
      {/* Sun kept inside the visible band (the art is cropped at the card sides) and clear of the boat, so the
          rays can turn all the way round without touching it. */}
      {/* Raised by a quarter of its height (50): the svg lets this scene overflow upward, see TitulinArt */}
      <g transform="translate(0 -50)">
        <Disc cx={222} cy={100} r={100} />
        <circle cx="222" cy="92" r="46" fill="currentColor" fillOpacity={0.1} />
        <circle cx="222" cy="92" r="28" fill="currentColor" />
        <Sun cx={222} cy={92} />
      </g>
      <Bob>
        <Motorboat x={20} y={134} scale={0.9} />
      </Bob>
    </>
  ),
  night: (
    <>
      <Disc cx={226} cy={104} r={100} />
      <defs>
        <mask id="titulin-moon">
          <rect width="320" height="216" fill="#fff" />
          <circle cx="252" cy="86" r="42" fill="#000" />
        </mask>
      </defs>
      <circle cx="226" cy="104" r="54" fill="currentColor" mask="url(#titulin-moon)" />
      <path {...line} strokeWidth={7} d="M150 52V74M139 63H161M284 150V166M276 158H292" />
      <Motorboat x={42} y={140} scale={0.72} />
    </>
  ),
  jetski: (
    <>
      <Disc cx={170} cy={128} r={98} />
      <Bob>
        <JetSki x={32} y={93} scale={1.3} />
      </Bob>
      <Waves x={-10} y={206} width={350} flow fadeEnd id="jetski" />
    </>
  ),
  // Boat Club "how it works" cards (same pictogram language, shared by TitulinFacts).
  clipboard: (
    // A4 proportions (1:1.41), kept below y=20 so the slice crop of the viewBox never clips the clip.
    <g transform="translate(0 4)">
      <Disc cx={160} cy={112} r={92} />
      <g transform="rotate(-5 160 112)">
        <rect x="106" y="34" width="108" height="152" rx="14" fill="currentColor" />
        <rect x="132" y="22" width="56" height="22" rx="8" fill="currentColor" />
        <rect x="118" y="54" width="84" height="124" rx="6" fill={WHITE} />
        {/* Three lines fill in one after another, then the check pops in; 3 s loop (one gallery tile), still when reduced motion */}
        <path
          {...line}
          d="M132 80H188"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-1"
        />
        <path
          {...line}
          d="M132 100H188"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-2"
        />
        <path
          {...line}
          d="M132 120H166"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-3"
        />
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-check-pop">
          <circle cx="180" cy="152" r="16" fill="currentColor" />
          <path {...cut} d="M172 152L178 158L189 145" />
        </g>
      </g>
    </g>
  ),
  calendar: (
    <>
      <Disc cx={160} cy={112} r={92} />
      <rect x="78" y="40" width="164" height="152" rx="14" fill="currentColor" />
      <rect x="106" y="26" width="9" height="26" rx="4.5" fill="currentColor" />
      <rect x="205" y="26" width="9" height="26" rx="4.5" fill="currentColor" />
      <rect x="90" y="68" width="140" height="112" rx="8" fill={WHITE} />
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect
            x="100"
            y={78 + i * 32}
            width="120"
            height="26"
            rx="8"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <circle cx="116" cy={91 + i * 32} r="6" fill="currentColor" />
          <path {...line} d={`M132 ${91 + i * 32}H200`} />
        </g>
      ))}
      {/* The frame hops from morning to midday to afternoon, like picking a slot */}
      <rect
        x="100"
        y="78"
        width="120"
        height="26"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        className="motion-safe:animate-slot-pick"
      />
    </>
  ),
  sail: (
    <>
      <Disc cx={170} cy={134} r={94} />
      <circle cx="262" cy="52" r="14" fill="currentColor" />
      <Sun cx={262} cy={52} r={22} width={4} />
      <Bob>
        <OpenBoat x={54} y={120} scale={1.1} />
      </Bob>
      <Waves x={-10} y={200} width={350} flow fadeEnd id="sail" />
    </>
  ),
  anchor: (
    <>
      <g transform="translate(32 0)">
        <Disc cx={160} cy={126} r={88} />
        <Bob>
          <g
            {...line}
            strokeWidth={9}
            transform="translate(160 128) scale(0.8) translate(-160 -110)"
          >
            <circle cx="160" cy="46" r="14" />
            <path d="M160 60V168M130 86H190" />
            <path d="M92 130Q100 176 160 176Q220 176 228 130" />
            <path d="M84 138L92 128L104 138M236 138L228 128L216 138" />
          </g>
        </Bob>
      </g>
      <Waves x={-10} y={200} width={350} flow fadeEnd id="anchor" />
    </>
  ),
  notebook: (
    // Spiral notebook (rings on the left, three lines of notes writing themselves).
    <>
      <Disc cx={160} cy={112} r={92} />
      <g transform="rotate(-4 160 112)">
        <rect x="100" y="30" width="120" height="156" rx="12" fill="currentColor" />
        <rect x="124" y="44" width="84" height="128" rx="6" fill={WHITE} />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <g key={i}>
            <rect x="92" y={52 + i * 21} width="36" height="9" rx="4.5" fill="currentColor" />
            <circle cx="112" cy={56.5 + i * 21} r="2.4" fill={WHITE} />
          </g>
        ))}
        <path
          {...line}
          d="M138 70H194"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-1"
        />
        <path
          {...line}
          d="M138 90H194"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-2"
        />
        <path
          {...line}
          d="M138 110H172"
          className="origin-left [transform-box:fill-box] motion-safe:animate-line-fill-3"
        />
      </g>
    </>
  ),
  helm: (
    // Ship's wheel: ring + eight spokes ending in handles + a hub with a white pin hole. Turns slowly (24 s, the sun's beat), centred in its disc; no water.
    <>
      <Disc cx={160} cy={126} r={88} />
      <g className="origin-center [transform-box:fill-box] motion-safe:animate-sun-spin">
        <circle {...line} strokeWidth={9} cx="160" cy="126" r="46" />
        <path
          {...line}
          strokeWidth={9}
          d={Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return `M160 126L${(160 + 64 * Math.cos(a)).toFixed(1)} ${(126 + 64 * Math.sin(a)).toFixed(1)}`;
          }).join("")}
        />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <circle
              key={i}
              cx={(160 + 66 * Math.cos(a)).toFixed(1)}
              cy={(126 + 66 * Math.sin(a)).toFixed(1)}
              r="7.5"
              fill="currentColor"
            />
          );
        })}
        <circle cx="160" cy="126" r="17" fill="currentColor" />
        <circle cx="160" cy="126" r="6" fill={WHITE} />
      </g>
    </>
  ),
};

export default function TitulinArt({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 216"
      preserveAspectRatio="xMidYMax slice"
      className={kind === "daylight" ? `${className ?? ""} overflow-visible` : className}
      aria-hidden="true"
      focusable="false"
    >
      {SCENES[kind]}
    </svg>
  );
}

/** Small (44px) versions of the clipboard and calendar pictograms, with thin strokes that survive the scale. */
export function MiniClipboard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true" focusable="false">
      <circle cx="22" cy="22" r="20" fill="currentColor" fillOpacity={0.08} />
      <g transform="rotate(-5 22 22)">
        <rect x="11" y="7" width="22" height="30" rx="3" fill="currentColor" />
        <rect x="17" y="4.5" width="10" height="5" rx="2" fill="currentColor" />
        <rect x="13.5" y="11" width="17" height="23" rx="1.5" fill={WHITE} />
        <path
          d="M17 17H27M17 21.5H27M17 26H23"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function MiniCalendar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true" focusable="false">
      <circle cx="22" cy="22" r="20" fill="currentColor" fillOpacity={0.08} />
      <rect x="8" y="10" width="28" height="27" rx="3" fill="currentColor" />
      <rect x="14" y="6" width="2.2" height="6" rx="1.1" fill="currentColor" />
      <rect x="27.8" y="6" width="2.2" height="6" rx="1.1" fill="currentColor" />
      <rect x="10.5" y="16" width="23" height="19" rx="1.5" fill={WHITE} />
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect
            x="12"
            y={17.5 + i * 6}
            width="20"
            height="4.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity={0.1}
          />
          <circle cx="15" cy={19.75 + i * 6} r="1.2" fill="currentColor" />
          <path
            d={`M19 ${19.75 + i * 6}H29`}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      ))}
      <rect
        x="11.8"
        y="23.3"
        width="20.4"
        height="4.9"
        rx="1.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
