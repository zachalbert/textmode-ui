export function measureGlyphWidth(el: HTMLElement, glyph = 'M') {
  const styles = getComputedStyle(el);
  const font = [
    styles.fontStyle,
    styles.fontVariant,
    styles.fontWeight,
    styles.fontStretch,
    styles.fontSize,
    styles.fontFamily,
  ].join(' ');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return 0;
  ctx.font = font;
  return ctx.measureText(glyph).width;
}
