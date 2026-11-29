import type { BoxShape, Product } from "@/lib/products";

// Lightweight isometric SVG illustrations — zero image requests, crisp at any size.
// Replace with real product photography once samples are shot.

const TONES: Record<Product["tone"], [string, string, string, string]> = {
  // top, left, right, accent
  kraft: ["#e2b27c", "#c98f52", "#b07840", "#0b5d4b"],
  white: ["#ffffff", "#e8ece9", "#d2dad6", "#0b5d4b"],
  ink: ["#13856d", "#0b5d4b", "#084638", "#d4a72c"],
  rose: ["#f3dc9a", "#e0bd5a", "#c9a03a", "#07392f"],
  sage: ["#cfe6dc", "#a9cfbf", "#8bb9a6", "#07392f"],
};

const C = Math.cos(Math.PI / 6);
const S = 0.5;
type P3 = [number, number, number];
const iso = ([x, y, z]: P3, ox = 200, oy = 150): string =>
  `${(ox + (x - y) * C).toFixed(1)},${(oy + (x + y) * S - z).toFixed(1)}`;
const poly = (pts: P3[], ox?: number, oy?: number) => pts.map((p) => iso(p, ox, oy)).join(" ");

function Cuboid({ a, b, h, z0 = 0, tone, oy = 150 }: { a: number; b: number; h: number; z0?: number; tone: string[]; oy?: number }) {
  const z1 = z0 + h;
  return (
    <g strokeLinejoin="round">
      <polygon points={poly([[0, b, z0], [a, b, z0], [a, b, z1], [0, b, z1]], 200, oy)} fill={tone[1]} />
      <polygon points={poly([[a, 0, z0], [a, b, z0], [a, b, z1], [a, 0, z1]], 200, oy)} fill={tone[2]} />
      <polygon points={poly([[0, 0, z1], [a, 0, z1], [a, b, z1], [0, b, z1]], 200, oy)} fill={tone[0]} />
    </g>
  );
}

function Mark({ a, b, h, tone, oy = 150 }: { a: number; b: number; h: number; tone: string[]; oy?: number }) {
  // simple logo plate on the left face
  const m = a * 0.28;
  const zc = h * 0.5;
  const pts: P3[] = [
    [m, b, zc - h * 0.14],
    [a - m, b, zc - h * 0.14],
    [a - m, b, zc + h * 0.14],
    [m, b, zc + h * 0.14],
  ];
  return <polygon points={poly(pts, 200, oy)} fill={tone[3]} opacity={0.85} />;
}

export default function BoxArt({ shape, tone, label }: { shape: BoxShape; tone: Product["tone"]; label: string }) {
  const t = TONES[tone];
  let body: React.ReactNode;

  switch (shape) {
    case "mailer": {
      const a = 150, b = 110, h = 45;
      const lid: P3[] = [[0, 0, h], [a, 0, h], [a, -30, h + 95], [0, -30, h + 95]];
      body = (
        <>
          <polygon points={poly(lid, 200, 170)} fill={t[2]} />
          <polygon points={poly([[6, 6, h], [a - 6, 6, h], [a - 6, b - 6, h], [6, b - 6, h]], 200, 170)} fill={t[3]} opacity={0.25} />
          <g>
            <polygon points={poly([[0, b, 0], [a, b, 0], [a, b, h], [0, b, h]], 200, 170)} fill={t[1]} />
            <polygon points={poly([[a, 0, 0], [a, b, 0], [a, b, h], [a, 0, h]], 200, 170)} fill={t[2]} />
          </g>
          <Mark a={a} b={b} h={h} tone={t} oy={170} />
        </>
      );
      break;
    }
    case "rigid": {
      const a = 130, b = 130, h = 70;
      body = (
        <>
          <Cuboid a={a} b={b} h={h} tone={t} oy={175} />
          <Cuboid a={a + 4} b={b + 4} h={26} z0={h - 4} tone={t} oy={173} />
          <polygon points={poly([[0, b + 4, h + 4], [a + 4, b + 4, h + 4], [a + 4, b + 4, h + 8], [0, b + 4, h + 8]], 200, 173)} fill={t[3]} opacity={0.9} />
        </>
      );
      break;
    }
    case "tuck": {
      const a = 80, b = 80, h = 170;
      body = (
        <>
          <Cuboid a={a} b={b} h={h} tone={t} oy={205} />
          <polygon points={poly([[0, 0, h], [a, 0, h], [a, -22, h + 18], [0, -22, h + 18]], 200, 205)} fill={t[1]} />
          <Mark a={a} b={b} h={h} tone={t} oy={205} />
        </>
      );
      break;
    }
    case "display": {
      const a = 150, b = 100, h = 45;
      body = (
        <>
          <polygon points={poly([[0, 0, 0], [a, 0, 0], [a, 0, h + 95], [0, 0, h + 95]], 200, 170)} fill={t[2]} />
          <polygon points={poly([[0, 0, h + 95], [a, 0, h + 95], [a, 0, h + 70], [0, 0, h + 70]], 200, 170)} fill={t[3]} opacity={0.85} />
          {[0, 1, 2, 3].map((i) => (
            <Cuboid key={i} a={26} b={26} h={58} tone={TONES.white} oy={170 - 0} />
          )).map((el, i) => (
            <g key={i} transform={`translate(${(i * 34 + 8) * C - 30 * C} ${(i * 34 + 8) * S + 30 * S})`}>{el}</g>
          ))}
          <polygon points={poly([[0, b, 0], [a, b, 0], [a, b, h], [0, b, h]], 200, 170)} fill={t[1]} />
          <polygon points={poly([[a, 0, 0], [a, b, 0], [a, b, h], [a, 0, h]], 200, 170)} fill={t[2]} />
          <Mark a={a} b={b} h={h} tone={t} oy={170} />
        </>
      );
      break;
    }
    case "shipper": {
      const a = 140, b = 120, h = 110;
      body = (
        <>
          <Cuboid a={a} b={b} h={h} tone={t} oy={185} />
          <polygon points={poly([[a / 2 - 10, 0, h], [a / 2 + 10, 0, h], [a / 2 + 10, b, h], [a / 2 - 10, b, h]], 200, 185)} fill="#ffffff" opacity={0.55} />
          <polygon points={poly([[a / 2 - 10, b, h], [a / 2 + 10, b, h], [a / 2 + 10, b, h - 30], [a / 2 - 10, b, h - 30]], 200, 185)} fill="#ffffff" opacity={0.45} />
          <Mark a={a} b={b} h={h * 0.8} tone={t} oy={185} />
        </>
      );
      break;
    }
    case "pillow": {
      body = (
        <>
          <path d="M70 150 Q200 70 330 150 Q200 230 70 150 Z" fill={t[1]} />
          <path d="M70 150 Q200 92 330 150 Q200 120 70 150 Z" fill={t[0]} />
          <path d="M70 150 Q60 150 52 140 M330 150 Q340 150 348 140" stroke={t[2]} strokeWidth="6" fill="none" />
          <ellipse cx="200" cy="165" rx="42" ry="14" fill={t[3]} opacity={0.85} />
        </>
      );
      break;
    }
    case "label": {
      body = (
        <>
          <ellipse cx="170" cy="190" rx="95" ry="40" fill={t[2]} />
          <rect x="75" y="120" width="190" height="70" fill={t[1]} />
          <ellipse cx="170" cy="120" rx="95" ry="40" fill={t[0]} />
          <ellipse cx="170" cy="120" rx="30" ry="12" fill="#d6d1c8" />
          <path d="M265 160 L330 175 L330 205 L265 190 Z" fill={t[0]} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={110 + i * 55} cy={158 + i * 3} r="16" fill={TONES.kraft[0]} stroke={t[3]} strokeWidth="3" />
          ))}
        </>
      );
      break;
    }
  }

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="boxart">
      <ellipse cx="200" cy="262" rx="150" ry="18" fill="#000" opacity="0.07" />
      {body}
    </svg>
  );
}
