const columns = 6;
const rowOffsets = [0, .48, .12, .6, .28];
const arrowDirections = new Map([
  ['ArrowLeft', [1, 0]],
  ['ArrowRight', [-1, 0]],
  ['ArrowUp', [0, 1]],
  ['ArrowDown', [0, -1]],
]);

function wrap(value: number, period: number) {
  return ((value % period) + period) % period;
}

interface Drag {
  id: number;
  x: number;
  y: number;
  time: number;
  vx: number;
  vy: number;
  link?: HTMLAnchorElement;
}

export function enableSpacePan(viewport: HTMLElement, reducedMotion: MediaQueryList, signal: AbortSignal) {
  const cards = [...viewport.querySelectorAll<HTMLElement>('.shot')];
  if (!cards.length) return;

  const rows = Math.ceil(cards.length / columns);
  let cellWidth = 1;
  let cellHeight = 1;
  let x = 0;
  let y = 0;
  let frame = 0;
  let drag: Drag | undefined;
  let tappedLink: HTMLAnchorElement | undefined;
  let suppressClick = false;

  function render() {
    frame = 0;
    x = wrap(x, columns);
    y = wrap(y, rows);
    cards.forEach((card, index) => {
      const column = index % columns;
      const row = Math.floor(index / columns);
      // Move a card across the seam only after it has cleared the viewport.
      const left = (wrap(column + 1 + rowOffsets[row % rowOffsets.length] + x, columns) - .5) * cellWidth;
      const top = (wrap(row + 1 + (column % 2) * .22 + y, rows) - .5) * cellHeight;
      card.style.transform = `translate3d(${left}px, ${top}px, 0) translate(-50%, -50%)`;
    });
  }

  function pan(dx: number, dy: number) {
    x += dx / cellWidth;
    y += dy / cellHeight;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = viewport;
    if (!width || !height) return;
    const narrow = width <= 680;
    cellWidth = Math.max(width / (narrow ? 1.85 : 3.15), 160);
    cellHeight = Math.max(height / (narrow ? 3.15 : 2.65), cellWidth * .59);
    viewport.style.setProperty('--space-card-width', `${cellWidth * (narrow ? .76 : .62)}px`);
    viewport.style.setProperty('--space-card-height', `${cellHeight * .72}px`);
    if (frame) cancelAnimationFrame(frame);
    render();
  }

  let coast: number | undefined;
  function stopCoast() {
    if (coast !== undefined) cancelAnimationFrame(coast);
    coast = undefined;
  }

  function glide(vx: number, vy: number) {
    let time = performance.now();
    const step = (now: number) => {
      coast = undefined;
      if (reducedMotion.matches || Math.hypot(vx, vy) < .02) return;
      const elapsed = Math.min(now - time, 32);
      time = now;
      const decay = Math.exp(-elapsed / 145);
      pan(vx * 145 * (1 - decay), vy * 145 * (1 - decay));
      vx *= decay;
      vy *= decay;
      coast = requestAnimationFrame(step);
    };
    coast = requestAnimationFrame(step);
  }

  viewport.tabIndex = 0;
  viewport.dataset.pannable = '';
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(viewport);

  viewport.addEventListener('pointerdown', (event) => {
    tappedLink = undefined;
    if (!event.isPrimary) {
      if (drag) drag.link = undefined;
      return;
    }
    if (event.button !== 0) return;
    stopCoast();
    suppressClick = false;
    const link = event.pointerType === 'touch' && event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('.shot-link') ?? undefined
      : undefined;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, vx: 0, vy: 0, link };
  }, { signal });

  window.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!suppressClick) {
      if (Math.hypot(dx, dy) < 7) return;
      suppressClick = true;
      viewport.dataset.dragging = '';
      viewport.setPointerCapture(event.pointerId);
    }

    const elapsed = Math.max(event.timeStamp - drag.time, 8);
    drag.vx = Math.max(-2, Math.min(2, dx / elapsed)) * .65 + drag.vx * .35;
    drag.vy = Math.max(-2, Math.min(2, dy / elapsed)) * .65 + drag.vy * .35;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    pan(dx, dy);
  }, { signal });

  function endDrag(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    if (event.type === 'pointerup') {
      const elapsed = event.timeStamp - drag.time;
      if (suppressClick && !reducedMotion.matches && elapsed < 80) {
        glide(drag.vx, drag.vy);
      } else if (!suppressClick && elapsed < 500 && drag.link
          && document.elementFromPoint(event.clientX, event.clientY)?.closest('.shot-link') === drag.link) {
        tappedLink = drag.link;
      }
    }
    drag = undefined;
    delete viewport.dataset.dragging;
  }

  window.addEventListener('pointerup', endDrag, { signal });
  window.addEventListener('pointercancel', endDrag, { signal });
  viewport.addEventListener('touchend', (event) => {
    const link = tappedLink;
    tappedLink = undefined;
    if (!link || !event.cancelable) return;
    // Activate a tap even when the browser suppresses compatibility clicks after a pan.
    event.preventDefault();
    link.click();
  }, { signal, passive: false });
  viewport.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0) {
      stopCoast();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, { signal, capture: true });

  viewport.addEventListener('wheel', (event) => {
    const horizontal = event.shiftKey || Math.abs(event.deltaX) > 0;
    if (event.ctrlKey || event.metaKey || !horizontal || !event.cancelable) return;
    event.preventDefault();
    stopCoast();
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientWidth : 1;
    pan(-(event.deltaX || (event.shiftKey ? event.deltaY : 0)) * scale, event.shiftKey ? 0 : -event.deltaY * scale);
  }, { signal, passive: false });

  viewport.addEventListener('keydown', (event) => {
    const direction = arrowDirections.get(event.key);
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    stopCoast();
    viewport.focus({ preventScroll: true });
    pan(direction[0] * cellWidth / 2, direction[1] * cellHeight / 2);
  }, { signal });

  viewport.addEventListener('focusin', (event) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches('.shot-link:focus-visible')) return;
    stopCoast();
    const bounds = viewport.getBoundingClientRect();
    const card = event.target.getBoundingClientRect();
    if (card.left < bounds.left + 4 || card.right > bounds.right - 4
        || card.top < bounds.top + 4 || card.bottom > bounds.bottom - 4) {
      pan(bounds.left + bounds.width / 2 - card.left - card.width / 2,
        bounds.top + bounds.height / 2 - card.top - card.height / 2);
    }
  }, { signal });

  signal.addEventListener('abort', () => {
    observer.disconnect();
    stopCoast();
    if (frame) cancelAnimationFrame(frame);
  }, { once: true });
}
