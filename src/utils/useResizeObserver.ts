import { useCallback, useLayoutEffect, useRef, useState } from 'react';

type Size = { width: number; height: number };

export function useResizeObserver<T extends HTMLElement>() {
  const nodeRef = useRef<T | null>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  const recalc = useCallback(() => {
    if (!nodeRef.current) return;
    const rect = nodeRef.current.getBoundingClientRect();
    requestAnimationFrame(() =>
      setSize({
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      })
    );
  }, []);

  useLayoutEffect(() => {
    if (!nodeRef.current) return;
    recalc();
    const ro = new ResizeObserver(() => recalc());
    ro.observe(nodeRef.current);
    return () => ro.disconnect();
  }, [recalc]);

  const ref = useCallback(
    (node: T | null) => {
      nodeRef.current = node;
      if (node) recalc();
    },
    [recalc]
  );

  return { ref, ...size, recalc };
}
