const EVT = 'tiles:recalc';
export function triggerTileRecalc() {
  window.dispatchEvent(new CustomEvent(EVT));
}
export function onTileRecalc(cb: () => void) {
  const handler = () => cb();
  window.addEventListener(EVT, handler);
  return () => window.removeEventListener(EVT, handler);
}
