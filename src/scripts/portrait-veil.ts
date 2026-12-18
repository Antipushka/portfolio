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
    const trail: { x: number; y: number; time: number; burst: boolean }[] = [];

    function resize() {
      if (!image.naturalWidth || !canvas.clientWidth) return;
      const width = Math.round(canvas.clientWidth / 1.2);
      if (width === layer?.width) return;
      trail.length = 0;
      layer = dither(image, width);
      canvas.width = width;
      canvas.height = layer.height;
      ctx!.drawImage(layer, 0, 0);
    }

    function paint() {
      frame = 0;
      if (!layer) return;
      const now = performance.now();
      if (motion.matches) trail.length = 0;
      while (trail.length && now - trail[0].time > 1100) trail.shift();
      ctx!.globalCompositeOperation = 'source-over';
      ctx!.drawImage(layer, 0, 0);
      ctx!.globalCompositeOperation = 'destination-out';
      for (const point of trail) {
        const age = (now - point.time) / 1100;
        const radius = canvas.width * (point.burst ? .16 + age * .46 : .15) * (1 - age ** 3);
        if (radius <= 0) continue;
        const { x, y } = point;
        const mask = ctx!.createRadialGradient(x, y, 0, x, y, radius);
        mask.addColorStop(.36, `rgba(0,0,0,${1 - age ** 4})`);
        mask.addColorStop(1, 'transparent');
        ctx!.fillStyle = mask;
        ctx!.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      if (trail.length) frame = requestAnimationFrame(paint);
    }

    function reveal(event: PointerEvent) {
      if (!layer || motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) * canvas.width / rect.width;
      const y = (event.clientY - rect.top) * canvas.height / rect.height;
      const burst = event.type === 'pointerdown';
      const time = performance.now();
      if (!burst && trail.length && time - trail[trail.length - 1].time < 30) return;
      trail.push({ x, y, time, burst });
      if (!frame) frame = requestAnimationFrame(paint);
    }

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
