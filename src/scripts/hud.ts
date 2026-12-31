const track = document.querySelector<HTMLElement>('[data-nav-track]');
const pill = document.querySelector<HTMLElement>('[data-nav-pill]');
const nav = track?.parentElement ?? null;
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const footer = document.querySelector<HTMLElement>('footer[data-sec]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

let middle = 'hero'; // section crossing the middle of the viewport
let landed = false; // footer mostly in view (it is too short to reach the middle band)
let clicked = ''; // nav link just used; wins until the visitor scrolls themselves
let current = '';

/** Clip the active-style copy down to the active link; to nothing when there is none. */
function placePill(active: HTMLAnchorElement | undefined): void {
  if (!track || !pill) return;
  // 4px top/bottom: a 36px pill inside a 44px hit area.
  pill.style.clipPath = active
    ? `inset(4px ${track.offsetWidth - active.offsetLeft - active.offsetWidth}px 4px ${active.offsetLeft}px)`
    : 'inset(4px 100% 4px 0)';
}

function render(): void {
  const sec = clicked || (landed && footer?.dataset.sec) || middle;
  if (sec === current) return;
  current = sec;
  let active: HTMLAnchorElement | undefined;
  links.forEach((a) => {
    if (a.dataset.nav === sec) {
      a.setAttribute('aria-current', 'true');
      active = a;
    } else a.removeAttribute('aria-current');
  });
  placePill(active);
  // On narrow screens the nav scrolls sideways: keep the active link in view.
  if (active && nav && nav.scrollWidth > nav.clientWidth) {
    nav.scrollTo({
      left: active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2,
      behavior: reduce.matches ? 'auto' : 'smooth',
    });
  }
}

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) middle = (e.target as HTMLElement).dataset.sec ?? middle;
    }
    render();
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll<HTMLElement>('[data-sec]').forEach((el) => io.observe(el));

if (footer) {
  new IntersectionObserver(
    ([e]) => {
      landed = !!e && e.intersectionRatio >= 0.6;
      render();
    },
    { threshold: [0, 0.6, 1] },
  ).observe(footer);
}

// Skills and Contact can share the last screen, where scroll position alone can't tell which was meant.
links.forEach((a) =>
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // opens elsewhere; this page stays put
    clicked = a.dataset.nav ?? '';
    render();
  }),
);
// Back and Forward: follow the section in the address, or the scroll position if it names none.
addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  clicked = [...links].some((a) => a.dataset.nav === id) ? id : '';
  render();
});
for (const type of ['wheel', 'touchmove', 'pointerdown', 'keydown'])
  addEventListener(
    type,
    () => {
      clicked = '';
    },
    { passive: true },
  );

// Re-measure when the layout changes (fonts swapping in, resize, nav wrapping).
if (track && pill) {
  const remeasure = (): void => placePill([...links].find((a) => a.hasAttribute('aria-current')));
  new ResizeObserver(remeasure).observe(track);
  // Enable the transition only after the first placement, so nothing animates on load.
  requestAnimationFrame(() => requestAnimationFrame(() => pill.setAttribute('data-ready', '')));
}
