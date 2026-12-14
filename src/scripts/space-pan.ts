const columns = 6;
const rowOffsets = [0, .48, .12, .6, .28];
const arrowDirections = new Map([
  ['ArrowLeft', [-1, 0]],
  ['ArrowRight', [1, 0]],
  ['ArrowUp', [0, -1]],
  ['ArrowDown', [0, 1]],
]);

function wrap(value: number, period: number) {
  return ((value % period) + period) % period;
}

function shortestDistance(value: number, period: number) {
  return wrap(value + period / 2, period) - period / 2;
}

interface Point {
  x: number;
  y: number;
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
  const cards = [...viewport.querySelectorAll<HTMLElement>('.space-frame')];
  if (!cards.length) return;

  const rows = Math.ceil(cards.length / columns);
  const positions = cards.map((_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    return {
      x: column + rowOffsets[row % rowOffsets.length],
      y: row + (column % 2) * .22,
    };
  });
  let cellWidth = 1;
  let cellHeight = 1;
  let centerX = 0;
  let centerY = 0;
  let { x, y } = positions[0];
  let frame = 0;
  let drag: Drag | undefined;
  let tappedLink: HTMLAnchorElement | undefined;
  let suppressClick = false;

  function render() {
    frame = 0;
    cards.forEach((card, index) => {
      // The seam sits outside the visible field on both axes.
      const dx = shortestDistance(positions[index].x - x, columns) * cellWidth;
      const dy = shortestDistance(positions[index].y - y, rows) * cellHeight;
      const distance = Math.min(1, Math.hypot(dx / centerX, dy / centerY));
      const falloff = distance * distance * (3 - 2 * distance);
      const scale = 1.17 - .36 * falloff;
      card.style.transform = `translate3d(${centerX + dx}px, ${centerY + dy}px, 0) translate(-50%, -50%) scale(${scale})`;
    });
  }

  function queueRender() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function pan(dx: number, dy: number) {
    x -= dx / cellWidth;
    y -= dy / cellHeight;
    queueRender();
  }

  function nearest(point: Point): Point {
    let closest = positions[0];
    let distance = Infinity;
    for (const position of positions) {
      const dx = shortestDistance(position.x - point.x, columns);
      const dy = shortestDistance(position.y - point.y, rows);
      const squared = (dx * cellWidth) ** 2 + (dy * cellHeight) ** 2;
      if (squared >= distance) continue;
      distance = squared;
      closest = { x: point.x + dx, y: point.y + dy };
    }
    return closest;
  }

  function resize() {
    const { width, height } = viewport.getBoundingClientRect();
    if (!width || !height) return;
    centerX = width / 2;
    centerY = height / 2;
    const narrow = width <= 680;
    cellWidth = Math.max(width / (narrow ? 1.85 : 3.15), 160);
    cellHeight = Math.max(height / (narrow ? 3.15 : 2.65), cellWidth * .59);
    viewport.style.setProperty('--space-card-width', `${cellWidth * (narrow ? .76 : .62)}px`);
    viewport.style.setProperty('--space-card-height', `${cellHeight * .72}px`);
    if (frame) cancelAnimationFrame(frame);
    render();
  }

  let settleFrame = 0;
  let wheelTimer = 0;
  let destination: Point | undefined;

  function stopSettling() {
    cancelAnimationFrame(settleFrame);
    clearTimeout(wheelTimer);
    settleFrame = 0;
    wheelTimer = 0;
    destination = undefined;
  }

  function centerOn(projected: Point = { x, y }) {
    stopSettling();
    const target = nearest(projected);
    const dx = target.x - x;
    const dy = target.y - y;
    const distance = Math.hypot(dx, dy);
    if (reducedMotion.matches || distance < .001) {
      x = wrap(target.x, columns);
      y = wrap(target.y, rows);
      queueRender();
      return;
    }
    destination = target;
    const startX = x;
    const startY = y;
    const started = performance.now();
    const duration = Math.min(560, 280 + distance * 125);
    function step(now: number) {
      const progress = Math.max(0, Math.min(1, (now - started) / duration));
      const eased = 1 - (1 - progress) ** 3;
      x = startX + dx * eased;
      y = startY + dy * eased;
      if (progress === 1) {
        x = wrap(target.x, columns);
        y = wrap(target.y, rows);
        stopSettling();
      } else {
        settleFrame = requestAnimationFrame(step);
      }
      queueRender();
    }
    settleFrame = requestAnimationFrame(step);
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
    stopSettling();
    suppressClick = false;
    const link = event.pointerType === 'touch' && event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('.space-frame-link') ?? undefined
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
    const elapsed = event.timeStamp - drag.time;
    const released = event.type === 'pointerup';
    if (!suppressClick && released && elapsed < 500 && drag.link
        && document.elementFromPoint(event.clientX, event.clientY)?.closest('.space-frame-link') === drag.link) {
      tappedLink = drag.link;
    }
    const projection = released && elapsed < 80 && !reducedMotion.matches ? 140 : 0;
    centerOn({
      x: x - drag.vx * projection / cellWidth,
      y: y - drag.vy * projection / cellHeight,
    });
    drag = undefined;
    delete viewport.dataset.dragging;
  }

  window.addEventListener('pointerup', endDrag, { signal });
  window.addEventListener('pointercancel', endDrag, { signal });
  viewport.addEventListener('lostpointercapture', (event) => {
    if (event.target === viewport) endDrag(event);
  }, { signal });
  window.addEventListener('blur', () => {
    if (!drag) return;
    drag = undefined;
    delete viewport.dataset.dragging;
    centerOn();
  }, { signal });
  viewport.addEventListener('touchend', (event) => {
    const link = tappedLink;
    tappedLink = undefined;
    if (!link || !event.cancelable) return;
    // Activate a tap even when the browser suppresses compatibility clicks after a pan.
    event.preventDefault();
    link.click();
  }, { signal, passive: false });
  viewport.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, { signal, capture: true });

  viewport.addEventListener('wheel', (event) => {
    const horizontal = event.shiftKey || Math.abs(event.deltaX) > 0;
    if (drag || event.ctrlKey || event.metaKey || !horizontal || !event.cancelable) return;
    event.preventDefault();
    stopSettling();
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientWidth : 1;
    pan(-(event.deltaX || (event.shiftKey ? event.deltaY : 0)) * scale, event.shiftKey ? 0 : -event.deltaY * scale);
    wheelTimer = window.setTimeout(() => centerOn(), 110);
  }, { signal, passive: false });

  viewport.addEventListener('keydown', (event) => {
    const direction = arrowDirections.get(event.key);
    if (drag || !direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const origin = destination ?? nearest({ x, y });
    viewport.focus({ preventScroll: true });
    centerOn({ x: origin.x + direction[0], y: origin.y + direction[1] });
  }, { signal });

  viewport.addEventListener('focusin', (event) => {
    const link = event.target;
    if (drag || !(link instanceof HTMLElement) || !link.matches('.space-frame-link:focus-visible')) return;
    const bounds = viewport.getBoundingClientRect();
    const card = link.getBoundingClientRect();
    if (card.left < bounds.left + 4 || card.right > bounds.right - 4
        || card.top < bounds.top + 4 || card.bottom > bounds.bottom - 4) {
      const position = positions[cards.findIndex((tile) => tile.contains(link))];
      if (position) centerOn({
        x: x + shortestDistance(position.x - x, columns),
        y: y + shortestDistance(position.y - y, rows),
      });
    }
  }, { signal });

  signal.addEventListener('abort', () => {
    observer.disconnect();
    stopSettling();
    if (frame) cancelAnimationFrame(frame);
  }, { once: true });
}
