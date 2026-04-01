import * as React from 'react';
import { useCharGrid } from '../utils/useCharGrid';

type Props = {
  glyph?: string;
  percent?: number; // 0..1
  className?: string;
  onColsChange?: (n: number) => void;
};

export function CharacterRepeater({
  glyph = '█',
  percent = 1.0,
  className,
  onColsChange,
}: Props) {
  const { ref, cols, measureRef } = useCharGrid<HTMLDivElement>({
    glyph,
    percent,
    minCols: 1,
  });
  React.useEffect(() => {
    onColsChange?.(cols);
  }, [cols, onColsChange]);

  return (
    <div ref={ref} className={className}>
      <span
        ref={measureRef}
        aria-hidden
        className="invisible absolute left-0 top-0 pointer-events-none select-none font-[inherit]"
      >
        {glyph}
      </span>
      <div className="whitespace-pre leading-none font-[inherit]">
        {glyph.repeat(cols)}
      </div>
      {/* For debugging: <button onClick={recalc}>recalc</button> */}
    </div>
  );
}
