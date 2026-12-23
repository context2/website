import { useEffect, useState } from 'react';

// True while the element is on screen and the tab is visible, so loops pause when nobody can see them.
export default function useInView(ref, margin = '0px') {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    let visible = false;
    const update = () => setSeen(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { rootMargin: margin });
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [ref, margin]);
  return seen;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
