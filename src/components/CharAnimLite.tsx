import * as React from 'react';
import { ticker } from '../utils/ticker';
import { normalizeFrames, frameAtTime } from '../utils/keyframes';
import type { Frame } from '../utils/keyframes';

type Props = {
  frames: Frame[];
  fps?: number;
  loop?: boolean;
  startOffsetMs?: number;
  className?: string;
  title?: string;
};

export function CharAnimLite({
  frames,
  fps = 8,
  loop = true,
  startOffsetMs = 0,
  className,
  title,
}: Props) {
  const elRef = React.useRef<HTMLSpanElement | null>(null);
  const defaultMs = Math.max(1, Math.round(1000 / fps));
  const { list, cumulative, total } = React.useMemo(
    () => normalizeFrames(frames, defaultMs),
    [frames, defaultMs]
  );

  React.useEffect(() => {
    let lastIdx = -1;
    const off = ticker.add((t) => {
      const i = frameAtTime(t + startOffsetMs, cumulative, total, loop);
      if (i !== lastIdx && elRef.current) {
        lastIdx = i;
        elRef.current.textContent = list[i].content;
      }
    });
    return off;
  }, [list, cumulative, total, loop, startOffsetMs]);

  React.useLayoutEffect(() => {
    if (elRef.current) elRef.current.textContent = list[0].content;
  }, [list]);

  return (
    <span
      ref={elRef}
      className={`whitespace-pre leading-none ${className ?? ''}`}
      title={title}
    />
  );
}
