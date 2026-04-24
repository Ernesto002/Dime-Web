// Full-bleed hexagonal shot-chart background for the hero. Pure SVG so it
// ships statically. Efficiency-colored hex tiles with subtle orange accents
// on the higher-volume cells, faded heavily so it reads as texture.
//
// Grid: two interlocking columns of flat-top hexes across the half-court
// shape. We don't need perfect court geometry — we need the visual language
// of a shot chart.
export function HeroHex() {
  const rows = 7;
  const cols = 12;
  const size = 42;
  const w = size * Math.sqrt(3);
  const h = size * 2;
  const vStep = (h * 3) / 4;

  // Deterministic pseudo-random so SSR and hydration match.
  const seeded = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  const hexes: { cx: number; cy: number; fill: string; stroke: string }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * w + (r % 2 ? w / 2 : 0);
      const y = r * vStep;
      const n = seeded(c, r);
      // Efficiency bucket: 0 (neutral gray) → 1 (orange hot).
      const bucket = n;
      let fill = "rgba(46,46,56,0.45)"; // cool
      if (bucket > 0.65) fill = "rgba(232,84,10,0.22)"; // hot
      else if (bucket > 0.45) fill = "rgba(198,134,66,0.16)"; // warm
      const stroke = "rgba(242,238,230,0.08)";
      hexes.push({ cx: x, cy: y, fill, stroke });
    }
  }

  const hexPath = (cx: number, cy: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      const px = cx + size * Math.cos(a);
      const py = cy + size * Math.sin(a);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const viewW = cols * w + w;
  const viewH = rows * vStep + h;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${viewW} ${viewH}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <g>
        {hexes.map((hex, i) => (
          <polygon
            key={i}
            points={hexPath(hex.cx, hex.cy)}
            fill={hex.fill}
            stroke={hex.stroke}
            strokeWidth={1}
          />
        ))}
      </g>
    </svg>
  );
}
