type TickListener = (now: number) => void;

class Ticker {
  private listeners = new Set<TickListener>();
  private rafId: number | null = null;
  private running = false;
  private speed = 1;
  private last = 0;
  private virtualTime = 0;

  add(fn: TickListener) {
    this.listeners.add(fn);
    this.start();
    return () => this.remove(fn);
  }
  remove(fn: TickListener) {
    this.listeners.delete(fn);
    if (this.listeners.size === 0) this.stop();
  }
  setSpeed(mult: number) {
    this.speed = Math.max(0, mult);
  }

  private start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const loop = () => {
      this.rafId = requestAnimationFrame(loop);
      const now = performance.now();
      const dt = now - this.last;
      this.last = now;
      this.virtualTime += dt * this.speed;
      for (const fn of this.listeners) fn(this.virtualTime);
    };
    this.rafId = requestAnimationFrame(loop);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') this.stop();
      else this.start();
    });
  }
  private stop() {
    if (this.rafId != null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.running = false;
  }
}
export const ticker = new Ticker();
