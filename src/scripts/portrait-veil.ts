const cellSize = 1.98;

// Stagger the reveal across each 8×8 tile, with a short fade per cell.
const thresholds = Float32Array.from({ length: 64 }, (_, index) => {
  const row = index >> 3;
  const column = index & 7;
  let rank = 0;
  for (let bit = 0; bit < 3; bit++) {
    rank = rank * 4 + (((column ^ row) >> bit) & 1) * 2 + ((row >> bit) & 1);
  }
  return (rank + .5) / 64;
});

// Diffuse luminance error once per resize. Only the reveal mask needs animation.
function dither(image: HTMLImageElement, width: number) {
  const layer = document.createElement('canvas');
  layer.width = width;
  layer.height = Math.round(width * 4 / 3);
  const ctx = layer.getContext('2d')!;
  ctx.drawImage(image, 0, 0, width, layer.height);
  const pixels = ctx.getImageData(0, 0, width, layer.height);
  const errors = new Float32Array(width * (layer.height + 1));
  for (let i = 0; i < width * layer.height; i++) {
    const x = i % width;
    const j = i * 4;
    const luma = .213 * pixels.data[j] + .715 * pixels.data[j + 1] + .072 * pixels.data[j + 2];
    const value = Math.max(0, luma - 5) + errors[i];
    const tone = value >= 128 ? 255 : 0;
    pixels.data.fill(tone, i * 4, i * 4 + 3);
    const error = (value - tone) / 16;
    if (x < width - 1) {
      errors[i + 1] += error * 7;
      errors[i + width + 1] += error;
    }
    if (x) errors[i + width - 1] += error * 3;
    errors[i + width] += error * 5;
  }
  ctx.putImageData(pixels, 0, 0);
  return layer;
}

class PortraitVeil extends HTMLElement {
  cleanup?: () => void;

  connectedCallback() {
    const image = this.querySelector('img')!;
    const canvas = this.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const options = { signal: events.signal };
    let layer: HTMLCanvasElement | undefined;
    let frame = 0;
    // Store the strongest remaining stroke per pixel so overlapping strokes
    // don't brighten or harden the edge on high refresh rate displays.
    const mask = document.createElement('canvas');
    const brush = mask.getContext('2d')!;
    let pixels: ImageData;
    let trail: Float32Array;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let inside = false, strength = 0, last = 0;
    let touch = false;
    let burst: { x: number; y: number; start: number } | undefined;

    function resize() {
      if (!image.naturalWidth || !canvas.clientWidth) return;
      const width = Math.max(1, Math.round(canvas.getBoundingClientRect().width / cellSize));
      if (width === layer?.width) return;
      layer = dither(image, width);
      canvas.width = width;
      canvas.height = layer.height;
      mask.width = width;
      mask.height = layer.height;
      pixels = brush.createImageData(mask.width, mask.height);
      trail = new Float32Array(mask.width * mask.height);
      inside = false;
      strength = 0;
      burst = undefined;
      ctx!.drawImage(layer, 0, 0);
    }

    function paint(now: number) {
      frame = 0;
      if (!layer) return;
      const dt = Math.max(0, now - last);
      last = now;
      const follow = 1 - Math.exp(-dt / 45);
      const fromX = x, fromY = y;
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      // Let even a brief tap reach full strength before fading.
      const active = inside || (touch && burst !== undefined && now - burst.start < 320);
      strength += (Number(active) - strength) * (1 - Math.exp(-dt / (touch ? 85 : 160)));
      const dx = x - fromX, dy = y - fromY;
      const lengthSquared = dx * dx + dy * dy || 1;
      const { width, height } = mask;
      const reach = touch ? Math.min(width * .55, 240 / cellSize) : Math.min(width * .38, 200 / cellSize);
      const radius = reach * (.45 + .55 * strength);
      const fade = dt / (touch ? 1600 : 1150);
      const softness = touch ? .48 : .22;
      const age = burst ? (now - burst.start) / 1200 : 1;
      if (age >= 1) burst = undefined;
      let fading = false;
      for (let row = 0, i = 0; row < height; row++) {
        for (let col = 0; col < width; col++, i++) {
          // Distance to the nearest point along this frame's entire stroke.
          const u = col - fromX, v = row - fromY;
          const t = Math.max(0, Math.min(1, (u * dx + v * dy) / lengthSquared));
          const distance = Math.sqrt((u - dx * t) ** 2 + (v - dy * t) ** 2);
          const value = strength * Math.max(0, 1 - distance / radius);
          trail[i] = Math.max(value, trail[i] - fade);
          if (trail[i] > value + .001) fading = true;
          let a = Math.min(1, trail[i] * 1.65);
          if (burst) {
            const d = Math.sqrt((col - burst.x) ** 2 + (row - burst.y) ** 2);
            const ring = Math.abs(d / width - age * .85);
            a = Math.max(a, (1 - age) * Math.max(0, 1 - ring / .22));
          }
          const threshold = thresholds[(row & 7) * 8 + (col & 7)];
          a = Math.min(1, Math.max(0, (a - threshold * (1 - softness)) / softness));
          pixels.data[i * 4 + 3] = Math.round(255 * a * a * (3 - 2 * a));
        }
      }
      brush.putImageData(pixels, 0, 0);
      ctx!.globalCompositeOperation = 'source-over';
      ctx!.drawImage(layer, 0, 0);
      ctx!.globalCompositeOperation = 'destination-out';
      ctx!.drawImage(mask, 0, 0, canvas.width, canvas.height);
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .01;
      if (moving || fading || burst || Math.abs(Number(active) - strength) > .001)
        frame = requestAnimationFrame(paint);
    }

    function wake() {
      if (frame || !layer) return;
      last = performance.now();
      frame = requestAnimationFrame(paint);
    }

    function reveal(event: PointerEvent) {
      if (!layer || motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      targetX = (event.clientX - rect.left) * mask.width / rect.width;
      targetY = (event.clientY - rect.top) * mask.height / rect.height;
      if (!inside) {
        x = targetX;
        y = targetY;
      }
      touch = event.pointerType === 'touch';
      inside = true;
      if (event.type === 'pointerdown' && event.button === 0)
        burst = { x: targetX, y: targetY, start: performance.now() };
      wake();
    }

    const leave = () => {
      inside = false;
      wake();
    };
    this.addEventListener('pointerenter', reveal, options);
    this.addEventListener('pointerleave', leave, options);
    this.addEventListener('pointercancel', leave, options);
    window.addEventListener('blur', leave, options);
    motion.addEventListener('change', () => {
      cancelAnimationFrame(frame);
      frame = strength = 0;
      inside = false;
      burst = undefined;
      trail?.fill(0);
      ctx.globalCompositeOperation = 'source-over';
      if (layer) ctx.drawImage(layer, 0, 0);
    }, options);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    image.addEventListener('load', resize, options);
    this.addEventListener('pointermove', reveal, options);
    this.addEventListener('pointerdown', reveal, options);
    this.cleanup = () => {
      observer.disconnect();
      events.abort();
      cancelAnimationFrame(frame);
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
  }
}

customElements.define('portrait-veil', PortraitVeil);
