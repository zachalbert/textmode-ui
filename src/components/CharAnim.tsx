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
  onFrame?: (i: number) => void;
};

export function CharAnim({
  frames,
  fps = 8,
  loop = true,
  startOffsetMs = 0,
  className,
  onFrame,
}: Props) {
  const defaultMs = Math.max(1, Math.round(1000 / fps));
  const { list, cumulative, total } = React.useMemo(
    () => normalizeFrames(frames, defaultMs),
    [frames, defaultMs]
  );
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    const off = ticker.add((t) => {
      const i = frameAtTime(t + startOffsetMs, cumulative, total, loop);
      if (i !== idx) {
        setIdx(i);
        onFrame?.(i);
      }
    });
    return off;
  }, [cumulative, total, loop, startOffsetMs, idx, onFrame]);

  return (
    <span className={`whitespace-pre leading-none ${className ?? ''}`}>
      {list[idx].content}
    </span>
  );
}
