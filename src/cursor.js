const DEVICE_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label, [data-cursor="interactive"]';
const OUTER_CURSOR_LERP = 0.16;
const SETTLE_DISTANCE_PX = 0.45;

let destroyCursor = null;

function createCursorElement(className) {
  const element = document.createElement('div');
  element.className = className;
  element.setAttribute('aria-hidden', 'true');
  return element;
}

export function initLuxuryCursor() {
  if (destroyCursor || typeof window === 'undefined' || typeof document === 'undefined') {
    return destroyCursor ?? (() => {});
  }

  const mediaQuery = window.matchMedia(DEVICE_MEDIA_QUERY);
  const innerCursor = createCursorElement('luxury-cursor-dot');
  const outerCursor = createCursorElement('luxury-cursor-ring');

  document.body.append(innerCursor, outerCursor);

  let isEnabled = false;
  let isVisible = false;
  let isHoveringInteractive = false;
  let isPressed = false;
  let animationFrameId = 0;

  const targetPosition = { x: 0, y: 0 };
  const outerPosition = { x: 0, y: 0 };

  const updateVisibilityState = () => {
    innerCursor.classList.toggle('is-visible', isVisible);
    outerCursor.classList.toggle('is-visible', isVisible);
    innerCursor.classList.toggle('is-hover', isHoveringInteractive);
    outerCursor.classList.toggle('is-hover', isHoveringInteractive);
    innerCursor.classList.toggle('is-pressed', isPressed);
    outerCursor.classList.toggle('is-pressed', isPressed);
  };

  const applyTransforms = () => {
    const innerScale = isPressed ? 0.92 : isHoveringInteractive ? 1.12 : 1;
    const outerScale = isPressed ? 1.18 : isHoveringInteractive ? 1.5 : 1;

    innerCursor.style.transform = `translate3d(${targetPosition.x}px, ${targetPosition.y}px, 0) translate(-50%, -50%) scale(${innerScale})`;
    outerCursor.style.transform = `translate3d(${outerPosition.x}px, ${outerPosition.y}px, 0) translate(-50%, -50%) scale(${outerScale})`;
  };

  const render = () => {
    animationFrameId = 0;

    if (!isEnabled) {
      return;
    }

    const deltaX = targetPosition.x - outerPosition.x;
    const deltaY = targetPosition.y - outerPosition.y;

    outerPosition.x += deltaX * OUTER_CURSOR_LERP;
    outerPosition.y += deltaY * OUTER_CURSOR_LERP;

    applyTransforms();

    if (Math.abs(deltaX) > SETTLE_DISTANCE_PX || Math.abs(deltaY) > SETTLE_DISTANCE_PX) {
      animationFrameId = window.requestAnimationFrame(render);
    }
  };

  const queueRender = () => {
    if (!isEnabled || !isVisible || animationFrameId) {
      return;
    }

    animationFrameId = window.requestAnimationFrame(render);
  };

  const stopRenderLoop = () => {
    if (!animationFrameId) {
      return;
    }

    window.cancelAnimationFrame(animationFrameId);
    animationFrameId = 0;
  };

  const handlePointerMove = (event) => {
    if (!isEnabled) {
      return;
    }

    targetPosition.x = event.clientX;
    targetPosition.y = event.clientY;

    if (!isVisible) {
      outerPosition.x = event.clientX;
      outerPosition.y = event.clientY;
      isVisible = true;
    }

    updateVisibilityState();
    queueRender();
  };

  const handlePointerOver = (event) => {
    if (!isEnabled) {
      return;
    }

    isHoveringInteractive =
      event.target instanceof Element &&
      Boolean(event.target.closest(INTERACTIVE_SELECTOR));

    updateVisibilityState();
    queueRender();
  };

  const handlePointerDown = () => {
    if (!isEnabled) {
      return;
    }

    isPressed = true;
    updateVisibilityState();
    queueRender();
  };

  const handlePointerUp = () => {
    if (!isEnabled) {
      return;
    }

    isPressed = false;
    updateVisibilityState();
    queueRender();
  };

  const hideCursor = () => {
    isVisible = false;
    isPressed = false;
    isHoveringInteractive = false;
    updateVisibilityState();
    stopRenderLoop();
  };

  const enableCursor = () => {
    if (isEnabled) {
      return;
    }

    isEnabled = true;
    document.documentElement.classList.add('luxury-cursor-enabled');
  };

  const disableCursor = () => {
    if (!isEnabled) {
      return;
    }

    isEnabled = false;
    hideCursor();
    stopRenderLoop();
    document.documentElement.classList.remove('luxury-cursor-enabled');
  };

  const syncCursorAvailability = () => {
    if (mediaQuery.matches) {
      enableCursor();
      return;
    }

    disableCursor();
  };

  syncCursorAvailability();
  applyTransforms();

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
  window.addEventListener('blur', hideCursor);
  document.addEventListener('pointerover', handlePointerOver, true);
  document.documentElement.addEventListener('mouseleave', hideCursor);

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', syncCursorAvailability);
  } else {
    mediaQuery.addListener(syncCursorAvailability);
  }

  destroyCursor = () => {
    disableCursor();
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('blur', hideCursor);
    document.removeEventListener('pointerover', handlePointerOver, true);
    document.documentElement.removeEventListener('mouseleave', hideCursor);

    if (typeof mediaQuery.removeEventListener === 'function') {
      mediaQuery.removeEventListener('change', syncCursorAvailability);
    } else {
      mediaQuery.removeListener(syncCursorAvailability);
    }

    innerCursor.remove();
    outerCursor.remove();
    destroyCursor = null;
  };

  return destroyCursor;
}
