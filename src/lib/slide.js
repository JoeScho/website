const DURATION = 300;
const EASING = 'cubic-bezier(0.2, 0, 0, 1)';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Slides an element's height open or shut, fading it as it goes. running is a ref that
// holds the animation in progress, so a toggle part way through starts from wherever it
// had got to. show() runs before opening and hide() after closing; they're where the
// caller makes the element appear and disappear.
export function slide(content, opening, running, { show, hide }) {
  const from = running.current ? content.getBoundingClientRect().height : opening ? 0 : content.scrollHeight;
  running.current?.cancel();
  if (opening) show();
  const to = opening ? content.scrollHeight : 0;

  const animation = content.animate(
    [
      { height: `${from}px`, opacity: opening ? 0 : 1 },
      { height: `${to}px`, opacity: opening ? 1 : 0 },
    ],
    { duration: DURATION, easing: EASING },
  );
  content.style.overflow = 'hidden';
  running.current = animation;
  animation.onfinish = () => {
    running.current = null;
    content.style.overflow = '';
    if (!opening) hide();
  };
}
