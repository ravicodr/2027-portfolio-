// Procedural, seeded city skyline (original artwork). Rendered on the server, no assets.
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function layer(seed: number, count: number, minH: number, maxH: number, fill: string, lights: boolean) {
  const r = rng(seed);
  const rects: React.ReactNode[] = [];
  const wins: React.ReactNode[] = [];
  let x = -20;
  let i = 0;
  while (x < 1620 && i < count) {
    const w = 34 + r() * 70;
    const h = minH + r() * (maxH - minH);
    const y = 300 - h;
    rects.push(<rect key={`b${i}`} x={x} y={y} width={w} height={h} fill={fill} />);
    if (r() > 0.55) rects.push(<rect key={`t${i}`} x={x + w * 0.4} y={y - 26 - r() * 40} width={4} height={60} fill={fill} />); // antenna
    if (r() > 0.7) rects.push(<polygon key={`p${i}`} points={`${x},${y} ${x + w / 2},${y - 22} ${x + w},${y}`} fill={fill} />); // gabled roof
    if (lights) {
      for (let k = 0; k < 3; k++) {
        if (r() > 0.55) {
          const wx = x + 6 + r() * (w - 14);
          const wy = y + 12 + r() * (h - 30);
          wins.push(
            <rect key={`w${i}-${k}`} x={wx} y={wy} width={3} height={4} fill={r() > 0.8 ? '#c1121f' : '#e8d9a8'}
                  className="win" style={{ animationDelay: `${(r() * 6).toFixed(1)}s` }} />
          );
        }
      }
    }
    x += w - 4 + r() * 6;
    i++;
  }
  return [...rects, ...wins];
}

export default function Skyline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <g opacity="0.55">{layer(7, 40, 80, 200, '#0b0d14', false)}</g>
      <g>{layer(21, 34, 50, 150, '#06070b', true)}</g>
    </svg>
  );
}
