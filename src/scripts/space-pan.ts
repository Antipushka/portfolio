type Vector = [number, number, number];
type Rotation = [number, number, number, number];

const front: Vector = [0, 0, 1];
const identity: Rotation = [0, 0, 0, 1];
const overviewAxis: Vector = [.16, 1, -.05];
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const arrows = new Map([
  ['ArrowLeft', [1, 0]], ['ArrowRight', [-1, 0]],
  ['ArrowUp', [0, 1]], ['ArrowDown', [0, -1]],
]);

function cross([ax, ay, az]: Vector, [bx, by, bz]: Vector): Vector {
  return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
}

function rotate(point: Vector, [x, y, z, w]: Rotation): Vector {
  const axis: Vector = [x, y, z];
  const twist = cross(axis, point);
  const turn = cross(axis, twist);
  return [point[0] + 2 * (w * twist[0] + turn[0]),
    point[1] + 2 * (w * twist[1] + turn[1]),
    point[2] + 2 * (w * twist[2] + turn[2])];
}

function compose([ax, ay, az, aw]: Rotation, [bx, by, bz, bw]: Rotation): Rotation {
  const result: Rotation = [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
  const length = Math.hypot(...result);
  return [result[0] / length, result[1] / length, result[2] / length, result[3] / length];
}

function turn(axis: Vector, angle: number): Rotation {
  const length = Math.hypot(...axis);
  if (length < 1e-8) return identity;
  const factor = Math.sin(angle / 2) / length;
  return [axis[0] * factor, axis[1] * factor, axis[2] * factor, Math.cos(angle / 2)];
}

function alignment(point: Vector) {
  const axis = cross(point, front);
  // The opposite pole has no unique shortest axis.
  return {
    axis: Math.hypot(...axis) < 1e-8 && point[2] < 0 ? [0, 1, 0] as Vector : axis,
    angle: Math.acos(Math.max(-1, Math.min(1, point[2]))),
  };
}

interface PointerDrag {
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
  const links = [...viewport.querySelectorAll<HTMLAnchorElement>('.space-frame-link')];
  const title = viewport.querySelector<HTMLElement>('[data-active-title]');
  const projectLink = viewport.querySelector<HTMLAnchorElement>('[data-active-project]');
  const introHeader = viewport.closest('.space')?.querySelector<HTMLElement>('.space-header');
  const credits = viewport.closest('body')?.querySelector<HTMLElement>('.site-footer-credits');
  const rotateOnly = viewport.hasAttribute('data-rotate-only');
  if (!cards.length || (!rotateOnly && !links.length)) return;
  const desktopLayout = matchMedia('(min-width: 1200px)');

  const points = cards.map((_, i): Vector => {
    const z = 1 - 2 * (i + .5) / cards.length;
    const radius = Math.sqrt(1 - z * z);
    return [Math.cos(i * goldenAngle) * radius, Math.sin(i * goldenAngle) * radius, z];
  });
  const initial = alignment(points[0]);
  let rotation = turn(initial.axis, initial.angle);
  let width = 0;
  let height = 0;
  let radius = 1;
  let cardWidth = 1;
  let cardHeight = 1;
  let active = 0;
  let zoom = 0;
  let zoomTarget = 0;
  let overview = true;
  let overviewFraming = 1;
  let overviewScale = 1;
  let overviewTime = 0;
  let inView = false;
  let introInset = 0;
  let overviewCenterY = 0;
  let frame = 0;
  let last = 0;
  let wheelTimer = 0;
  let drag: PointerDrag | undefined;
  let tappedLink: HTMLAnchorElement | undefined;
  let suppressClick = false;
  let momentum: { x: number; y: number; time: number } | undefined;
  let settle: { start: Rotation; axis: Vector; angle: number; elapsed: number; index: number } | undefined;

  function render() {
    const scene = .64 + .36 * zoom;
    const tileSize = .34 + .66 * zoom + (.395 * overviewScale - .34) * overviewFraming;
    const sceneCenterY = height / 2 + (overviewCenterY - height / 2) * overviewFraming;
    const overviewRadius = Math.min(radius * 1.22, (height - introInset) * .86) * overviewScale;
    const sceneRadius = radius + (overviewRadius - radius) * overviewFraming;
    cards.forEach((card, index) => {
      const [x, y, z] = rotate(points[index], rotation);
      const facing = Math.max(0, Math.min(1, z));
      const depth = 1 / (1 + .85 * (1 - facing));
      const scale = tileSize * depth * (.76 + .24 * facing);
      const dim = 1 - .60 * zoom * Math.sqrt(1 - facing);
      card.style.transform = `translate3d(${width / 2 + x * sceneRadius * scene * depth}px, ${sceneCenterY + y * sceneRadius * scene * depth}px, 0) translate(-50%, -50%) perspective(900px) rotateY(${x * 48}deg) rotateX(${-y * 48}deg) scale(${scale})`;
      card.style.visibility = z > 0 ? '' : 'hidden';
      card.style.filter = `brightness(${(.46 + .54 * facing) * dim})`;
      card.style.zIndex = String(Math.round(facing * 10000));
    });
    const ratio = Number(cards[active].style.getPropertyValue('--space-frame-ratio'));
    const imageWidth = Math.min(cardWidth, cardHeight * ratio);
    viewport.style.setProperty('--space-caption-width', `${imageWidth}px`);
    viewport.style.setProperty('--space-caption-top', `${height / 2 + imageWidth / ratio / 2 + 12}px`);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function spin(dx: number, dy: number) {
    const sensitivity = Math.max(160, Math.min(width, height) * .62);
    rotation = compose(turn([-dy, dx, 0], Math.hypot(dx, dy) / sensitivity), rotation);
  }

  function closest(orientation = rotation) {
    let index = 0;
    let depth = -Infinity;
    points.forEach((point, i) => {
      const z = rotate(point, orientation)[2];
      if (z <= depth) return;
      depth = z;
      index = i;
    });
    return index;
  }

  function activate(index: number) {
    cards[active].removeAttribute('data-active');
    active = index;
    cards[index].setAttribute('data-active', '');
    if (title) title.textContent = links[index].dataset.frameTitle ?? '';
    if (projectLink) projectLink.href = links[index].href;
    if (!overview) overviewFraming = 0;
    viewport.removeAttribute('data-moving');
  }

  function center(index = closest()) {
    momentum = undefined;
    if (rotateOnly) return;
    zoomTarget = 1;
    const { axis, angle } = alignment(rotate(points[index], rotation));
    if (reducedMotion.matches) {
      rotation = compose(turn(axis, angle), rotation);
      zoom = 1;
      activate(index);
    } else {
      settle = { start: rotation, axis, angle, elapsed: 0, index };
    }
    schedule();
  }

  function shouldSpin() {
    const focused = document.activeElement;
    const keyboardFocus = focused && viewport.contains(focused) && focused.matches(':focus-visible');
    return overview && inView && !drag && !reducedMotion.matches && !keyboardFocus;
  }

  function tick(now: number) {
    frame = 0;
    const elapsed = last ? Math.max(0, Math.min(32, now - last)) : 16;
    last = now;
    const spinning = shouldSpin();
    if (spinning) {
      overviewTime += elapsed / 1000;
      const acceleration = Math.min(1, overviewTime / .42);
      const deceleration = Math.exp(-Math.max(0, overviewTime - .42) / 1.25);
      const speed = .055 + .92 * acceleration * deceleration;
      rotation = compose(turn(overviewAxis, speed * elapsed / 1000), rotation);
    }
    if (momentum) {
      const decay = Math.exp(-elapsed / 105);
      spin(momentum.x * 105 * (1 - decay), momentum.y * 105 * (1 - decay));
      momentum.x *= decay;
      momentum.y *= decay;
      momentum.time += elapsed;
      if (momentum.time >= 260 || Math.hypot(momentum.x, momentum.y) < .10) center();
    }
    if (settle) {
      settle.elapsed += elapsed;
      const progress = Math.min(1, settle.elapsed / 410);
      const eased = 1 - (1 - progress) ** 3;
      rotation = compose(turn(settle.axis, settle.angle * eased), settle.start);
      if (progress === 1) {
        zoom = 1;
        activate(settle.index);
        settle = undefined;
      }
    }
    zoom += (zoomTarget - zoom) * (1 - Math.exp(-elapsed / 98));
    if (Math.abs(zoomTarget - zoom) < .004) zoom = zoomTarget;
    if (!overview) {
      overviewFraming *= Math.exp(-elapsed / 75);
      if (overviewFraming < .004) overviewFraming = 0;
    }
    render();
    if (spinning || momentum || settle || zoom !== zoomTarget || (!overview && overviewFraming > 0)) schedule();
    else last = 0;
  }

  function begin() {
    if (rotateOnly) return;
    const leavingOverview = overview;
    overview = false;
    viewport.setAttribute('data-moving', '');
    viewport.removeAttribute('data-overview');
    if (leavingOverview) window.dispatchEvent(new Event('space:overview-end'));
    introHeader?.closest('.space')?.setAttribute('data-explored', '');
    if (reducedMotion.matches) overviewFraming = 0;
    zoomTarget = reducedMotion.matches ? 1 : 0;
    schedule();
  }

  function interrupt() {
    clearTimeout(wheelTimer);
    momentum = undefined;
    settle = undefined;
  }

  function resize() {
    const bounds = viewport.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    width = bounds.width;
    // Center the globe on the screen independently of the title and credits.
    overviewCenterY = window.innerHeight / 2 - bounds.top;
    // Draw behind the credits while keeping the existing framing above them.
    height = credits ? Math.min(bounds.height, credits.getBoundingClientRect().top - bounds.top) : bounds.height;
    if (height <= 0) return;
    const headerBottom = introHeader?.getBoundingClientRect().bottom ?? bounds.top;
    introInset = Math.min(height * .46, Math.max(0, headerBottom - bounds.top + 12));
    const narrow = width <= 680;
    overviewScale = desktopLayout.matches ? 1.08 : 1;
    radius = Math.min(width * (narrow ? 1.18 : .72), height * 1.22);
    cardWidth = Math.min(width * (narrow ? .92 : .70), 1120);
    cardHeight = height * (narrow ? .62 : .72);
    // Below the desktop layout the caption sits under the centered frame.
    if (!desktopLayout.matches) {
      cardHeight = Math.min(cardHeight, Math.max(1, height - 2 * (12 + 44 + 4)));
    }
    viewport.style.setProperty('--space-card-width', `${cardWidth}px`);
    viewport.style.setProperty('--space-card-height', `${cardHeight}px`);
    render();
  }

  viewport.tabIndex = 0;
  viewport.dataset.overview = '';
  viewport.dataset.pannable = '';
  if (!rotateOnly) activate(0);
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(viewport);
  if (introHeader) observer.observe(introHeader);
  if (credits) observer.observe(credits);
  desktopLayout.addEventListener('change', resize, { signal });
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (shouldSpin()) schedule();
  });
  visibility.observe(viewport);

  viewport.addEventListener('pointerdown', (event) => {
    tappedLink = undefined;
    if (!event.isPrimary) {
      if (drag) drag.link = undefined;
      return;
    }
    if (event.button !== 0) return;
    suppressClick = false;
    if (event.target instanceof Element && event.target.closest('[data-active-project]')) return;
    const link = event.pointerType === 'touch' && event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('.space-frame-link') ?? undefined : undefined;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, vx: 0, vy: 0, link };
  }, { signal });

  window.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!suppressClick) {
      if (Math.hypot(dx, dy) < 7) return;
      interrupt();
      begin();
      suppressClick = true;
      viewport.dataset.dragging = '';
      viewport.setPointerCapture(event.pointerId);
    }

    const elapsed = Math.max(event.timeStamp - drag.time, 8);
    drag.vx = Math.max(-1.65, Math.min(1.65, dx / elapsed)) * .65 + drag.vx * .35;
    drag.vy = Math.max(-1.65, Math.min(1.65, dy / elapsed)) * .65 + drag.vy * .35;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    spin(dx, dy);
    schedule();
  }, { signal });

  function endDrag(event?: PointerEvent) {
    if (!drag || (event && drag.id !== event.pointerId)) return;
    const released = event?.type === 'pointerup';
    const elapsed = event ? event.timeStamp - drag.time : Infinity;
    if (released && !suppressClick && elapsed < 500 && drag.link
        && document.elementFromPoint(event.clientX, event.clientY)?.closest('.space-frame-link') === drag.link) {
      tappedLink = drag.link;
    }
    if (suppressClick) {
      if (released && elapsed < 85 && !reducedMotion.matches) {
        momentum = { x: drag.vx, y: drag.vy, time: 0 };
        schedule();
      } else center();
    }
    drag = undefined;
    delete viewport.dataset.dragging;
    if (shouldSpin()) schedule();
  }

  window.addEventListener('pointerup', endDrag, { signal });
  window.addEventListener('pointercancel', endDrag, { signal });
  window.addEventListener('blur', () => endDrag(), { signal });
  viewport.addEventListener('lostpointercapture', (event) => {
    if (event.target === viewport) endDrag(event);
  }, { signal });
  viewport.addEventListener('touchend', (event) => {
    const link = tappedLink;
    tappedLink = undefined;
    if (!link || !event.cancelable) return;
    event.preventDefault();
    link.click();
  }, { signal, passive: false });
  viewport.addEventListener('click', (event) => {
    if (suppressClick && event.detail !== 0) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
      return;
    }
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey
        || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('.space-frame-link');
    const index = link ? links.indexOf(link) : -1;
    if (index < 0 || (!overview && index === active && !viewport.hasAttribute('data-moving'))) return;
    event.preventDefault();
    interrupt();
    begin();
    center(index);
  }, { signal, capture: true });

  viewport.addEventListener('wheel', (event) => {
    const horizontal = event.shiftKey || Math.abs(event.deltaX) > 0;
    if (drag || event.ctrlKey || event.metaKey || !horizontal || !event.cancelable) return;
    event.preventDefault();
    interrupt();
    begin();
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? width : 1;
    spin(-(event.deltaX || (event.shiftKey ? event.deltaY : 0)) * scale, event.shiftKey ? 0 : -event.deltaY * scale);
    if (rotateOnly) schedule();
    else wheelTimer = window.setTimeout(() => center(), 115);
  }, { signal, passive: false });

  viewport.addEventListener('keydown', (event) => {
    const direction = arrows.get(event.key);
    if (drag || !direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    interrupt();
    viewport.focus({ preventScroll: true });
    begin();
    const start = rotation;
    spin(direction[0] * Math.min(width, height) * .57, direction[1] * Math.min(width, height) * .57);
    if (rotateOnly) {
      schedule();
      return;
    }
    const index = closest();
    rotation = start;
    center(index);
  }, { signal });

  viewport.addEventListener('focusin', (event) => {
    const index = links.indexOf(event.target as HTMLAnchorElement);
    if (drag || index < 0 || !links[index].matches(':focus-visible') || index === active) return;
    interrupt();
    begin();
    center(index);
  }, { signal });
  viewport.addEventListener('focusout', () => {
    if (overview) schedule();
  }, { signal });

  reducedMotion.addEventListener('change', () => {
    if (shouldSpin()) schedule();
    if (reducedMotion.matches && !overview) {
      interrupt();
      overviewFraming = 0;
      center();
    }
  }, { signal });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    visibility.disconnect();
    interrupt();
    cancelAnimationFrame(frame);
  }, { once: true });
}
