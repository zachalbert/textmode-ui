import { useCharGrid } from '../utils/useCharGrid';

type Tiles = {
  tl?: string;
  tr?: string;
  bl?: string;
  br?: string;
  h?: string;
  v?: string;
  fill?: string;
};
const DEFAULT: Required<Tiles> = {
  tl: '┌',
  tr: '┐',
  bl: '└',
  br: '┘',
  h: '─',
  v: '│',
  fill: ' ',
};

function makeBox(w: number, h: number, tiles: Required<Tiles>) {
  const top = tiles.tl + tiles.h.repeat(Math.max(0, w - 2)) + tiles.tr;
  const mid = tiles.v + tiles.fill.repeat(Math.max(0, w - 2)) + tiles.v;
  const bot = tiles.bl + tiles.h.repeat(Math.max(0, w - 2)) + tiles.br;
  return [
    top,
    ...Array.from({ length: Math.max(0, h - 2) }, () => mid),
    bot,
  ].join('\n');
}

type Props = {
  height: number; // in chars
  tiles?: Tiles;
  className?: string;
  fallbackWidth?: number; // fallback width when measurement isn't available yet
};
export function TileBox({
  height,
  tiles,
  className,
  fallbackWidth = 40,
}: Props) {
  const t = { ...DEFAULT, ...tiles };
  const { ref, cols, measureRef } = useCharGrid<HTMLPreElement>({
    glyph: t.h, // Use horizontal tile for width measurement
    percent: 1.0,
    minCols: 1,
  });

  // Use measured width or fallback
  const width = cols > 1 ? cols : fallbackWidth;

  return (
    <pre ref={ref} className={`whitespace-pre leading-none ${className ?? ''}`}>
      <span
        ref={measureRef}
        aria-hidden
        className="invisible absolute left-0 top-0 pointer-events-none select-none font-[inherit]"
      >
        {t.h}
      </span>
      {makeBox(width, height, t)}
    </pre>
  );
}
