
let cancelCurrentScroll = null;

export function smoothScrollTo(targetId) {
  const section = document.getElementById(targetId);
  if (!section) return;

  // 이전 애니메이션이 진행 중이라면 취소
  cancelCurrentScroll?.();

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const header = document.querySelector('.site-header');
  const headerHeight = header?.getBoundingClientRect().height ?? 0;

  const start = window.scrollY;
  const destination = Math.max(
    0,
    section.getBoundingClientRect().top + start - headerHeight
  );

  // 모션 최소화 설정 시 즉시 이동
  if (reduceMotion) {
    window.scrollTo({ top: destination, behavior: 'instant' });
    history.replaceState(null, '', `#${targetId}`);
    return;
  }

  const duration = 750;
  const distance = destination - start;
  let startTime = null;
  let frameId = null;
  let finished = false;

  // 부드러운 시작과 감속
  const easeInOutCubic = (t) =>
    t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;

  document.documentElement.classList.add('is-js-scrolling');

  function cleanup() {
    if (finished) return;
    finished = true;

    if (frameId !== null) cancelAnimationFrame(frameId);

    document.documentElement.classList.remove('is-js-scrolling');

    window.removeEventListener('wheel', cancel, true);
    window.removeEventListener('touchstart', cancel, true);
    window.removeEventListener('keydown', onKeyDown, true);

    if (cancelCurrentScroll === cancel) {
      cancelCurrentScroll = null;
    }
  }

  function cancel() {
    cleanup();
  }

  function onKeyDown(event) {
    const keys = [
      'ArrowUp', 'ArrowDown', 'PageUp',
      'PageDown', 'Home', 'End', ' '
    ];

    if (keys.includes(event.key)) cancel();
  }

  function animate(time) {
    if (finished) return;

    if (startTime === null) startTime = time;

    const progress = Math.min((time - startTime) / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, start + distance * eased);

    if (progress < 1) {
      frameId = requestAnimationFrame(animate);
    } else {
      cleanup();
    }
  }

  cancelCurrentScroll = cancel;

  window.addEventListener('wheel', cancel, true);
  window.addEventListener('touchstart', cancel, true);
  window.addEventListener('keydown', onKeyDown, true);

  history.replaceState(null, '', `#${targetId}`);
  frameId = requestAnimationFrame(animate);
}
