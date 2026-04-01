import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useResizeObserver } from './useResizeObserver';
import { measureGlyphWidth } from './measureGlyphWidth';
import { onTileRecalc } from './recalcBus';

type CharGridOptions = {
  glyph?: string;
  percent?: number;
  minCols?: number;
  maxCols?: number;
};

export function useCharGrid<T extends HTMLElement>(opts: CharGridOptions = {}) {
  const { glyph = 'M', percent = 1.0, minCols = 1, maxCols } = opts;
  const { ref, width, height, recalc } = useResizeObserver<T>();
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const [glyphPx, setGlyphPx] = useState<number>(0);

  const doMeasure = useCallback(() => {
    if (measureRef.current) {
      const px = measureGlyphWidth(measureRef.current, glyph);
      if (px > 0) setGlyphPx(px);
    }
  }, [glyph]);

  useEffect(() => {
    doMeasure();
  }, [doMeasure, width, height]);
  useEffect(() => {
    document.fonts?.ready?.then(() => doMeasure()).catch(() => {});
  }, [doMeasure]);

  useEffect(() => {
    const off = onTileRecalc(recalc);
    return off;
  }, [recalc]);

  const cols = useMemo(() => {
    if (!glyphPx) return minCols;
    const usable = Math.max(0, width * percent);
    const c = Math.max(minCols, Math.floor(usable / glyphPx));
    return maxCols ? Math.min(c, maxCols) : c;
  }, [glyphPx, width, percent, minCols, maxCols]);

  return { ref, cols, width, height, recalc, measureRef };
}
