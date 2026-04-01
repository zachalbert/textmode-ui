type Props = {
  glyph?: string;
  count: number;
  className?: string;
};
export function TileStrip({ glyph = '█', count, className }: Props) {
  return (
    <span className={`whitespace-pre leading-none ${className ?? ''}`}>
      {glyph.repeat(Math.max(0, count))}
    </span>
  );
}
